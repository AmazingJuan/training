<script setup lang="ts">
import { BookOpen, Clock } from '@lucide/vue'
import { guides } from '~/data/guides'
import { findService } from '~/data/services'

const { tr, lang } = useLang()

const copy = {
  title: { es: 'Guías técnicas', en: 'Technical guides' },
  lede: {
    es: 'Guías prácticas sobre normas ISO, regulación del sector eléctrico y preparación de auditorías internas para organizaciones en Colombia y Centroamérica.',
    en: 'Practical guides on ISO standards, electricity sector regulation and internal audit readiness for organizations in Colombia and Central America.',
  },
  read: { es: 'Leer guía completa', en: 'Read full guide' },
  min: { es: 'min de lectura', en: 'min read' },
  bandTitle: { es: '¿Tiene un reto normativo o una auditoría próxima?', en: 'Facing a regulatory requirement or upcoming audit?' },
  bandText: {
    es: 'Escríbanos qué norma o verificación necesita atender y le orientaremos sin compromiso.',
    en: 'Tell us which standard or verification you need to address and we will advise you.',
  },
} satisfies Record<string, Loc>

usePageSeo({
  title: tr({ es: 'Guías técnicas ISO 55001, SG-SST, HSEQ e ISO 27001', en: 'Technical guides: ISO 55001, OHS, HSEQ and ISO 27001' }),
  description: tr({
    es: 'Guías prácticas sobre gestión de activos ISO 55001:2024, CREG 015, auditoría interna SG-SST e ISO 45001, formación de auditores HSEQ y ciberseguridad ISO 27001.',
    en: 'Practical guides on ISO 55001:2024 asset management, CREG 015, SG-SST and ISO 45001 internal auditing, HSEQ auditor training and ISO 27001 cybersecurity.',
  }),
})

const lineLabel = (slug: string) => {
  const s = findService(slug)
  return s ? tr(s.short) : slug
}
</script>

<template>
  <div>
    <PageHeader :title="tr(copy.title)" :lede="tr(copy.lede)" />

    <section class="guides section" :aria-label="tr(copy.title)">
      <div class="frame">
        <ul class="guides__list">
          <li v-for="g in guides" :key="g.slug" class="guide-card">
            <NuxtLinkLocale :to="`/guias/${g.slug}`" class="guide-card__link">
              <div class="guide-card__meta">
                <span class="guide-card__tag">{{ lineLabel(g.line) }}</span>
                <span class="guide-card__time"><Clock aria-hidden="true" />{{ g.readingMinutes }} {{ tr(copy.min) }}</span>
              </div>
              <h2 class="guide-card__title">{{ tr(g.title) }}</h2>
              <p class="guide-card__lede">{{ tr(g.lede) }}</p>
              <span class="link guide-card__more">
                <BookOpen aria-hidden="true" />{{ tr(copy.read) }}
              </span>
            </NuxtLinkLocale>
          </li>
        </ul>
      </div>
    </section>

    <ContactBand :title="tr(copy.bandTitle)" :text="tr(copy.bandText)" />
  </div>
</template>

<style scoped>
.guides__list {
  display: grid;
  gap: 2rem var(--spacing-gutter);
}

.guide-card {
  border-top: 2px solid var(--color-azul);
  padding-top: 1.75rem;
}

.guide-card__link {
  display: grid;
  align-content: start;
  gap: 0.75rem;
  color: inherit;
  text-decoration: none;
}

.guide-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  font-size: var(--text-xs);
}

.guide-card__tag {
  padding: 0.1875rem 0.625rem;
  border-radius: var(--radius-full);
  background: var(--color-nube);
  font-weight: 700;
  color: var(--color-azul-hondo);
}

.guide-card__time {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-pizarra);
}

.guide-card__time svg {
  width: 0.875rem;
  height: 0.875rem;
}

.guide-card__title {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  line-height: var(--text-2xl--line-height);
  color: var(--color-tinta);
}

.guide-card__link:hover .guide-card__title {
  color: var(--color-azul);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.guide-card__lede {
  max-width: var(--container-measure);
  color: var(--color-pizarra);
}

.guide-card__more {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  justify-self: start;
  margin-top: 0.25rem;
  font-weight: 600;
}

.guide-card__more svg {
  width: 1rem;
  height: 1rem;
}

@media (width >= 64rem) {
  .guides__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
