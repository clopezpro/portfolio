// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image',
    'motion-v/nuxt',
    '@nuxtjs/sitemap'
  ],
  devtools: {
    enabled: true
  },
  css: ['~/assets/css/main.css'],
  site: {
    url: 'https://clopezpro.com',
    name: 'Christian López — Firmas Electrónicas, Facturador SRI y Desarrollo Web'
  },
  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },
  runtimeConfig: {
    contactToEmail: process.env.CONTACT_TO_EMAIL || 'clopezpro@outlook.com',
    resendApiKey: process.env.RESEND_API_KEY || '',
    resendFromEmail: process.env.RESEND_FROM_EMAIL || 'Contacto Web <onboarding@resend.dev>',
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
    telegramChatId: process.env.TELEGRAM_CHAT_ID || '',
    contactWebhookUrl: process.env.CONTACT_WEBHOOK_URL || '',
    turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY || '',
    public: {
      turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || ''
    }
  },
  devServer: {
    port: 4008,
    host: '0.0.0.0' // Allows access from other devices on the network
  },
  compatibilityDate: '2024-11-01',
  nitro: {
    prerender: {
      routes: [
        '/',
        '/firma-electronica-ecuador',
        '/facturador',
        '/desarrollo-freelance',
        '/projects',
        '/about',
        '/blog'
      ],
      crawlLinks: true
    }
  },
  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },
  ogImage: {
    zeroRuntime: true
  },
  sitemap: {
    zeroRuntime: true,
    autoLastmod: true,
    exclude: [
      '/projects/SRI-Match',
      '/projects/bilReader',
      '/projects/sri-match',
      '/projects/srimatch',
      '/projects/bilreader'
    ]
  }
})
