/**
 * Receives the quotation / contact form in `nuxt dev` and forwards it to
 * NUXT_CONTACT_WEBHOOK marked with `formulario: 'contacto'`. On the static
 * cPanel production host, public/api/contacto.php handles POST /api/contacto.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody<Partial<ContactRequest>>(event)
  const text = (v: unknown, max: number) => String(v ?? '').slice(0, max)
  const asuntoRaw = text(body?.asunto, 20)
  const asunto: ContactTopic = asuntoRaw === 'formacion' || asuntoRaw === 'otro' ? asuntoRaw : 'cotizacion'

  const request: ContactRequest = {
    asunto,
    servicio: text(body?.servicio, 80),
    servicioTexto: text(body?.servicioTexto, 160),
    nombre: text(body?.nombre, 200),
    empresa: text(body?.empresa, 200),
    correo: text(body?.correo, 200),
    telefono: text(body?.telefono, 40),
    mensaje: text(body?.mensaje, 3001),
    datos: body?.datos === true,
    idioma: body?.idioma === 'en' ? 'en' : 'es',
    web: text(body?.web, 200),
  }

  // Bots fill the hidden field; accept silently and drop.
  if (request.web) return { ok: true }

  const errors = validateContact(request, request.idioma)
  if (Object.keys(errors).length) {
    throw createError({ statusCode: 422, statusMessage: 'Datos incompletos', data: { errors } })
  }

  const { contactWebhook } = useRuntimeConfig(event)
  if (!contactWebhook) {
    throw createError({ statusCode: 503, statusMessage: 'Envío no configurado' })
  }

  const { web: _, ...payload } = request
  await $fetch(contactWebhook, {
    method: 'POST',
    body: {
      formulario: 'contacto',
      ...payload,
      recibido: new Date().toISOString(),
      origen: 'trainingcorporation.com.co/contacto',
    },
    timeout: 15000,
  }).catch(() => {
    throw createError({ statusCode: 502, statusMessage: 'No se pudo entregar la solicitud' })
  })

  return { ok: true }
})
