<script setup lang="ts">
import { Clock, ArrowRight } from '@lucide/vue'
import { findGuide, guides } from '~/data/guides'
import { findService, servicePath } from '~/data/services'
import { courses } from '~/data/courses'

const route = useRoute()
const guide = findGuide(String(route.params.slug))
const { tr, lang, localePath } = useLang()

if (!guide) {
  throw createError({ statusCode: 404, statusMessage: tr({ es: 'Guía no encontrada', en: 'Guide not found' }), fatal: true })
}

const service = findService(guide.line)
const course = guide.courseSlug ? courses.find((c) => c.slug === guide.courseSlug) : undefined
const otherGuides = guides.filter((g) => g.slug !== guide.slug)

const copy = {
  guides: { es: 'Guías técnicas', en: 'Technical guides' },
  min: { es: 'min de lectura', en: 'min read' },
  toc: { es: 'En esta guía', en: 'In this guide' },
  faq: { es: 'Preguntas frecuentes', en: 'Frequently asked questions' },
  related: { es: 'Servicios y programas relacionados', en: 'Related services and programs' },
  viewLine: { es: 'Ver línea completa:', en: 'Explore service line:' },
  viewAudit: { es: 'Auditoría interna', en: 'Internal auditing' },
  viewTraining: { es: 'Formación y cursos', en: 'Training and courses' },
  viewDiploma: { es: 'Ver diplomado:', en: 'View diploma program:' },
  moreGuides: { es: 'Otras guías técnicas', en: 'More technical guides' },
} satisfies Record<string, Loc>

const title = tr(guide.title)
usePageSeo({
  title: tr(guide.seo.title),
  description: tr(guide.seo.description),
  article: { published: guide.date },
})

const { siteUrl, org } = useSchemaIds()
useJsonLd('articulo', {
  '@type': 'Article',
  'headline': title.slice(0, 110),
  'description': tr(guide.seo.description),
  'datePublished': guide.date,
  'dateModified': guide.date,
  'inLanguage': langTag[lang.value],
  'image': [`${siteUrl}/og-image.png`],
  'mainEntityOfPage': `${siteUrl}${localePath(`/guias/${guide.slug}`)}`,
  'author': { '@id': org },
  'publisher': { '@id': org },
})

if (guide.faqs.length) {
  useJsonLd('faq', {
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({
      '@type': 'Question',
      name: tr(f.q),
      acceptedAnswer: { '@type': 'Answer', text: tr(f.a) },
    })),
  })
}
</script>

<template>
  <article v-if="guide" class="guide">
    <PageHeader
      :title="title"
      :lede="tr(guide.lede)"
      :crumbs="[{ label: tr(copy.guides), to: '/guias' }]"
    >
      <p class="guide__meta">
        <Clock aria-hidden="true" />
        <span>{{ guide.readingMinutes }} {{ tr(copy.min) }}</span>
        <span aria-hidden="true">·</span>
        <time :datetime="guide.date">{{ formatDate(guide.date, lang) }}</time>
      </p>
    </PageHeader>

    <TrustStrip />

    <section class="section">
      <div class="frame grid-page guide__grid">
        <aside class="guide__aside">
          <nav class="toc" :aria-label="tr(copy.toc)">
            <p class="toc__title">{{ tr(copy.toc) }}</p>
            <ol class="toc__list">
              <li v-for="s in guide.sections" :key="s.id">
                <a :href="`#${s.id}`">{{ tr(s.heading) }}</a>
              </li>
              <li v-if="guide.faqs.length">
                <a href="#preguntas-frecuentes">{{ tr(copy.faq) }}</a>
              </li>
            </ol>
          </nav>

          <div v-if="service || course" class="related">
            <p class="related__title">{{ tr(copy.related) }}</p>
            <ul class="related__list">
              <li v-if="course">
                <NuxtLinkLocale :to="`/cursos-y-formaciones/${course.slug}`" class="related__link">
                  <span>{{ tr(copy.viewDiploma) }} {{ tr(course.name) }}</span>
                  <ArrowRight aria-hidden="true" />
                </NuxtLinkLocale>
              </li>
              <li v-if="service">
                <NuxtLinkLocale :to="`/portafolio-de-servicios/${service.slug}`" class="related__link">
                  <span>{{ tr(copy.viewLine) }} {{ tr(service.short) }}</span>
                  <ArrowRight aria-hidden="true" />
                </NuxtLinkLocale>
              </li>
              <li v-if="service">
                <NuxtLinkLocale :to="servicePath('auditoria', service.slug)" class="related__link">
                  <span>{{ tr(copy.viewAudit) }} · {{ tr(service.short) }}</span>
                  <ArrowRight aria-hidden="true" />
                </NuxtLinkLocale>
              </li>
              <li v-if="service">
                <NuxtLinkLocale :to="servicePath('formacion', service.slug)" class="related__link">
                  <span>{{ tr(copy.viewTraining) }} · {{ tr(service.short) }}</span>
                  <ArrowRight aria-hidden="true" />
                </NuxtLinkLocale>
              </li>
            </ul>
          </div>
        </aside>

        <div class="prose guide__body">
          <section v-for="s in guide.sections" :id="s.id" :key="s.id" class="guide__sec">
            <h2 class="guide__h">{{ tr(s.heading) }}</h2>
            <p v-for="para in s.paragraphs" :key="para.es">{{ tr(para) }}</p>
            <ul v-if="s.bullets?.length" class="dot-list guide__bullets">
              <li v-for="b in s.bullets" :key="b.es">{{ tr(b) }}</li>
            </ul>
          </section>

          <section v-if="guide.faqs.length" id="preguntas-frecuentes" class="guide__sec guide__faq">
            <h2 class="guide__h">{{ tr(copy.faq) }}</h2>
            <div class="faq__list">
              <details v-for="f in guide.faqs" :key="f.q.es" class="faq__item">
                <summary class="faq__q">{{ tr(f.q) }}</summary>
                <p class="faq__a">{{ tr(f.a) }}</p>
              </details>
            </div>
          </section>
        </div>
      </div>
    </section>

    <InlineQuoteSection
      :title="tr(guide.cta.title)"
      :text="tr(guide.cta.text)"
      :preset-service="guide.presetService"
      :form-heading="tr(guide.cta.formHeading)"
      :submit-label="tr(guide.cta.submitLabel)"
      :whatsapp-text="guide.cta.whatsappText"
      :form-name="`guia_${guide.slug}`"
    />

    <nav class="others field-nube" :aria-label="tr(copy.moreGuides)">
      <div class="frame">
        <p class="others__title">{{ tr(copy.moreGuides) }}</p>
        <ul class="others__list">
          <li v-for="o in otherGuides" :key="o.slug">
            <NuxtLinkLocale :to="`/guias/${o.slug}`">{{ tr(o.title) }}</NuxtLinkLocale>
          </li>
        </ul>
      </div>
    </nav>
  </article>
