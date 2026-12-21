<script setup lang="ts">
/** Marketler (SSR) — çiçekçi, pet shop, kırtasiye gibi mağazalar; mağaza türü filtresi */
useSeoMeta({
  title: 'Marketler ve Mağazalar',
  description: 'Çiçek, pet shop, su, kasap, manav ve daha fazlası kapında.',
  ogTitle: 'Marketler — Yemeksepeti Klon',
  ogDescription: 'Yakınındaki mağazalardan online sipariş.',
})

const ui = useUiStore()
const { apiQuery, update, reset } = useRestaurantFilters({ kind: 'shop' })
const { data: result, pending, error, refresh } = await useRestaurantList(apiQuery, 'shops')
</script>

<template>
  <div class="container py-6">
    <div class="grid gap-8 lg:grid-cols-[218px_1fr]">
      <aside class="hidden lg:block">
        <div class="sticky top-[140px] rounded-lg border border-line p-5"><OrganismsFilterSidebar variant="shop" /></div>
      </aside>
      <div class="min-w-0">
        <div class="mb-4 flex justify-end lg:hidden">
          <AtomsButton variant="outline" size="sm" @click="ui.openDrawer('filters')"><AtomsIcon name="filter" :size="16" /> Filtrele</AtomsButton>
        </div>
        <section class="mb-10 flex items-center gap-4 rounded-lg bg-brand-light p-5">
          <span class="flex h-14 w-14 items-center justify-center rounded-lg bg-brand text-white"><AtomsIcon name="store" :size="28" /></span>
          <div>
            <p class="text-lg font-bold text-ink-strong">Y-Market'te binlerce ürün</p>
            <p class="text-sm text-ink">Dakikalar içinde kapında.</p>
          </div>
          <AtomsButton class="ml-auto" to="/market">Y-Market'e git</AtomsButton>
        </section>
        <OrganismsRestaurantGrid
          title="Tüm Mağazalar"
          :result="result"
          :pending="pending"
          :error="error"
          :columns="4"
          empty-title="Bu türde mağaza bulunamadı"
          @retry="refresh"
          @page="(p) => update({ page: p })"
          @reset="reset"
        />
      </div>
    </div>
    <ClientOnly><OrganismsMobileFilterDrawer variant="shop" :result-count="result?.meta.total" /></ClientOnly>
  </div>
</template>
