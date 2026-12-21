<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types'

/** Gel Al (SSR) — restorandan teslim alınan siparişler: harita bannerı, kampanyalar, mutfaklar, restoranlar */
useSeoMeta({
  title: 'Gel Al',
  description: 'Siparişinizi verin, sıra beklemeden restorandan teslim alın. Gel Al siparişlerine özel indirimler.',
  ogTitle: 'Gel Al — Yemeksepeti Klon',
  ogDescription: 'Semtindeki restoranları keşfet, siparişini gel al.',
})

const ui = useUiStore()
const catalog = useCatalogStore()
const { apiQuery, update, reset } = useRestaurantFilters({ mode: 'pickup', sort: 'distance' })
const { data: result, pending, error, refresh } = await useRestaurantList(apiQuery, 'pickup')
const { data: campaigns } = await useAsyncData('pickup-campaigns', async () => (await apiFetch<ApiResponse<Campaign[]>>('/campaigns', { mode: 'pickup' })).data)

onMounted(() => {
  ui.orderMode = 'pickup'
})
onBeforeUnmount(() => {
  ui.orderMode = 'delivery'
})
</script>

<template>
  <div class="container py-6">
    <div class="grid gap-8 lg:grid-cols-[218px_1fr]">
      <aside class="hidden lg:block">
        <div class="sticky top-[140px] max-h-[calc(100vh-160px)] overflow-y-auto rounded-lg border border-line p-5">
          <OrganismsFilterSidebar variant="pickup" />
        </div>
      </aside>
      <div class="flex min-w-0 flex-col gap-10">
        <section
          class="relative flex h-[108px] items-center overflow-hidden rounded-lg bg-[#E8EEF2] px-5"
          style="background-image: repeating-linear-gradient(35deg, #dfe7ec 0 2px, transparent 2px 46px), repeating-linear-gradient(-55deg, #f3d98a 0 6px, transparent 6px 120px), radial-gradient(circle at 70% 40%, #9cc9e8 0 60px, transparent 61px)"
        >
          <div>
            <p class="text-base font-semibold text-ink-strong">Semtindeki restoranları keşfet</p>
            <AtomsButton variant="outline" size="sm" class="mt-2 border-white" @click="ui.openModal('address')">
              Haritada göster <AtomsIcon name="arrow-right" :size="16" class="text-brand" />
            </AtomsButton>
          </div>
        </section>
        <OrganismsCampaignStrip :campaigns="campaigns ?? []" />
        <OrganismsCuisineStrip :cuisines="catalog.cuisines" />
        <div>
          <div class="mb-4 flex justify-end lg:hidden">
            <AtomsButton variant="outline" size="sm" @click="ui.openDrawer('filters')"><AtomsIcon name="filter" :size="16" /> Filtrele</AtomsButton>
          </div>
          <OrganismsRestaurantGrid
            title="Tüm Restoranlar"
            mode="pickup"
            :result="result"
            :pending="pending"
            :error="error"
            @retry="refresh"
            @page="(p) => update({ page: p })"
            @reset="reset"
          />
        </div>
      </div>
    </div>
    <ClientOnly><OrganismsMobileFilterDrawer variant="pickup" :result-count="result?.meta.total" /></ClientOnly>
  </div>
</template>
