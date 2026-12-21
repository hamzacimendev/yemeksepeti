// https://nuxt.com/docs/api/configuration/nuxt-config

/** SSG (prerender) edilen statik bilgilendirme sayfaları */
const staticPages = [
  '/hakkimizda',
  '/yardim',
  '/iletisim',
  '/gizlilik-politikasi',
  '/iade-ve-degisim',
  '/kullanim-kosullari',
  '/cerez-politikasi',
]

/** SSR — SEO gerektiren, içeriği sık değişen herkese açık sayfalar */
const ssr = { ssr: true, headers: { 'cache-control': 'public, max-age=0, s-maxage=60' } } as const
/** CSR — kullanıcıya özel, giriş gerektiren, SEO gerektirmeyen sayfalar */
const csr = { ssr: false } as const

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt', '@nuxt/eslint'],

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false,
  },

  /**
   * .env üzerinden okunan yapılandırma. NUXT_ / NUXT_PUBLIC_ önekli ortam değişkenleri
   * çalışma anında bu anahtarların üzerine yazılır (ör. NUXT_PUBLIC_API_BASE → public.apiBase).
   */
  runtimeConfig: {
    /** Yalnızca sunucuda (SSR sırasında) kullanılan API adresi */
    apiBaseServer: '',
    public: {
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: '',
      firebaseUseEmulator: false,
    },
  },

  /** Sayfa bazlı render modu dağılımı — gerekçeler README.md içinde */
  routeRules: {
    // SSR
    '/': ssr,
    '/gel-al': ssr,
    '/mutfak/**': ssr,
    '/restoran/**': ssr,
    '/urun/**': ssr,
    '/arama': ssr,
    '/kampanyalar': ssr,
    '/kampanya/**': ssr,
    '/marka/**': ssr,
    '/marketler': ssr,
    '/market': ssr,
    '/sehir/**': ssr,

    // SSG (build sırasında statik HTML üretilir)
    ...Object.fromEntries(staticPages.map((path) => [path, { prerender: true }])),

    // CSR (ssr: false)
    '/sepet': csr,
    '/odeme': csr,
    '/odeme/**': csr,
    '/siparis-onay/**': csr,
    '/hesap': csr,
    '/hesap/**': csr,
    '/giris': csr,
    '/kayit': csr,
    '/sifremi-unuttum': csr,
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: staticPages,
    },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [{ name: 'theme-color', content: '#EA004B' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap',
        },
      ],
    },
  },

  vite: {
    build: {
      // Firestore SDK'sı tek başına ~590 kB'lık bir parçadır; dinamik import ile yalnızca
      // Firebase yapılandırılmışsa indirilir (bkz. plugins/01.firebase.client.ts).
      chunkSizeWarningLimit: 650,
    },
  },

  tailwindcss: {
    cssPath: false,
    configPath: 'tailwind.config.ts',
    viewer: false,
  },
})
