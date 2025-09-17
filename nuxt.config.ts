// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/image',
    'vuetify-nuxt-module',
    'nuxt-toast',
    '@pinia/nuxt',
  ],
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:5162/api',
    },
  },

  // vuetify: {
  //   vuetifyOptions: {
  //     theme: {
  //       defaultTheme: 'customTheme',
  //       themes: {
  //         customTheme: {
  //           dark: false, // Tema claro
  //           colors: {
  //             primary: '#3F51b5',
  //             secondary: '#03DAC6',
  //             accent: '#1976D2',
  //             error: '#FF5252',
  //             info: '#2196F3',
  //             success: '#4CAF50',
  //             warning: '#FFC107',
  //           },
  //         },
  //       },
  //     },
  //   },
  // },
})
