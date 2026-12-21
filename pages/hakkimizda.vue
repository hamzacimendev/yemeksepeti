<script setup lang="ts">
/** Hakkımızda (SSG — build sırasında statik HTML üretilir) */
definePageMeta({ layout: 'static' })
useSeoMeta({
  title: 'Hakkımızda',
  description: 'Yemeksepeti Klon, Web Programlama dersi kapsamında geliştirilen eğitim amaçlı bir yemek siparişi ön yüz projesidir.',
  ogTitle: 'Hakkımızda — Yemeksepeti Klon',
  ogDescription: 'Projenin amacı, kapsamı ve kullanılan teknolojiler.',
})

const stats = [
  { value: '35', label: 'Örnek restoran ve mağaza' },
  { value: '300+', label: 'Menü ürünü' },
  { value: '18', label: 'Mutfak' },
  { value: '81', label: 'Şehir' },
]
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-ink-strong">Hakkımızda</h1>
    <p class="mt-4">
      <strong>Yemeksepeti Klon</strong>, Web Programlama dersi dönem projesi kapsamında geliştirilmiş, yalnızca eğitim amaçlı bir
      online yemek ve market siparişi ön yüz uygulamasıdır. Projede yer alan restoranlar, ürünler, fiyatlar ve kampanyalar
      tamamen kurgusaldır; gerçek bir işletmeyle bağlantısı yoktur. Gerçek ödeme, kargo ya da stok entegrasyonu yapılmaz.
    </p>
    <div class="my-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div v-for="s in stats" :key="s.label" class="rounded-lg bg-brand-light p-4 text-center">
        <p class="text-3xl font-bold text-brand">{{ s.value }}</p>
        <p class="mt-1 text-xs text-ink">{{ s.label }}</p>
      </div>
    </div>
    <h2 class="mt-8 text-xl font-bold text-ink-strong">Amacımız</h2>
    <p class="mt-2">
      Modern bir Vue ekosistemi yığınını (Nuxt 3, TypeScript, Pinia), Atomic Design bileşen mimarisini, farklı render
      stratejilerini (SSR, SSG, CSR) ve iki farklı veri kaynağını (Express + JSON ve Firebase) gerçekçi bir senaryo üzerinde
      bir arada uygulamak.
    </p>
    <h2 class="mt-8 text-xl font-bold text-ink-strong">Teknolojiler</h2>
    <ul class="mt-2 list-disc space-y-1 pl-6">
      <li>Nuxt 3 ve Vue 3 Composition API (<code>&lt;script setup lang="ts"&gt;</code>)</li>
      <li>TypeScript (strict mod)</li>
      <li>Pinia ile durum yönetimi</li>
      <li>Tailwind CSS ile hedef siteden ölçülen tasarım token'ları</li>
      <li>Express 5 ile yazılmış yerel katalog API'si</li>
      <li>Firebase Authentication ve Cloud Firestore</li>
    </ul>
    <h2 class="mt-8 text-xl font-bold text-ink-strong">Telif ve etik</h2>
    <p class="mt-2">
      Hedef sitenin logosu, fotoğrafları ve metinleri kopyalanmamıştır. Görseller proje içinde üretilen yer tutucu SVG
      çizimlerdir. Hedef sitenin API'lerine otomatik istek atılmamıştır.
    </p>
  </div>
</template>
