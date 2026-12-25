/**
 * ============================================================================
 * NUXT 3 ANA YAPILANDIRMA DOSYASI (nuxt.config.ts)
 * ----------------------------------------------------------------------------
 * SUNUM NOTU:
 * - TypeScript strict modu aciktir; acik `any` kullanimi yasaktir.
 * - `components` ayari ile Atomic Design klasorleri (`atoms`, `molecules`,
 *   `organisms`) prefix olmadan auto-import edilir (or: <BaseButton />,
 *   <SearchBar />, <SiteHeader />).
 * - `routeRules` ile sayfa bazinda bilincli render stratejisi tanimlanmistir:
 *     * SSR (6+ rota) : SEO ve guncel katalog icerigi gereken sayfalar
 *     * SSG (6 rota)  : Nadir degisen statik bilgilendirme sayfalari (prerender)
 *     * CSR (12 rota) : Kullaniciya ozel, SEO gerektirmeyen giris/sepet/hesap
 * - `runtimeConfig` ile Express API adresi ve Firebase anahtarlari .env
 *   uzerinden guvenli sekilde okunur; gizli anahtarlar repoya konmaz.
 * ============================================================================
 */
export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',

  devtools: { enabled: false },
  telemetry: false,

  // Nuxt 3.21'in deneysel uygulama manifesti dev sunucusunda #app-manifest
  // sanal modülünü çözemediği için kullanılmayan özelliği kapatıyoruz.
  experimental: {
    appManifest: false
  },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],

  typescript: {
    strict: true,
    typeCheck: false
  },

  css: ['~/assets/css/main.css'],

  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false }
  ],

  pinia: {
    storesDirs: ['./stores/**']
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | KRONO Saat',
      title: 'KRONO Saat — Casio İlhamlı Saat & Teknoloji Mağazası',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'KRONO Saat: G-CORE, B-ACTIVE, EDILINE, PRO-PEAK, SHINE-S ve VINTAGE-X serileri ile egitim amacli Casio ilhamli e-ticaret klonu.'
        },
        { name: 'theme-color', content: '#0b2240' }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || ''
    }
  },

  /**
   * SAYFA BAZLI RENDER MODU DAGILIMI (SSR / SSG / CSR)
   * PDF Gereksinimi: en az SSR 6, SSG 4, CSR 2
   * Bizim Dagilimimiz: SSR 8, SSG 6, CSR 12
   */
  routeRules: {
    // --- SSR (Sunucuda Render - SEO ve guncel katalog icin) ---
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/brand/**': { ssr: true },
    '/brands': { ssr: true },
    '/campaign/**': { ssr: true },
    '/campaigns': { ssr: true },

    // --- SSG / Statik HTML (Build sirasinda prerender edilir) ---
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },

    // --- CSR (Istemcide Render - Kullaniciya ozel sayfalar, SEO gerekmez) ---
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/order-success': { ssr: false },
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/forgot-password': { ssr: false },
    '/account': { ssr: false },
    '/account/**': { ssr: false }
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: ['/about', '/faq', '/contact', '/privacy', '/returns', '/terms'],
      failOnError: false
    }
  },

  tailwindcss: {
    config: {
      theme: {
        extend: {
          colors: {
            brand: {
              navy: '#0b2240',
              blue: '#0032a0',
              ink: '#111827',
              accent: '#d9261c',
              silver: '#e5e7eb',
              surface: '#f5f6f8',
              muted: '#6b7280'
            }
          },
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
          }
        }
      }
    }
  }
})
