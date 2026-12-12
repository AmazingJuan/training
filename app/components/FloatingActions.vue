<script setup lang="ts">
import { MessageCircle } from '@lucide/vue'
import { company } from '~/data/company'
import { courses } from '~/data/courses'
import { findService } from '~/data/services'

/**
 * Floating WhatsApp button, always visible on public pages (hidden on /intranet)
 * with a pre-filled message tailored to the diploma or service the visitor is viewing.
 */
const route = useRoute()
const { tr } = useLang()

const hidden = computed(() => route.path.includes('/intranet'))

const waHref = computed(() => {
  const path = route.path.replace(/^\/en(?=\/|$)/, '') || '/'
  const courseMatch = path.match(/^\/cursos-y-formaciones\/([^/]+)/)
  if (courseMatch) {
    const c = courses.find((x) => x.slug === courseMatch[1])
    if (c) return `${company.whatsapp.href}?text=${encodeURIComponent(`Hola, quiero información, fechas y tarifas del ${c.name.es}.`)}`
  }
  const lineMatch = path.match(/^\/(?:portafolio-de-servicios|servicios\/(?:auditoria|consultoria|formacion))\/([^/]+)/)
  if (lineMatch) {
    const s = findService(lineMatch[1]!)
    if (s) return `${company.whatsapp.href}?text=${encodeURIComponent(`Hola, quiero solicitar una cotización sobre ${s.name.es}.`)}`
  }
  return `${company.whatsapp.href}?text=${encodeURIComponent('Hola, escribo desde el sitio web de Training Corporation.')}`
})

const copy = {
  label: { es: 'WhatsApp', en: 'WhatsApp' },
  aria: { es: `Escribir por WhatsApp al ${company.whatsapp.display}`, en: `Message us on WhatsApp at +57 ${company.whatsapp.display}` },
} satisfies Record<string, Loc>
</script>

<template>
  <a
    v-if="!hidden"
    :href="waHref"
    class="fab wa"
    target="_blank"
    rel="noopener"
    :aria-label="tr(copy.aria)"
  >
    <MessageCircle aria-hidden="true" />
    <span class="wa__label">{{ tr(copy.label) }}</span>
  </a>
</template>

<style scoped>
.fab {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 30;
}

.wa {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 3.5rem;
  height: 3.5rem;
  padding-inline: 0.875rem;
  border-radius: var(--radius-full);
  background: var(--color-azul);
  color: var(--color-blanco);
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 10px 24px -8px rgb(0 90 140 / 0.55);
  transition: transform var(--duration-base) var(--ease-out), background-color var(--duration-fast) var(--ease-out);
}

.wa:hover {
  background: var(--color-azul-hondo);
  transform: translateY(-2px);
}

.wa svg {
  flex: none;
  width: 1.5rem;
  height: 1.5rem;
}

.wa__label {
  display: none;
}

@media (width >= 48rem) {
  .wa {
    padding-inline: 1.125rem 1.25rem;
  }

  .wa__label {
    display: inline;
  }
}

@media print {
  .fab { display: none; }
}
</style>
