import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['./app/assets/css/main.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ]
  },

  modules: [
    '@nuxt/icon',
    '@nuxtjs/i18n'
  ],

  icon: {
    mode: 'css',
    cssLayer: 'base',
  },

  i18n: {
    locales: [
      { code: 'fa', iso: 'fa-IR', name: 'فارسی', file: 'fa.json', dir: 'rtl' },
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'ar', iso: 'ar-SA', name: 'العربية', file: 'ar.json', dir: 'rtl' },
      { code: 'es', iso: 'es-ES', name: 'Español', file: 'es.json', dir: 'ltr' },
    ],
    defaultLocale: 'fa',
    strategy: 'prefix_except_default',
    langDir: 'locales',
    detectBrowserLanguage: false
  }
})