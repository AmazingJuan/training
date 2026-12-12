<script setup lang="ts">
import { MessageCircle, Phone, Mail } from '@lucide/vue'
import { company } from '~/data/company'

/**
 * Embedded two-column conversion band for commercial landing pages (diplomas,
 * service lines, technical guides): direct quotation form alongside instant
 * WhatsApp, phone and email shortcuts so visitors convert without an extra click.
 */
const props = defineProps<{
  title: string
  text: string
  presetService: string
  formHeading?: string
  submitLabel?: string
  whatsappText: string
  formName: string
}>()

const { tr } = useLang()
const copy = {
  direct: { es: '¿Prefiere escribirnos de inmediato?', en: 'Prefer to reach us right away?' },
  wa: { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp' },
} satisfies Record<string, Loc>

const waHref = computed(() => `${company.whatsapp.href}?text=${encodeURIComponent(props.whatsappText)}`)
</script>

<template>
  <section id="solicitar" class="iq section" aria-labelledby="iq-title">
    <div class="frame grid-page iq__grid">
      <div class="iq__copy">
        <h2 id="iq-title" class="heading iq__title">{{ title }}</h2>
        <p class="lede muted iq__text">{{ text }}</p>

        <div class="iq__direct">
          <p class="iq__direct-label">{{ tr(copy.direct) }}</p>
          <div class="iq__actions">
            <UiButton :href="waHref" variant="outline" external>
              <template #icon><MessageCircle aria-hidden="true" /></template>
              {{ tr(copy.wa) }}
            </UiButton>
          </div>
          <ul class="iq__channels">
            <li><Phone aria-hidden="true" /><a :href="company.phones[1].href">{{ tr({ es: company.phones[1].display, en: company.phones[1].intl }) }}</a></li>
            <li><Phone aria-hidden="true" /><a :href="company.phones[0].href">{{ tr({ es: company.phones[0].display, en: company.phones[0].intl }) }}</a></li>
            <li><Mail aria-hidden="true" /><a :href="`mailto:${company.email}`">{{ company.email }}</a></li>
          </ul>
        </div>
      </div>

      <div class="iq__form">
        <ContactForm
          :preset-service="presetService"
          :heading="formHeading"
          :submit-label="submitLabel"
          :form-name="formName"
          hide-service-select
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.iq {
  scroll-margin-top: calc(var(--header-offset) + 1rem);
  border-top: 2px solid var(--color-azul);
}

.iq__grid {
  row-gap: 2.5rem;
}

.iq__copy,
.iq__form {
  grid-column: 1 / -1;
}

.iq__copy {
  display: grid;
  align-content: start;
  gap: 1.25rem;
}

.iq__title {
  color: var(--color-tinta);
}

.iq__direct {
  display: grid;
  gap: 1rem;
  margin-top: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-linea);
}

.iq__direct-label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-azul-hondo);
}

.iq__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.iq__channels {
  display: grid;
  gap: 0.5rem;
  font-size: var(--text-sm);
}

.iq__channels li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.iq__channels svg {
  flex: none;
  width: 1rem;
  height: 1rem;
  color: var(--color-azul);
}

.iq__channels a {
  font-weight: 600;
  color: var(--color-tinta);
  text-decoration: none;
}

.iq__channels a:hover {
  color: var(--color-azul);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.iq__form {
  padding: 2rem;
  background: var(--color-nube);
  border: 1px solid var(--color-linea);
  border-radius: var(--radius-control);
}

@media (width >= 64rem) {
  .iq__copy { grid-column: 1 / span 5; }
  .iq__form { grid-column: 7 / -1; }
}
</style>
