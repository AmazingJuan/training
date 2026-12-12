<script setup lang="ts">
import { CircleCheck, CircleAlert, MessageCircle, Send } from '@lucide/vue'
import { company, dataPolicy } from '~/data/company'
import { courses } from '~/data/courses'
import { services } from '~/data/services'

/**
 * Single-step quotation and inquiry form for /contacto and commercial landing pages.
 * Pre-selects the service or diploma program from `presetService` or the URL query
 * (`asunto`, `linea`, `programa`) without inserting extra blocks after hydration (CLS = 0).
 */
const props = withDefaults(
  defineProps<{
    /** Pre-selected option value, e.g. 'programa:diplomado-gestion-de-activos' or 'linea:hseq'. */
    presetService?: string
    /** Custom heading for embedded landing pages. */
    heading?: string
    /** Custom submit button label. */
    submitLabel?: string
    /** Hide the service dropdown when embedded on a single-service/course landing page. */
    hideServiceSelect?: boolean
    /** Analytics label for generate_lead.form_name. */
    formName?: string
  }>(),
  { formName: 'contacto', hideServiceSelect: false },
)

const route = useRoute()
const { tr, lang } = useLang()

const copy = {
  heading: { es: 'Solicitar cotización o información', en: 'Request a quotation or information' },
  service: { es: 'Servicio o programa de interés', en: 'Service or program of interest' },
  general: { es: 'Consulta general', en: 'General inquiry' },
  name: { es: 'Nombre completo', en: 'Full name' },
  org: { es: 'Organización', en: 'Organization' },
  email: { es: 'Correo electrónico', en: 'Email' },
  phone: { es: 'Teléfono o WhatsApp', en: 'Phone or WhatsApp' },
  message: { es: '¿En qué podemos ayudarle?', en: 'How can we help you?' },
  messageHint: {
    es: 'Cuéntenos la norma, el alcance, la cantidad de personas o la fecha estimada.',
    en: 'Tell us the standard, scope, number of participants or target date.',
  },
  consentA: {
    es: 'Autorizo el tratamiento de mis datos personales para responder esta solicitud, conforme al',
    en: 'I authorize the processing of my personal data to respond to this request, in accordance with the',
  },
  consentLink: { es: 'manual de protección de datos personales', en: 'personal data protection manual (in Spanish)' },
  honeypot: { es: 'No llenar', en: 'Leave blank' },
  send: { es: 'Enviar solicitud', en: 'Send request' },
  sending: { es: 'Enviando…', en: 'Sending…' },
  thanksTitle: { es: 'Solicitud recibida', en: 'Request received' },
  thanksBody: {
    es: 'Gracias por escribirnos. Responderemos a su correo lo antes posible con la información o propuesta solicitada.',
    en: 'Thank you for writing to us. We will reply to your email as soon as possible with the requested information or proposal.',
  },
  newRequest: { es: 'Enviar otra consulta', en: 'Send another inquiry' },
  failedTitle: { es: 'No fue posible enviar la solicitud desde el sitio', en: 'The request could not be sent from the website' },
  failedHint: {
    es: 'Sus datos siguen en el formulario. Puede enviarnos exactamente este mensaje por WhatsApp o escribirnos directamente:',
    en: 'Your details are still in the form. You can send this exact message via WhatsApp or write to us directly:',
  },
  sendWhatsapp: { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp' },
  orEmail: { es: 'o escribir a', en: 'or email' },
} satisfies Record<string, Loc>

interface ServiceOption {
  value: string
  topic: ContactTopic
  esLabel: string
  label: Loc
}

const serviceOptions: ServiceOption[] = [
  ...courses.map((c): ServiceOption => ({
    value: `programa:${c.slug}`,
    topic: 'formacion',
    esLabel: c.name.es,
    label: c.name,
  })),
  ...services.map((s): ServiceOption => ({
    value: `linea:${s.slug}`,
    topic: 'cotizacion',
    esLabel: s.name.es,
    label: s.name,
  })),
  {
    value: 'formacion',
    topic: 'formacion',
    esLabel: 'Formación empresarial y cursos de auditores internos',
    label: { es: 'Formación empresarial y cursos de auditores internos', en: 'Corporate training and internal auditor courses' },
  },
  {
    value: 'general',
    topic: 'otro',
    esLabel: 'Consulta general',
    label: copy.general,
  },
]

const selectOptions = computed(() =>
  serviceOptions.map((o) => ({ value: o.value, label: tr(o.label) })),
)

const selectedValue = ref('')
const form = reactive<ContactRequest>({
  asunto: 'cotizacion',
  servicio: '',
  servicioTexto: '',
  nombre: '',
  empresa: '',
  correo: '',
  telefono: '',
  mensaje: '',
  datos: false,
  idioma: 'es',
  web: '',
})

function applyQuery() {
  if (props.presetService && serviceOptions.some((o) => o.value === props.presetService)) {
    selectedValue.value = props.presetService
    return
  }
  const q = route.query
  const prog = String(q.programa ?? '')
  const linea = String(q.linea ?? '')
  const asunto = String(q.asunto ?? '')
  if (prog && courses.some((c) => c.slug === prog)) {
    selectedValue.value = `programa:${prog}`
  }
  else if (linea && services.some((s) => s.slug === linea)) {
    selectedValue.value = `linea:${linea}`
  }
  else if (asunto === 'formacion') {
    selectedValue.value = 'formacion'
  }
  else if (asunto === 'otro') {
    selectedValue.value = 'general'
  }
}

watch(selectedValue, (val) => {
  const opt = serviceOptions.find((o) => o.value === val)
  if (!opt) {
    form.asunto = route.query.asunto === 'formacion' ? 'formacion' : 'cotizacion'
    form.servicio = ''
    form.servicioTexto = ''
    return
  }
  form.asunto = route.query.asunto === 'formacion' ? 'formacion' : opt.topic
  form.servicio = opt.value
  form.servicioTexto = opt.esLabel
}, { immediate: true })

watch([() => route.query, () => props.presetService], applyQuery, { immediate: true })

const errors = ref<ContactErrors>({})
const status = ref<'idle' | 'sending' | 'sent' | 'failed'>('idle')
const root = useTemplateRef<HTMLElement>('root')
const done = useTemplateRef<HTMLElement>('done')

const fallbackWhatsapp = computed(() => {
  const parts = [
    'Hola, escribo desde el sitio web.',
    form.servicioTexto && `Interés: ${form.servicioTexto}.`,
    form.nombre.trim() && `Nombre: ${form.nombre.trim()}.`,
    form.empresa.trim() && `Organización: ${form.empresa.trim()}.`,
    form.mensaje.trim(),
  ].filter(Boolean)
  return `${company.whatsapp.href}?text=${encodeURIComponent(parts.join(' '))}`
})

const fallbackMailto = computed(() => {
  const subject = form.servicioTexto ? `Solicitud: ${form.servicioTexto}` : 'Contacto desde el sitio web'
  const lines = [
    `Nombre: ${form.nombre.trim()}`,
    ...(form.empresa.trim() ? [`Organización: ${form.empresa.trim()}`] : []),
    ...(form.telefono.trim() ? [`Teléfono: ${form.telefono.trim()}`] : []),
    '',
    form.mensaje.trim(),
  ]
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
})

async function submit() {
  form.idioma = lang.value
  errors.value = validateContact(form, lang.value)
  const first = Object.keys(errors.value)[0]
  if (first) {
    await nextTick()
    root.value?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    return
  }
  status.value = 'sending'
  try {
    await $fetch('/api/contacto', { method: 'POST', body: form })
    trackEvent('generate_lead', { form_name: props.formName, service: form.servicio || 'general' })
    status.value = 'sent'
    await nextTick()
    done.value?.focus()
  }
  catch {
    status.value = 'failed'
  }
}

function reset() {
  form.mensaje = ''
  status.value = 'idle'
  errors.value = {}
}
</script>

<template>
  <div ref="root" class="cform">
    <div v-if="status === 'sent'" ref="done" class="notice notice--ok" tabindex="-1" role="status">
      <CircleCheck aria-hidden="true" />
      <div class="notice__body">
        <p class="notice__title">{{ tr(copy.thanksTitle) }}</p>
        <p>{{ tr(copy.thanksBody) }}</p>
        <UiButton variant="outline" class="notice__again" @click="reset">{{ tr(copy.newRequest) }}</UiButton>
      </div>
    </div>

    <form v-else class="cform__form" novalidate @submit.prevent="submit">
      <h2 class="subheading cform__heading">{{ props.heading ?? tr(copy.heading) }}</h2>

      <div v-if="status === 'failed'" class="notice notice--error" role="alert">
        <CircleAlert aria-hidden="true" />
        <div class="notice__body">
          <p class="notice__title">{{ tr(copy.failedTitle) }}</p>
          <p>{{ tr(copy.failedHint) }}</p>
          <div class="notice__actions">
            <UiButton :href="fallbackWhatsapp" external>
              <template #icon><MessageCircle aria-hidden="true" /></template>
              {{ tr(copy.sendWhatsapp) }}
            </UiButton>
            <span class="notice__alt">
              {{ tr(copy.orEmail) }} <a :href="fallbackMailto" class="link">{{ company.email }}</a>
            </span>
          </div>
        </div>
      </div>

      <UiField
        v-if="!props.hideServiceSelect"
        v-model="selectedValue"
        :label="tr(copy.service)"
        name="servicio"
        type="select"
        :options="selectOptions"
      />

      <div class="cform__grid2">
        <UiField v-model="form.nombre" :label="tr(copy.name)" name="nombre" required autocomplete="name" :error="errors.nombre" />
        <UiField v-model="form.empresa" :label="tr(copy.org)" name="empresa" autocomplete="organization" />
      </div>

      <div class="cform__grid2">
        <UiField v-model="form.correo" :label="tr(copy.email)" name="correo" type="email" required autocomplete="email" :error="errors.correo" />
        <UiField v-model="form.telefono" :label="tr(copy.phone)" name="telefono" type="tel" autocomplete="tel" :error="errors.telefono" />
      </div>

      <UiField
        v-model="form.mensaje"
        :label="tr(copy.message)"
        name="mensaje"
        type="textarea"
        :required="!selectedValue"
        :hint="tr(copy.messageHint)"
        :error="errors.mensaje"
      />

      <div class="hp" aria-hidden="true">
        <label>{{ tr(copy.honeypot) }} <input v-model="form.web" type="text" name="web" tabindex="-1" autocomplete="off"></label>
      </div>

      <div class="consent">
        <label class="consent__label">
          <input
            v-model="form.datos"
            type="checkbox"
            name="datos"
            :aria-invalid="errors.datos ? true : undefined"
            :aria-describedby="errors.datos ? 'contacto-datos-error' : undefined"
          >
          <span>
            {{ tr(copy.consentA) }}
            <a :href="dataPolicy" class="link" target="_blank" rel="noopener">{{ tr(copy.consentLink) }}</a>.
          </span>
        </label>
        <p v-if="errors.datos" id="contacto-datos-error" class="cform__error">{{ errors.datos }}</p>
      </div>

      <div class="cform__actions">
        <UiButton type="submit" :disabled="status === 'sending'">
          <template #icon><Send aria-hidden="true" /></template>
          {{ status === 'sending' ? tr(copy.sending) : (props.submitLabel ?? tr(copy.send)) }}
        </UiButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.cform__form {
  display: grid;
  gap: 1.25rem;
}

.cform__heading {
  font-size: var(--text-xl);
  line-height: var(--text-xl--line-height);
  color: var(--color-tinta);
}

.cform__grid2 {
  display: grid;
  gap: 1.25rem;
}

@media (width >= 36rem) {
  .cform__grid2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.cform__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.25rem;
}

.cform__error {
  margin-top: 0.375rem;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-error);
}

