declare const process: {
  env: {
    NODE_ENV?: string
  }
}

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@vueuse/nuxt'
  ],
  devtools: {
    enabled: true
  },
  app: {
    baseURL: process.env.NODE_ENV === 'production'
      ? '/access-nri-carbon-dashboard/'
      : '/'
  },
  css: ['~/assets/css/main.css'],
  routeRules: {
    '/api/**': {
      cors: true
    }
  },
  compatibilityDate: '2024-07-11',
  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
