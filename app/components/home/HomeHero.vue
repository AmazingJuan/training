<script setup lang="ts">
/**
 * Opening: the three strategic business units as the company's own pinwheel,
 * and beside it the single statement agreed with the client (Acta 6, 4 Nov
 * 2026): no subtitle and no supporting facts. The page's one orchestrated
 * motion: the blades swing into place round the centre. The statement is
 * painted at once (it is the page's largest text, what Google times).
 */
const { tr } = useLang()

const copy = {
  title: {
    es: 'Diseñamos a la medida soluciones innovadoras en auditoría, consultoría y formación empresarial',
    en: 'We design tailored, innovative solutions in auditing, consulting and corporate training',
  },
  quote: { es: 'Solicitar cotización', en: 'Request a quotation' },
  services: { es: 'Conocer los servicios', en: 'Explore our services' },
} satisfies Record<string, Loc>

const root = useTemplateRef<HTMLElement>('root')

useMotion(root, ({ gsap }) => {
  // Subtle entrance without hiding initial paint (keeps homepage LCP immediate).
  gsap.from('.units__blade', { rotation: -12, svgOrigin: '500 500', duration: 0.9, stagger: 0.08, ease: 'power3.out' })
})
</script>

<template>
  <section ref="root" class="hero" aria-labelledby="hero-title">
    <div class="frame hero__grid">
      <div class="hero__wheel">
        <BrandUnits />
      </div>

      <h1 id="hero-title" class="hero__title">
        {{ tr(copy.title) }}
      </h1>

      <div class="hero__actions hero__line">
        <UiButton to="/contacto?asunto=cotizacion">{{ tr(copy.quote) }}</UiButton>
        <UiButton to="/portafolio-de-servicios" variant="outline">{{ tr(copy.services) }}</UiButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-block: clamp(1.5rem, 0.5rem + 3vw, 3.5rem) clamp(3.5rem, 2rem + 4vw, 6rem);
  overflow: hidden;
}

.hero__grid {
  display: grid;
  grid-template-areas: 'title' 'actions' 'wheel';
  gap: 1.75rem;
}

.hero__wheel {
  grid-area: wheel;
  width: min(100%, 30rem);
  justify-self: center;
  margin-top: 1rem;
}

.hero__title {
  grid-area: title;
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 1.2rem + 2.4vw, 3.25rem);
  line-height: 1.08;
  font-weight: 700;
  letter-spacing: var(--tracking-tight);
  color: var(--color-tinta);
  text-wrap: balance;
  hyphens: manual;
  max-width: 20ch;
}

.hero__actions {
  grid-area: actions;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (width < 30rem) {
  .hero__actions > * {
    flex: 1 1 100%;
  }
}

@media (width >= 64rem) {
  .hero__grid {
    grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
    /* Title and actions as one block, centred against the wheel. */
    grid-template-areas: 'wheel .' 'wheel title' 'wheel actions' 'wheel .';
    grid-template-rows: 1fr auto auto 1fr;
    column-gap: clamp(2.5rem, 5vw, 6rem);
    row-gap: 0;
  }

  .hero__actions {
    margin-top: 2.5rem;
  }

  .hero__wheel {
    width: 100%;
    max-width: 36rem;
    margin-top: 0;
    justify-self: start;
    align-self: center;
  }
}
</style>