.hp {
  position: absolute;
  left: -9999px;
}

.consent__label {
  display: grid;
  grid-template-columns: 1.25rem 1fr;
  gap: 0.75rem;
  align-items: start;
  font-size: var(--text-sm);
  color: var(--color-pizarra);
  cursor: pointer;
}

.consent__label input {
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.1rem;
  accent-color: var(--color-azul);
}

.notice {
  display: grid;
  grid-template-columns: 1.5rem 1fr;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border: 1px solid;
  border-radius: var(--radius-control);
}

.notice svg {
  width: 1.5rem;
  height: 1.5rem;
}

.notice__body {
  display: grid;
  gap: 0.5rem;
}

.notice__title {
  font-weight: 600;
}

.notice--ok {
  background: var(--color-nube);
  border-color: var(--color-azul);
}

.notice--ok svg {
  color: var(--color-azul);
}

.notice__again {
  justify-self: start;
  margin-top: 0.5rem;
}

.notice--error {
  background: #fbeeed;
  border-color: var(--color-error);
}

.notice--error svg {
  color: var(--color-error);
}

.notice__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  margin-top: 0.5rem;
}

.notice__alt {
  font-size: var(--text-sm);
}

@media (width < 30rem) {
  .cform__actions > * {
    flex: 1 1 100%;
  }
}
</style>
