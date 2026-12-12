<script setup lang="ts">
import { ShieldCheck } from '@lucide/vue'
import { clients } from '~/data/clients'
import { presence } from '~/data/company'

/**
 * Compact B2B social-proof strip placed right below the hero on commercial
 * landing pages (diplomas, service lines, technical guides). Uses only
 * verified certifications, reach and client logos already on record.
 */
const { tr, lang } = useLang()

const featuredNames = ['EPM', 'ISA Energía', 'Urrá', 'EBSA', 'Enel Colombia', 'Cornare']
const featuredClients = featuredNames
  .map((name) => clients.find((c) => c.name === name))
  .filter((c): c is NonNullable<typeof c> => !!c?.logo)

const copy = {
  aria: { es: 'Respaldo y organizaciones clientes', en: 'Credentials and client organizations' },
  certs: {
    es: 'Certificados ISO 9001:2015 e ISO 45001:2018 (Bureau Veritas) · Miembro corporativo IAM',
    en: 'ISO 9001:2015 & ISO 45001:2018 certified (Bureau Veritas) · IAM corporate member',
  },
  reach: computed(() => (lang.value === 'en'
    ? `${presence.departments.length} departments in Colombia and ${presence.countries.length} countries in Central America`
    : `${presence.departments.length} departamentos en Colombia y ${presence.countries.length} países en Centroamérica`)),
  clientsLabel: { es: 'Organizaciones que confían en nuestro trabajo:', en: 'Organizations that trust our work:' },
  allClients: { es: 'Ver clientes', en: 'All clients' },
}
</script>

<template>
  <section class="trust field-nube" :aria-label="tr(copy.aria)">
    <div class="frame trust__inner">
      <div class="trust__badges">
        <ShieldCheck aria-hidden="true" />
        <p class="trust__text">
          <strong>{{ tr(copy.certs) }}</strong>
          <span class="trust__sep" aria-hidden="true">·</span>
          <span>{{ copy.reach.value }}</span>
        </p>
      </div>
      <div class="trust__clients">
        <span class="trust__label">{{ tr(copy.clientsLabel) }}</span>
        <ul class="trust__logos">
          <li v-for="c in featuredClients" :key="c.name" class="trust__logo">
            <NuxtImg format="webp" :src="c.logo!" :alt="c.name" sizes="110px" loading="lazy" class="trust__img" />
          </li>
        </ul>
        <NuxtLinkLocale to="/clientes" class="link trust__more">{{ tr(copy.allClients) }}</NuxtLinkLocale>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust {
  padding-block: 1.5rem;
  border-block: 1px solid var(--color-linea);
}

.trust__inner {
  display: grid;
  gap: 1.25rem;
}

.trust__badges {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  font-size: var(--text-sm);
  color: var(--color-pizarra);
}

.trust__badges svg {
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.1rem;
  color: var(--color-azul);
}

.trust__text strong {
  color: var(--color-tinta);
}

.trust__sep {
  margin-inline: 0.4rem;
}

.trust__clients {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.25rem;
}

.trust__label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-azul-hondo);
}

.trust__logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
}

.trust__logo {
  display: grid;
  place-items: center;
  width: 5.5rem;
  height: 2.75rem;
  padding: 0.375rem 0.5rem;
  background: var(--color-blanco);
  border: 1px solid var(--color-linea);
  border-radius: var(--radius-control);
}

.trust__img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.trust__more {
  font-size: var(--text-xs);
  font-weight: 600;
}
</style>
