<script setup lang="ts">
import type { ApiResponse, Cuisine } from '~/types'

/** Mutfak (kategori) listeleme (SSR) — filtre, sıralama, sayfalama + popüler ürünler (dinamik rota) */
const route = useRoute()
const ui = useUiStore()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))

const { data: cuisine, error: cuisineError } = await useAsyncData(`cuisine:${slug.value}`, async () =>
  (await apiFetch<ApiResponse<Cuisine>>(`/cuisines/${slug.value}`)).data,
)
if (cuisineError.value) {
  const info = apiErrorInfo(cuisineError.value)
  throw createError({ statusCode: info.status, statusMessage: info.message, fatal: true })
}

const { state, apiQuery, update, reset } = useRestaurantFilters(() => ({ cuisine: slug.value }))
const { data: result, pending, error, refresh } = await useRestaurantList(apiQuery, `cuisine-list`)
const { data: products, pending: productsPending } = await useProductList(() => ({ cuisine: slug.value, sort: 'rating', limit: 8 }), 'cuisine-products')

const title = computed(() => cuisine.value?.name ?? 'Mutfak')
useSeoMeta({
  title: () => `${title.value} Siparişi`,
  description: () => `${title.value} restoranlarından online sipariş verin. ${cuisine.value?.description ?? ''}`,
  ogTitle: () => `${title.value} — Yemeksepeti Klon`,
  ogDescription: () => cuisine.value?.description ?? '',
  ogImage: () => cuisine.value?.image,
})

const extraCuisines = computed(() => state.value.cuisines.filter((c) => c !== slug.value))
</script>

<template>
  <div class="container py-6">
    <MoleculesBreadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Mutfaklar', to: '/' }, { label: title }]" />
    <div class="mt-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="text-[28px] font-normal leading-9 text-ink-strong">{{ title }} Restoranları</h1>
        <p class="mt-1 text-sm text-ink-muted">{{ cuisine?.description }}</p>
      </div>
      <AtomsButton variant="outline" size="sm" class="lg:hidden" @click="ui.openDrawer('filters')"><AtomsIcon name="filter" :size="16" /> Filtrele</AtomsButton>
    </div>

    <div class="scrollbar-none mt-6 flex gap-2 overflow-x-auto">
      <NuxtLink
        v-for="c in catalog.cuisines"
        :key="c.slug"
        :to="`/mutfak/${c.slug}`"
        class="shrink-0 rounded-pill border px-4 py-2 text-sm font-semibold transition"
        :class="c.slug === slug ? 'border-ink-strong bg-ink-strong text-white' : 'border-line-strong text-ink hover:border-ink'"
      >
        {{ c.name }}
      </NuxtLink>
    </div>

    <div class="mt-8 grid gap-8 lg:grid-cols-[218px_1fr]">
      <aside class="hidden lg:block">
        <div class="sticky top-[140px] rounded-lg border border-line p-5"><OrganismsFilterSidebar :show-cuisines="false" /></div>
      </aside>
      <div class="flex min-w-0 flex-col gap-10">
        <p v-if="extraCuisines.length" class="text-sm text-ink-muted">Ek mutfak filtresi: {{ extraCuisines.join(', ') }}</p>
        <OrganismsRestaurantGrid
          :title="`${title} restoranları`"
          :result="result"
          :pending="pending"
          :error="error"
          :empty-title="`Bu filtrelerle ${title} restoranı bulunamadı`"
          @retry="refresh"
          @page="(p) => update({ page: p })"
          @reset="reset"
        />
        <section>
          <MoleculesSectionHeader :title="`Popüler ${title} ürünleri`" variant="section" />
          <div v-if="productsPending" class="grid gap-4 md:grid-cols-2">
            <AtomsSkeleton v-for="n in 4" :key="n" height="120px" rounded="lg" />
          </div>
          <div v-else class="grid gap-4 md:grid-cols-2">
            <NuxtLink v-for="p in products?.data ?? []" :key="p.id" :to="`/urun/${p.slug}`" class="flex gap-3 rounded-lg border border-line p-3 hover:shadow-card">
              <AtomsImage :src="p.image" :alt="p.name" class="h-20 w-20 shrink-0" />
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold">{{ p.name }}</p>
                <AtomsRating :value="p.rating" :count="p.ratingCount" />
                <AtomsPrice class="mt-1 block" :value="p.price" :old-value="p.oldPrice" />
              </div>
            </NuxtLink>
          </div>
        </section>
      </div>
    </div>
    <ClientOnly><OrganismsMobileFilterDrawer :result-count="result?.meta.total" /></ClientOnly>
  </div>
</template>
