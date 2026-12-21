<script setup lang="ts">
/**
 * Restoran / mağaza sayfası (SSR, dinamik rota) — belgedeki "marka / mağaza sayfası".
 * Üst bilgi + fırsatlar, yapışkan menü sekmeleri, ürün kartları ve sağda sepet paneli.
 */
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const ui = useUiStore()
const cart = useCartStore()

const { data, error, pending, refresh } = await useRestaurantDetail(slug)
if (error.value) {
  const info = apiErrorInfo(error.value)
  if (info.status === 404) throw createError({ statusCode: 404, statusMessage: 'Restoran bulunamadı', fatal: true })
}

const restaurant = computed(() => data.value?.restaurant)
const breadcrumb = computed(() => [
  { label: 'Anasayfa', to: '/' },
  { label: restaurant.value?.city ?? 'İstanbul', to: `/sehir/istanbul` },
  { label: restaurant.value?.name ?? '' },
])

useSeoMeta({
  title: () => (restaurant.value ? `${restaurant.value.name} — ${restaurant.value.district}` : 'Restoran'),
  description: () => (restaurant.value ? `${restaurant.value.name} menüsü ve fiyatları. ${restaurant.value.about}` : ''),
  ogTitle: () => restaurant.value?.name ?? '',
  ogDescription: () => restaurant.value?.about ?? '',
  ogImage: () => restaurant.value?.image,
})

// Yorumlar ve "Hakkında" pencereleri
const reviewsOpen = ref(false)
const infoOpen = ref(false)
const { data: reviews, pending: reviewsPending, execute: loadReviews } = useRestaurantReviews(slug)
function openReviews() {
  reviewsOpen.value = true
  void loadReviews()
}

onMounted(() => {
  if (route.query.tip === 'gel-al') ui.orderMode = 'pickup'
})
</script>

<template>
  <div>
    <MoleculesErrorState v-if="error && !restaurant" class="container my-10" :message="apiErrorInfo(error).message" @retry="refresh" />
    <div v-else-if="pending && !restaurant" class="container py-10">
      <AtomsSkeleton height="140px" rounded="lg" />
      <AtomsSkeleton class="mt-6" height="400px" rounded="lg" />
    </div>
    <template v-else-if="restaurant && data">
      <OrganismsRestaurantHeader :restaurant="restaurant" :breadcrumb="breadcrumb" @show-reviews="openReviews" @show-info="infoOpen = true" />
      <div class="container grid gap-8 py-2 lg:grid-cols-[1fr_300px]">
        <OrganismsRestaurantMenu :restaurant="restaurant" :menu="data.menu" class="min-w-0" />
        <div class="hidden lg:block">
          <div class="sticky top-24 mt-6 h-[calc(100vh-120px)]">
            <OrganismsCartPanel :restaurant="restaurant" class="h-full" />
          </div>
        </div>
      </div>

      <!-- Mobil: alttaki sepet çubuğu -->
      <ClientOnly>
        <div v-if="cart.cart.restaurantId === restaurant.id" class="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white p-3 lg:hidden">
          <AtomsButton block size="lg" to="/sepet">
            Sepeti görüntüle · {{ cart.totals.itemCount }} ürün · {{ cart.totals.total.toLocaleString('tr-TR') }} TL
          </AtomsButton>
        </div>
      </ClientOnly>

      <MoleculesModal v-model:open="reviewsOpen" :title="`${restaurant.name} yorumları`" size="md">
        <div class="mb-4 flex items-center gap-3 rounded-lg bg-surface-muted p-4">
          <span class="text-4xl font-bold text-ink-strong">{{ restaurant.rating.toLocaleString('tr-TR') }}</span>
          <div>
            <div class="flex gap-0.5"><AtomsIcon v-for="n in 5" :key="n" name="star" :size="18" :filled="n <= Math.round(restaurant.rating)" class="text-brand" /></div>
            <p class="text-xs text-ink-muted">{{ restaurant.ratingCount }}+ değerlendirme</p>
          </div>
        </div>
        <div v-if="reviewsPending" class="flex justify-center py-8"><AtomsSpinner /></div>
        <MoleculesEmptyState v-else-if="!reviews?.data.length" title="Henüz yorum yok" icon="chat" />
        <MoleculesReviewItem v-for="r in reviews?.data ?? []" v-else :key="r.id" :user-name="r.userName" :rating="r.rating" :comment="r.comment" :created-at="r.createdAt" />
      </MoleculesModal>

      <MoleculesModal v-model:open="infoOpen" :title="restaurant.name" size="sm">
        <dl class="space-y-4 text-sm">
          <div><dt class="font-semibold">Hakkında</dt><dd class="mt-1 text-ink-muted">{{ restaurant.about }}</dd></div>
          <div><dt class="font-semibold">Adres</dt><dd class="mt-1 text-ink-muted">{{ restaurant.address }}</dd></div>
          <div><dt class="font-semibold">Çalışma saatleri</dt><dd class="mt-1 text-ink-muted">{{ restaurant.workingHours }}</dd></div>
          <div><dt class="font-semibold">Minimum sepet</dt><dd class="mt-1 text-ink-muted">{{ restaurant.minBasket }} TL</dd></div>
          <div v-if="restaurant.brandSlug">
            <dt class="font-semibold">Marka</dt>
            <dd class="mt-1"><NuxtLink :to="`/marka/${restaurant.brandSlug}`" class="font-semibold text-brand underline">Tüm şubeleri gör</NuxtLink></dd>
          </div>
        </dl>
      </MoleculesModal>
    </template>
  </div>
</template>
