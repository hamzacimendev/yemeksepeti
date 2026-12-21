<script setup lang="ts">
import type { ApiResponse, MarketHome, Product } from '~/types'

/** Y-Market (SSR) — solda kategoriler, ortada arama + bannerlar + ürün satırları, sağda sepet */
definePageMeta({ headerNav: false, headerSearch: false })
useSeoMeta({
  title: 'Y-Market — Online Market Alışverişi',
  description: 'Meyve, sebze, et, süt ürünleri, atıştırmalık ve temizlik ürünleri dakikalar içinde kapında.',
  ogTitle: 'Y-Market — Yemeksepeti Klon',
  ogDescription: 'Binlerce market ürünü, hızlı teslimat.',
})

const route = useRoute()
const router = useRouter()
const { add } = useCart()
const cart = useCartStore()
const ui = useUiStore()
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const { data, pending, error, refresh } = await useAsyncData('market', async () => (await apiFetch<ApiResponse<MarketHome>>('/market')).data)

const activeCategory = computed(() => (typeof route.query.kategori === 'string' ? route.query.kategori : null))
const search = ref('')
const heroIndex = ref(0)
const heroBanners = computed(() => data.value?.banners.filter((b) => b.placement === 'market-hero') ?? [])
const promoBanners = computed(() => data.value?.banners.filter((b) => b.placement === 'market-promo') ?? [])

const rows = computed(() => {
  if (!data.value) return []
  let list = data.value.rows
  if (activeCategory.value && activeCategory.value !== 'firsatlar') list = list.filter((r) => r.id === activeCategory.value)
  if (activeCategory.value === 'firsatlar') list = list.filter((r) => r.id === 'firsatlar')
  const q = search.value.trim().toLocaleLowerCase('tr-TR')
  if (q) list = list.map((r) => ({ ...r, products: r.products.filter((p) => p.name.toLocaleLowerCase('tr-TR').includes(q)) })).filter((r) => r.products.length)
  return list
})

function setCategory(slug: string | null) {
  void router.replace({ query: slug ? { kategori: slug } : {} })
}

function addProduct(p: Product) {
  if (data.value) void add(p, data.value.store)
}
</script>

