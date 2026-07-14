<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const { locale } = useI18n()

useHead(() => ({
  htmlAttrs: {
    dir: computed(() => {
      const rtlLanguage = ['fa', 'ar']
      return rtlLanguage.includes(locale.value) ? 'rtl' : 'ltr'
    }),
    lang: locale
  }
}))
</script>
