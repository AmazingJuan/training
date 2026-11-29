<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => !props.error?.statusCode || props.error.statusCode === 404)

const { tr } = useLang()
const copy = {
  pageTitle: { es: 'Página no encontrada | Training Corporation', en: 'Page not found | Training Corporation' },
} satisfies Record<string, Loc>
useSeoMeta({ title: notFound.value ? tr(copy.pageTitle) : 'Error | Training Corporation', robots: 'noindex, nofollow' })
// The error page renders outside app.vue, so it sets the page language itself (WCAG 3.1.1).
const i18nHead = useLocaleHead()
useHead(() => ({ htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang } }))
</script>

<template>
  <NuxtLayout>
    <NotFoundContent :not-found="notFound" />
  </NuxtLayout>
</template>
