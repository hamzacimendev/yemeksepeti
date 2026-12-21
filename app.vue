<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'tr' },
  titleTemplate: (title) => (title ? `${title} | Yemeksepeti Klon` : 'Yemeksepeti Klon — Yemek ve Market Siparişi'),
})

// Footer, filtre paneli ve arama gibi birçok bileşenin ihtiyaç duyduğu katalog listeleri
// render başlamadan bir kez yüklenir (SSR'da sunucuda; durum istemciye aktarılır).
const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load())
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
