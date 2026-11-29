<script setup lang="ts">
const { tr } = useLang()
usePageSeo({
  title: tr({ es: 'Página no encontrada', en: 'Page not found' }),
  description: tr({
    es: 'Esta dirección no existe o cambió tras el rediseño de Training Corporation. Encuentre aquí nuestros servicios y programas de formación.',
    en: 'This address does not exist or moved after the Training Corporation redesign. Find our services and training programs here.',
  }),
  noindex: true,
})
</script>

<template>
  <NotFoundContent :not-found="true" />
</template>
