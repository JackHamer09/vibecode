import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    'v-gsap-nuxt'
  ],

  css: ['./app/assets/css/main.css'],
  vite: {
    plugins: [
      // @ts-expect-error — Tailwind v4 Vite plugin type mismatch
      tailwindcss(),
    ],
  },

  fonts: {
    families: [
      {
        name: 'Bricolage Grotesque',
        provider: 'google',
        weights: [200, 300, 400, 500, 600, 700, 800],
      },
      {
        name: 'Plus Jakarta Sans',
        provider: 'google',
        weights: [200, 300, 400, 500, 600, 700, 800],
      },
      {
        name: 'Noto Serif',
        provider: 'google',
        weights: [400, 500, 600, 700],
      },
    ]
  }
})