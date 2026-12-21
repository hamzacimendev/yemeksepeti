<script setup lang="ts">
/** Şehir sayfası (SSR, dinamik rota) — footer'daki şehir bağlantıları; mutfaklar ve restoranlar */
const route = useRoute()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))
const city = computed(() => catalog.cities.find((c) => c.slug === slug.value))
if (!city.value) throw createError({ statusCode: 404, statusMessage: 'Şehir bulunamadı', fatal: true })

const { data: result, pending, error, refresh } = await useRestaurantList(() => ({ sort: 'rating', limit: 8 }), `city-${slug.value}`)

useSeoMeta({
  title: () => `${city.value?.name} Yemek Siparişi`,
  description: () => `${city.value?.name} genelinde restoranlardan online yemek siparişi.`,
  ogTitle: () => `${city.value?.name} — Yemeksepeti Klon`,
  ogDescription: () => `${city.value?.name} restoranları ve mutfakları.`,
})
</script>

<template>
  <div class="container py-6">
    <MoleculesBreadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: city?.name ?? '' }]" />
    <h1 class="mt-4 text-[28px] font-normal leading-9 text-ink-strong">{{ city?.name }} yemek siparişi</h1>
    <p v-if="city?.slug !== 'istanbul'" class="mt-2 rounded-lg bg-surface-muted p-3 text-sm text-ink">
      Not: Bu klon projedeki örnek restoran verileri İstanbul içindir; diğer şehirlerde aynı örnek restoranlar gösterilir.
    </p>
    <OrganismsCuisineStrip class="mt-8" :cuisines="catalog.cuisines" :title="`${city?.name} mutfakları`" />
    <OrganismsRestaurantGrid class="mt-10" title="En yüksek puanlı restoranlar" :result="result" :pending="pending" :error="error" :columns="4" @retry="refresh" @reset="navigateTo('/')" />
  </div>
</template>
