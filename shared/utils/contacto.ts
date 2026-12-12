/**
 * Quotation and general inquiry request (/contacto).
 * One definition is shared by the form (app/components/ContactForm.vue) and
 * the API endpoints (server/api/contacto.post.ts, public/api/contacto.php) so
 * both validate identically.
 */

export type ContactTopic = 'cotizacion' | 'formacion' | 'otro'

export interface ContactRequest {
  asunto: ContactTopic
  /** Service line slug, course slug, or empty for a general inquiry. */
  servicio: string
  /** Human-readable Spanish label of the selected service/program, for the company. */
  servicioTexto: string
  nombre: string
  empresa: string
  correo: string
  telefono: string
  mensaje: string
  datos: boolean
  idioma: Lang
  /** Honeypot: humans leave it empty. */
  web: string
}

export type ContactErrors = Partial<Record<keyof ContactRequest, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const messages = {
  nombre: { es: 'Escriba su nombre completo.', en: 'Please enter your full name.' },
  correo: { es: 'Escriba un correo con el formato nombre@empresa.com.', en: 'Please enter an email address in the format name@company.com.' },
  telefono: { es: 'Escriba un teléfono de 7 a 15 dígitos; puede usar espacios o el signo +.', en: 'Please enter a phone number of 7 to 15 digits; you may use spaces or the + sign.' },
  mensaje: { es: 'Cuéntenos brevemente qué necesita (al menos 10 caracteres).', en: 'Please tell us briefly what you need (at least 10 characters).' },
  largo: { es: 'El mensaje supera los 3.000 caracteres.', en: 'The message exceeds 3,000 characters.' },
  datos: { es: 'Necesitamos su autorización para responder su solicitud.', en: 'We need your authorization to respond to your request.' },
} satisfies Record<string, Loc>

export function validateContact(r: ContactRequest, lang: Lang = 'es'): ContactErrors {
  const e: ContactErrors = {}
  const m = (k: keyof typeof messages) => messages[k][lang]
  if (r.nombre.trim().length < 3) e.nombre = m('nombre')
  if (!emailPattern.test(r.correo.trim())) e.correo = m('correo')
  const digits = r.telefono.replace(/\D/g, '')
  if (r.telefono.trim() && (!/^[\d\s()+-]+$/.test(r.telefono) || digits.length < 7 || digits.length > 15)) e.telefono = m('telefono')
  // Free-text message is optional when a specific service/diploma is selected (CRO: minimize required fields).
  if (!r.servicio.trim() && r.mensaje.trim().length < 10) e.mensaje = m('mensaje')
  if (r.mensaje.length > 3000) e.mensaje = m('largo')
  if (!r.datos) e.datos = m('datos')
  return e
}