<template>
  <div class="bg-white">
    <MoleculesErrorState v-if="error" class="container my-10" :message="apiErrorInfo(error).message" @retry="refresh" />
    <div v-else-if="pending" class="container py-10"><AtomsSkeleton height="500px" rounded="lg" /></div>
    <div v-else-if="data" class="grid lg:grid-cols-[218px_1fr_300px]">
      <!-- Sol: mağaza bilgisi + kategoriler -->
      <aside class="hidden border-r border-line px-5 py-6 lg:block">
        <h1 class="text-lg font-bold text-ink-strong">{{ data.store.name }} ({{ data.store.city }})</h1>
        <p class="mt-3 text-xs">{{ data.store.deliveryFee.toLocaleString('tr-TR') }} TL teslimat ücreti</p>
        <p class="text-xs">{{ data.store.minBasket.toLocaleString('tr-TR') }} TL minimum</p>
        <p class="mt-3 text-xs">Teslimat süresi: {{ data.store.deliveryTimeMin }} dakika</p>
        <AtomsButton variant="outline" size="sm" block class="mt-3">Mağaza ve ücret bilgisi</AtomsButton>
        <h2 class="mt-8 text-lg font-bold">Kategoriler</h2>
        <ul class="mt-3">
          <li>
            <button type="button" class="flex w-full items-center justify-between py-2.5 text-sm" :class="!activeCategory && 'font-bold'" @click="setCategory(null)">
              Tümü <AtomsIcon name="chevron-right" :size="16" />
            </button>
          </li>
          <li v-for="c in data.categories" :key="c.slug">
            <button type="button" class="flex w-full items-center justify-between py-2.5 text-left text-sm" :class="activeCategory === c.slug && 'font-bold text-brand'" @click="setCategory(c.slug)">
              <span class="flex items-center gap-2">{{ c.name }}</span>
              <AtomsIcon name="chevron-right" :size="16" />
            </button>
          </li>
        </ul>
      </aside>

      <!-- Orta -->
      <div class="min-w-0 px-4 py-6 lg:px-5">
        <MoleculesSearchBar v-model="search" size="lg" placeholder="Ürünleri ara" class="sticky top-[72px] z-10" />

        <div v-if="!search && !activeCategory" class="mt-6 grid gap-4 md:grid-cols-2">
          <div
            v-for="(b, i) in heroBanners.slice(0, 2)"
            :key="b.id"
            class="relative flex h-48 flex-col justify-end overflow-hidden rounded-lg p-5 text-white"
            :class="i === 1 && 'hidden md:flex'"
            :style="{ backgroundColor: heroBanners[(heroIndex + i) % heroBanners.length]?.color }"
          >
            <span class="absolute right-4 top-3 text-7xl" aria-hidden="true">{{ heroBanners[(heroIndex + i) % heroBanners.length]?.image }}</span>
            <p class="text-2xl font-bold">{{ heroBanners[(heroIndex + i) % heroBanners.length]?.title }}</p>
            <p class="text-sm opacity-90">{{ heroBanners[(heroIndex + i) % heroBanners.length]?.subtitle }}</p>
          </div>
        </div>
        <div v-if="!search && !activeCategory" class="mt-2 flex justify-center gap-1.5">
          <button v-for="(b, i) in heroBanners" :key="b.id" type="button" class="h-2 w-2 rounded-full" :class="i === heroIndex ? 'bg-ink' : 'bg-line-strong'" :aria-label="`Banner ${i + 1}`" @click="heroIndex = i" />
        </div>

        <div class="scrollbar-none mt-6 flex gap-3 overflow-x-auto pb-2">
          <button
            v-for="c in data.categories"
            :key="c.slug"
            type="button"
            class="flex w-[84px] shrink-0 flex-col items-center gap-2 text-center"
            @click="setCategory(c.slug)"
          >
            <span class="block h-[76px] w-[76px] overflow-hidden rounded-lg border-2" :class="activeCategory === c.slug ? 'border-brand' : 'border-transparent'" :style="{ backgroundColor: c.color }">
              <AtomsImage :src="c.image" :alt="c.name" class="h-full w-full" />
            </span>
            <span class="text-xs text-ink">{{ c.name }}</span>
          </button>
        </div>

        <div v-if="!search && !activeCategory" class="mt-6 grid gap-4 md:grid-cols-2">
          <button v-for="b in promoBanners" :key="b.id" type="button" class="flex h-28 items-center justify-between rounded-lg p-5 text-left" :style="{ backgroundColor: b.color }" @click="setCategory(b.ctaLink?.split('=')[1] ?? null)">
            <span><span class="block text-lg font-bold text-ink-strong">{{ b.title }}</span><span class="text-sm text-ink">{{ b.subtitle }}</span></span>
            <span class="text-5xl" aria-hidden="true">{{ b.image }}</span>
          </button>
        </div>

        <MoleculesEmptyState v-if="!rows.length" title="Ürün bulunamadı" :description="search ? `'${search}' için sonuç yok.` : undefined" icon="search" />
        <section v-for="row in rows" :key="row.id" class="mt-8">
          <div class="mb-3 flex items-center justify-between">
            <h2 class="text-xl font-bold text-ink-strong">{{ row.title }}</h2>
            <button v-if="!activeCategory" type="button" class="text-sm font-semibold" @click="setCategory(row.id)">Tümünü Gör</button>
          </div>
          <div class="scrollbar-none flex gap-4 overflow-x-auto pb-2" :class="activeCategory && 'flex-wrap'">
            <MoleculesProductTile
              v-for="p in row.products"
              :key="p.id"
              :product="p"
              :quantity="mounted && cart.cart.restaurantId === data.store.id ? cart.quantityOf(p.id) : 0"
              @add="addProduct"
              @open="ui.openProduct(p, data.store)"
            />
          </div>
        </section>
      </div>

      <!-- Sağ: sepet -->
      <aside class="hidden border-l border-line p-4 lg:block">
        <div class="sticky top-20">
          <OrganismsCartPanel :restaurant="data.store" :show-mode-switch="false" />
        </div>
      </aside>
    </div>
  </div>
</template>