</template>

<style scoped>
.guide__meta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-azul-hondo);
}

.guide__meta svg {
  width: 1rem;
  height: 1rem;
}

.guide__grid {
  row-gap: 2.5rem;
}

.guide__aside,
.guide__body {
  grid-column: 1 / -1;
}

.guide__aside {
  display: grid;
  align-content: start;
  gap: 1.5rem;
}

.toc,
.related {
  padding: 1.25rem 1.5rem;
  background: var(--color-nube);
  border: 1px solid var(--color-linea);
  border-radius: var(--radius-control);
}

.toc__title,
.related__title {
  margin-bottom: 0.75rem;
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-azul-hondo);
}

.toc__list {
  display: grid;
  gap: 0.5rem;
  font-size: var(--text-sm);
}

.toc__list a {
  color: var(--color-tinta);
  text-decoration: none;
}

.toc__list a:hover {
  color: var(--color-azul);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.related__list {
  display: grid;
  gap: 0.625rem;
}

.related__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-azul);
  text-decoration: none;
}

.related__link:hover {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.related__link svg {
  flex: none;
  width: 1rem;
  height: 1rem;
}

.guide__sec {
  scroll-margin-top: calc(var(--header-offset) + 1.5rem);
}

.guide__sec + .guide__sec {
  margin-top: 2.5rem;
}

.guide__h {
  font-size: var(--text-2xl);
  line-height: var(--text-2xl--line-height);
  color: var(--color-tinta);
  margin-bottom: 1rem;
}

.guide__bullets {
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
}

.faq__list {
  border-top: 2px solid var(--color-azul);
}

.faq__item {
  border-bottom: 1px solid var(--color-linea);
}

.faq__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1rem;
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-tinta);
  cursor: pointer;
  list-style: none;
}

.faq__q::-webkit-details-marker {
  display: none;
}

.faq__q::after {
  content: '+';
  flex: none;
  font-size: 1.375rem;
  color: var(--color-azul);
}

.faq__item[open] .faq__q::after {
  content: '−';
}

.faq__a {
  padding-bottom: 1rem;
  color: var(--color-pizarra);
}

.others {
  padding-block: var(--spacing-section-sm);
}

.others__title {
  font-weight: 700;
  color: var(--color-azul-hondo);
}

.others__list {
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
}

.others__list a {
  color: var(--color-azul);
  text-decoration: none;
}

.others__list a:hover {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

@media (width >= 64rem) {
  .guide__body { grid-column: 1 / span 7; grid-row: 1; }
  .guide__aside {
    grid-column: 9 / -1;
    grid-row: 1;
    position: sticky;
    top: calc(var(--header-offset) + 1.5rem);
  }
}
</style>
