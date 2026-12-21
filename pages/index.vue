<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types'

/**
 * Ana sayfa (SSR) — Restoran sekmesi: solda filtre paneli; sağda banner, kampanyalar,
 * mobil uygulama tanıtımı ve filtrelenebilir / sayfalı "Tüm Restoranlar" ızgarası.
 */
useSeoMeta({
  title: 'Yemek Siparişi',
  description: 'Yüzlerce restorandan online yemek siparişi verin. Kampanyalar, ücretsiz teslimat fırsatları ve daha fazlası.',
  ogTitle: 'Yemeksepeti Klon — Online Yemek Siparişi',
  ogDescription: 'Restoranları keşfedin, filtreleyin ve dakikalar içinde sipariş verin.',
  ogType: 'website',
})

const ui = useUiStore()
const { apiQuery, update, reset } = useRestaurantFilters({ mode: 'delivery' })
const { data: result, pending, error, refresh } = await useRestaurantList(apiQuery, 'home')
const { data: campaigns, pending: campaignsPending } = await useAsyncData(
  'home-campaigns',
  async () => (await apiFetch<ApiResponse<Campaign[]>>('/campaigns', { mode: 'delivery' })).data,
)

function goPage(page: number) {
  void update({ page })
  if (import.meta.client) document.getElementById('tum-restoranlar')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="container py-6">
    <div class="grid gap-8 lg:grid-cols-[218px_1fr]">
      <aside class="hidden lg:block">
        <div class="sticky top-[140px] max-h-[calc(100vh-160px)] overflow-y-auto rounded-lg border border-line p-5">
          <OrganismsFilterSidebar variant="delivery" />
        </div>
      </aside>

      <div class="flex min-w-0 flex-col gap-10">
        <OrganismsHomeHero />
        <OrganismsCampaignStrip :campaigns="campaigns ?? []" :loading="campaignsPending" />
        <OrganismsAppPromo />

        <div id="tum-restoranlar" class="scroll-mt-40">
          <div class="mb-4 flex items-center justify-between lg:hidden">
            <span class="text-sm text-ink-muted">{{ result?.meta.total ?? 0 }} restoran</span>
            <AtomsButton variant="outline" size="sm" @click="ui.openDrawer('filters')"><AtomsIcon name="filter" :size="16" /> Filtrele</AtomsButton>
          </div>
          <OrganismsRestaurantGrid
            title="Tüm Restoranlar"
            :result="result"
            :pending="pending"
            :error="error"
            @retry="refresh"
            @page="goPage"
            @reset="reset"
          />
        </div>
      </div>
    </div>
    <ClientOnly><OrganismsMobileFilterDrawer variant="delivery" :result-count="result?.meta.total" /></ClientOnly>
  </div>
</template>
