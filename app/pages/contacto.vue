<script setup lang="ts">
import { Phone, Mail, MapPin, MessageCircle, Navigation } from '@lucide/vue'
import { company } from '~/data/company'
import { courses } from '~/data/courses'
import { findService } from '~/data/services'

/**
 * Contact and quotations: a direct single-step quotation form alongside
 * WhatsApp, phone, email and an interactive map of the Medellín office.
 */
const route = useRoute()
const { tr, lang } = useLang()

const copy = {
  title: { es: 'Contacto', en: 'Contact' },
  lede: {
    es: 'Solicite una cotización o información sobre auditoría, consultoría y formación. También puede escribirnos por WhatsApp o llamarnos.',
    en: 'Request a quotation or information on auditing, consulting and training. You can also message us on WhatsApp or call us.',
  },
  directTitle: { es: 'Canales directos', en: 'Direct channels' },
  write: { es: 'Escribir un correo', en: 'Send an email' },
  phones: { es: 'Teléfonos', en: 'Phone numbers' },
  email: { es: 'Correo electrónico', en: 'Email' },
  office: { es: 'Sede administrativa', en: 'Administrative offices' },
  directions: { es: 'Cómo llegar', en: 'Get directions' },
  maps: { es: '(Google Maps, se abre en una pestaña nueva)', en: '(Google Maps, opens in a new tab)' },
  channels: { es: 'Canales de contacto', en: 'Contact channels' },
  where: { es: 'Dónde estamos', en: 'Where we are' },
  pqrsA: { es: '¿Desea radicar una petición, queja, reclamo o felicitación? Use el', en: 'Would you like to submit a request, complaint, claim or compliment? Please use the' },
  pqrsLink: { es: 'formulario de PQRS', en: 'PQRS form' },
} satisfies Record<string, Loc>

usePageSeo({
  title: tr({ es: 'Contacto y cotizaciones en Medellín', en: 'Contact and quotations, Medellín' }),
  description: tr({
    es: 'Solicite una cotización o información sobre formación. Formulario directo, teléfonos, WhatsApp, correo electrónico y ubicación de nuestra sede en Medellín.',
    en: 'Request a quotation or information about training. Direct form, phone, WhatsApp, email and the location of our offices in Medellín, Colombia.',
  }),
})

const subjectText = computed(() => {
  const q = route.query
  const line = findService(String(q.linea ?? ''))
  const course = courses.find((c) => c.slug === q.programa)
  if (course) return `Información sobre el ${course.name.es.toLowerCase()}`
  if (q.asunto === 'formacion') return line ? `Información sobre formación en ${line.name.es}` : 'Información sobre formación'
  if (q.asunto === 'cotizacion') return line ? `Solicitud de cotización: ${line.name.es}` : 'Solicitud de cotización'
  return 'Contacto desde el sitio web'
})

const mailto = computed(() => {
  const body = 'Nombre:\nOrganización:\nTeléfono:\n\nQué necesitamos (norma, alcance, fecha prevista):\n'
  return `mailto:${company.email}?subject=${encodeURIComponent(subjectText.value)}&body=${encodeURIComponent(body)}`
})

const whatsapp = computed(() => {
  const text = subjectText.value === 'Contacto desde el sitio web'
    ? 'Hola, escribo desde el sitio web.'
    : `Hola, escribo desde el sitio web. ${subjectText.value}.`
  return `${company.whatsapp.href}?text=${encodeURIComponent(text)}`
})
</script>

