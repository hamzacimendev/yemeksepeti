<script setup lang="ts">
import type { ApiResponse, SearchResult } from '~/types'

/** Arama sonuçları (SSR) — restoranlar, ürünler ve mutfaklar sekmeleri */
const route = useRoute()
const router = useRouter()
const q = computed(() => String(route.query.q ?? '').trim())
const tab = computed({
  get: () => String(route.query.sekme ?? 'restoranlar'),
  set: (v: string) => router.replace({ query: { ...route.query, sekme: v } }),
})

const { data, pending, error, refresh } = await useAsyncData(
  () => `search:${q.value}`,
  async () => (q.value.length >= 2 ? (await apiFetch<ApiResponse<SearchResult>>('/search', { q: q.value })).data : null),
  { watch: [q] },
)

useSeoMeta({
  title: () => (q.value ? `"${q.value}" arama sonuçları` : 'Arama'),
  description: () => `${q.value} için restoran, ürün ve mutfak sonuçları.`,
  ogTitle: () => `"${q.value}" — Yemeksepeti Klon`,
  ogDescription: 'Restoran, ürün ve mutfaklarda arama yapın.',
  robots: 'noindex, follow',
})

const tabs = computed(() => [
  { key: 'restoranlar', label: 'Restoranlar', count: data.value?.restaurants.length ?? 0 },
  { key: 'urunler', label: 'Ürünler', count: data.value?.products.length ?? 0 },
])
const restaurantResult = computed(() =>
  data.value
    ? {
        success: true as const,
        data: data.value.restaurants,
        meta: { page: 1, limit: 100, total: data.value.restaurants.length, totalPages: 1, hasNext: false, hasPrev: false },
      }
    : null,
)
</script>

<template>
  <div class="container py-6">
    <MoleculesBreadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Arama' }]" />
    <h1 class="mt-4 text-[28px] font-normal leading-9 text-ink-strong">
      <template v-if="q">"{{ q }}" için sonuçlar</template>
      <template v-else>Arama</template>
    </h1>

    <MoleculesEmptyState v-if="q.length < 2" title="Ne yemek istersin?" description="Aramak için en az 2 karakter girin." icon="search" />
    <template v-else>
      <div v-if="data?.cuisines.length" class="mt-4 flex flex-wrap gap-2">
        <span class="text-sm text-ink-muted">İlgili mutfaklar:</span>
        <NuxtLink v-for="c in data.cuisines" :key="c.slug" :to="`/mutfak/${c.slug}`" class="rounded-pill border border-line-strong px-3 py-1 text-sm font-semibold hover:border-ink">
          {{ c.name }}
        </NuxtLink>
      </div>
      <MoleculesTabs v-model="tab" :items="tabs" class="mt-6 border-b border-line" />

      <div class="mt-6">
        <OrganismsRestaurantGrid
          v-if="tab === 'restoranlar'"
          :result="restaurantResult"
          :pending="pending"
          :error="error"
          :columns="4"
          :empty-title="`'${q}' ile eşleşen restoran bulunamadı`"
          @retry="refresh"
          @reset="navigateTo('/')"
        />
        <template v-else>
          <div v-if="pending" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AtomsSkeleton v-for="n in 6" :key="n" height="120px" rounded="lg" />
          </div>
          <MoleculesErrorState v-else-if="error" @retry="refresh" />
          <MoleculesEmptyState v-else-if="!data?.products.length" :title="`'${q}' ile eşleşen ürün bulunamadı`" icon="search" />
          <div v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <NuxtLink v-for="p in data.products" :key="p.id" :to="`/urun/${p.slug}`" class="flex gap-3 rounded-lg border border-line bg-white p-3 transition hover:shadow-card">
              <div class="min-w-0 flex-1">
                <p class="line-clamp-1 text-sm font-semibold text-ink-strong">{{ p.name }}</p>
                <AtomsPrice class="mt-1 block" :value="p.price" :old-value="p.oldPrice" />
                <p class="mt-1 line-clamp-2 text-xs text-ink-muted">{{ p.description }}</p>
              </div>
              <AtomsImage :src="p.image" :alt="p.name" class="h-20 w-20 shrink-0" />
            </NuxtLink>
          </div>
        </template>
      </div>
    </template>
  </div>
</template>
