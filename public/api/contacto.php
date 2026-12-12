<?php
/**
 * Quotation / contact endpoint on the production cPanel host (PHP twin of
 * server/api/contacto.post.ts; keep validation in step with shared/utils/contacto.ts).
 *
 * Delivery priority:
 * 1. Dedicated webhook in ~/contacto.config.php (`['webhook' => '...']`) or
 *    `contacto_webhook` in ~/pqrs.config.php (so commercial leads never collide
 *    with a PQRS-only Power Automate schema).
 * 2. Direct UTF-8 email via cPanel's local MTA (`mail()`) to
 *    gerencia@trainingcorporation.com.co (or `to` in ~/contacto.config.php),
 *    with Reply-To set to the visitor's email.
 * If delivery fails, answers 502 and the form offers one-click WhatsApp / email
 * pre-filled with the visitor's message.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(int $status, string $message, ?array $data = null): void
{
    reply($status, ['statusCode' => $status, 'statusMessage' => $message] + ($data ? ['data' => $data] : []));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    fail(405, 'Method Not Allowed');
}

$messages = [
    'nombre' => ['es' => 'Escriba su nombre completo.', 'en' => 'Please enter your full name.'],
    'correo' => ['es' => 'Escriba un correo con el formato nombre@empresa.com.', 'en' => 'Please enter an email address in the format name@company.com.'],
    'telefono' => ['es' => 'Escriba un teléfono de 7 a 15 dígitos; puede usar espacios o el signo +.', 'en' => 'Please enter a phone number of 7 to 15 digits; you may use spaces or the + sign.'],
    'mensaje' => ['es' => 'Cuéntenos brevemente qué necesita (al menos 10 caracteres).', 'en' => 'Please tell us briefly what you need (at least 10 characters).'],
    'largo' => ['es' => 'El mensaje supera los 3.000 caracteres.', 'en' => 'The message exceeds 3,000 characters.'],
    'datos' => ['es' => 'Necesitamos su autorización para responder su solicitud.', 'en' => 'We need your authorization to respond to your request.'],
];

$body = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($body)) $body = [];

$text = fn ($v, int $max) => mb_substr(is_scalar($v) ? (string) $v : '', 0, $max);
$asuntoRaw = $text($body['asunto'] ?? '', 20);
$asunto = ($asuntoRaw === 'formacion' || $asuntoRaw === 'otro') ? $asuntoRaw : 'cotizacion';

$request = [
    'asunto' => $asunto,
    'servicio' => $text($body['servicio'] ?? '', 80),
    'servicioTexto' => $text($body['servicioTexto'] ?? '', 160),
    'nombre' => $text($body['nombre'] ?? '', 200),
    'empresa' => $text($body['empresa'] ?? '', 200),
    'correo' => $text($body['correo'] ?? '', 200),
    'telefono' => $text($body['telefono'] ?? '', 40),
    'mensaje' => $text($body['mensaje'] ?? '', 3001),
    'datos' => ($body['datos'] ?? null) === true,
    'idioma' => ($body['idioma'] ?? '') === 'en' ? 'en' : 'es',
    'web' => $text($body['web'] ?? '', 200),
];

// Bots fill the hidden field; accept silently and drop.
if ($request['web'] !== '') reply(200, ['ok' => true]);

$r = $request;
$lang = $r['idioma'];
$m = fn (string $k) => $messages[$k][$lang];
$len = fn (string $s) => mb_strlen(trim($s));
$errors = [];

if ($len($r['nombre']) < 3) $errors['nombre'] = $m('nombre');
if (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u', trim($r['correo']))) $errors['correo'] = $m('correo');
$digits = strlen(preg_replace('/\D/', '', $r['telefono']));
if (trim($r['telefono']) !== '' && (!preg_match('/^[\d\s()+-]+$/', $r['telefono']) || $digits < 7 || $digits > 15)) {
    $errors['telefono'] = $m('telefono');
}
if (trim($r['servicio']) === '' && $len($r['mensaje']) < 10) $errors['mensaje'] = $m('mensaje');
if (mb_strlen($r['mensaje']) > 3000) $errors['mensaje'] = $m('largo');
if (!$r['datos']) $errors['datos'] = $m('datos');

if ($errors) fail(422, 'Datos incompletos', ['errors' => $errors]);

$homeDir = dirname(__DIR__, 2);
$contactConfigFile = $homeDir . '/contacto.config.php';
$pqrsConfigFile = $homeDir . '/pqrs.config.php';
$contactConfig = is_file($contactConfigFile) ? include $contactConfigFile : [];
$pqrsConfig = is_file($pqrsConfigFile) ? include $pqrsConfigFile : [];
if (!is_array($contactConfig)) $contactConfig = [];
if (!is_array($pqrsConfig)) $pqrsConfig = [];

$webhook = trim((string) ($contactConfig['webhook'] ?? $pqrsConfig['contacto_webhook'] ?? ''));

unset($request['web']);
$payload = ['formulario' => 'contacto'] + $request + [
    'recibido' => gmdate('Y-m-d\TH:i:s.v\Z'),
    'origen' => 'trainingcorporation.com.co/contacto',
];

if ($webhook !== '') {
    $ch = curl_init($webhook);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
    ]);
    curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $failed = curl_errno($ch) !== 0 || $status < 200 || $status >= 300;
    curl_close($ch);
    if ($failed) fail(502, 'No se pudo entregar la solicitud');
    reply(200, ['ok' => true]);
}

// Fallback: send directly via cPanel local MTA.
$to = trim((string) ($contactConfig['to'] ?? 'gerencia@trainingcorporation.com.co'));
$cleanHeader = fn (string $v) => trim(str_replace(["\r", "\n"], ' ', $v));
$topicLabels = [
    'cotizacion' => 'Solicitud de cotización',
    'formacion' => 'Información sobre formación',
    'otro' => 'Contacto desde el sitio web',
];
$subjectBase = $r['servicioTexto'] !== ''
    ? $topicLabels[$r['asunto']] . ' — ' . $r['servicioTexto']
    : $topicLabels[$r['asunto']];
$subject = '=?UTF-8?B?' . base64_encode($cleanHeader($subjectBase)) . '?=';

$lines = [
    'Nueva solicitud recibida desde trainingcorporation.com.co/contacto',
    str_repeat('-', 60),
    'Asunto: ' . $topicLabels[$r['asunto']],
    'Servicio / Programa: ' . ($r['servicioTexto'] !== '' ? $r['servicioTexto'] : 'Consulta general'),
    'Nombre: ' . trim($r['nombre']),
    'Organización: ' . (trim($r['empresa']) !== '' ? trim($r['empresa']) : 'No indicada'),
    'Correo: ' . trim($r['correo']),
    'Teléfono: ' . (trim($r['telefono']) !== '' ? trim($r['telefono']) : 'No indicado'),
    'Idioma del sitio: ' . strtoupper($r['idioma']),
    '',
    'Mensaje:',
    trim($r['mensaje']) !== '' ? trim($r['mensaje']) : '(Sin comentarios adicionales; solicitó información del servicio indicado.)',
    '',
    str_repeat('-', 60),
    'Autorización tratamiento de datos (Ley 1581): Sí',
    'Fecha UTC: ' . $payload['recibido'],
];
$mailBody = implode("\r\n", $lines);

$replyTo = $cleanHeader(trim($r['correo']));
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Sitio web Training Corporation <no-reply@trainingcorporation.com.co>',
    'Reply-To: ' . $replyTo,
    'X-Mailer: TrainingCorp-Web',
]);

$sent = @mail($to, $subject, $mailBody, $headers);
if (!$sent) fail(502, 'No se pudo entregar la solicitud');

reply(200, ['ok' => true]);
