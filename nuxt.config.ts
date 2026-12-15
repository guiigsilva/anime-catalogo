export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  typescript: { strict: true },
  runtimeConfig: {
    public: { jikanBaseUrl: 'https://api.jikan.moe/v4' }
  }
})