<template>
  <div>
    <PageHeader :title="tr(copy.title)" :lede="tr(copy.lede)" />

    <section class="contact" :aria-label="tr(copy.channels)">
      <div class="frame grid-page contact__grid">
        <div class="contact__form">
          <ContactForm />
          <p class="pqrs muted">{{ tr(copy.pqrsA) }} <NuxtLinkLocale to="/pqrs" class="link">{{ tr(copy.pqrsLink) }}</NuxtLinkLocale>.</p>
        </div>

        <div class="contact__side">
          <div class="direct-box">
            <h2 class="subheading direct-box__title">{{ tr(copy.directTitle) }}</h2>
            <div class="contact__actions">
              <UiButton :href="whatsapp" external>
                <template #icon><MessageCircle aria-hidden="true" /></template>
                WhatsApp
              </UiButton>
              <UiButton :href="mailto" variant="outline">
                <template #icon><Mail aria-hidden="true" /></template>
                {{ tr(copy.write) }}
              </UiButton>
            </div>

            <ul class="channels">
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <p class="channels__label">{{ tr(copy.phones) }}</p>
                  <a v-for="p in company.phones" :key="p.href" :href="p.href" class="channels__value">{{ tr({ es: p.display, en: p.intl }) }}</a>
                </div>
              </li>
              <li>
                <MessageCircle aria-hidden="true" />
                <div>
                  <p class="channels__label">WhatsApp</p>
                  <a :href="whatsapp" target="_blank" rel="noopener" class="channels__value">{{ company.whatsapp.display }}</a>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <p class="channels__label">{{ tr(copy.email) }}</p>
                  <a :href="mailto" class="channels__value channels__email">{{ company.email.split('@')[0] }}@<wbr>{{ company.email.split('@')[1] }}</a>
                </div>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <p class="channels__label">{{ tr(copy.office) }}</p>
                  <p class="channels__value">
                    {{ company.address.building }}, {{ tr(company.address.office).toLowerCase() }}<br>{{ company.address.street }}<br>{{ company.address.area }}, {{ company.address.city }}<template v-if="lang === 'en'">, Colombia</template>
                  </p>
                  <a :href="company.address.mapUrl" target="_blank" rel="noopener" class="link channels__directions">
                    <Navigation aria-hidden="true" />{{ tr(copy.directions) }}<span class="visually-hidden"> {{ tr(copy.maps) }}</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div class="contact__map">
            <h2 class="visually-hidden">{{ tr(copy.where) }}</h2>
            <ClientOnly>
              <ContactMap />
              <template #fallback>
                <div class="map-placeholder" />
              </template>
            </ClientOnly>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact {
  padding-bottom: var(--spacing-section);
}

.contact__grid {
  row-gap: 3rem;
}

.contact__form,
.contact__side {
  grid-column: 1 / -1;
}

.contact__side {
  display: grid;
  align-content: start;
  gap: 2rem;
}

.direct-box {
  display: grid;
  gap: 1.25rem;
}

.direct-box__title {
  font-size: var(--text-xl);
  line-height: var(--text-xl--line-height);
  color: var(--color-tinta);
}

.contact__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.channels {
  display: grid;
  gap: 1.25rem;
  padding-top: 1.5rem;
  border-top: 2px solid var(--color-azul);
}

.channels li {
  display: grid;
  grid-template-columns: 1.5rem minmax(0, 1fr);
  gap: 1rem;
}

.channels > li > svg {
  width: 1.5rem;
  height: 1.5rem;
  margin-top: 0.125rem;
  color: var(--color-azul);
}

.channels__label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-azul-hondo);
}

.channels__value {
  display: block;
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-tinta);
  text-decoration: none;
}

a.channels__value:hover {
  color: var(--color-azul);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.channels__email {
  overflow-wrap: anywhere;
}

.channels__directions {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  margin-top: 0.5rem;
  font-weight: 600;
}

.channels__directions svg {
  width: 1rem;
  height: 1rem;
}

.pqrs {
  margin-top: 2rem;
  font-size: var(--text-sm);
}

.map-placeholder {
  height: clamp(20rem, 50vw, 34rem);
  border-radius: var(--radius-control);
  background: var(--color-nube);
}

@media (width < 30rem) {
  .contact__actions > * {
    flex: 1 1 100%;
  }
}

@media (width >= 64rem) {
  .contact__form { grid-column: 1 / span 6; }
  .contact__side { grid-column: 8 / -1; }
}
</style>
