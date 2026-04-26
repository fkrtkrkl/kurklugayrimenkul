// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: [
    '@nuxt/ui',
    '@nuxt/content',
  ],

  // Nuxt UI theming
  ui: {
    global: true,
    icons: ['heroicons', 'lucide'],
  },

  // App head defaults
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: { lang: 'tr' },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700&display=swap',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Nuxt Content
  content: {
    highlight: {
      theme: 'github-dark',
    },
    markdown: {
      anchorLinks: false,
    },
  },

  // CSS
  css: ['~/assets/css/main.css'],

  // Tailwind config
  tailwindcss: {
    configPath: '~/tailwind.config.ts',
    exposeConfig: true,
  },

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: false,
  },

  // Runtime config
  runtimeConfig: {
    emailTo: process.env.EMAIL_TO || 'info@kurklugayrimenkul.com',
    public: {
      siteUrl: process.env.SITE_URL || 'https://kurklugayrimenkul.com',
      whatsappNumber: process.env.WHATSAPP_NUMBER || '905321234567',
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || '',
    },
  },

  // Nitro
  nitro: {
    compressPublicAssets: true,
    preset: 'node-server',
  },

  // Experimental
  experimental: {
    viewTransition: true,
    payloadExtraction: true,
  },
})
