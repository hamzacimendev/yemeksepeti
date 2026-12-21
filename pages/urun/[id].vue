<script setup lang="ts">
/** Ürün detay (SSR, dinamik rota) — galeri, seçenekler (varyant), yorumlar, benzer ürünler */
const route = useRoute()
const id = computed(() => String(route.params.id))
const ui = useUiStore()

const { data, error, refresh } = await useProductDetail(id)
if (error.value && apiErrorInfo(error.value).status === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
}
const product = computed(() => data.value?.product)
const restaurant = computed(() => data.value?.restaurant)
const { data: similar, pending: similarPending } = useSimilarProducts(id)
const { data: reviews, pending: reviewsPending } = useProductReviews(id)

const activeImage = ref(0)
watch(id, () => (activeImage.value = 0))

useSeoMeta({
  title: () => (product.value ? `${product.value.name} — ${restaurant.value?.name ?? ''}` : 'Ürün'),
  description: () => product.value?.description ?? '',
  ogTitle: () => product.value?.name ?? '',
  ogDescription: () => product.value?.description ?? '',
  ogImage: () => product.value?.image,
  ogType: 'website',
})

const { select } = useCart()
</script>

<template>
  <div class="container py-6">
    <MoleculesErrorState v-if="error && !product" :message="apiErrorInfo(error).message" @retry="refresh" />
    <template v-else-if="product && restaurant">
      <MoleculesBreadcrumb
        :items="[
          { label: 'Anasayfa', to: '/' },
          { label: restaurant.name, to: `/restoran/${restaurant.slug}` },
          { label: product.name },
        ]"
      />
      <div class="mt-6 grid gap-8 lg:grid-cols-2">
        <!-- Galeri -->
        <div>
          <AtomsImage :src="product.gallery[activeImage]" :alt="product.name" aspect="4 / 3" rounded="lg" eager />
          <div class="mt-3 flex gap-2">
            <button
              v-for="(img, i) in product.gallery"
              :key="img"
              type="button"
              class="h-20 w-20 overflow-hidden rounded-lg border-2"
              :class="i === activeImage ? 'border-ink-strong' : 'border-transparent'"
              :aria-label="`Görsel ${i + 1}`"
              @click="activeImage = i"
            >
              <AtomsImage :src="img" :alt="`${product.name} görsel ${i + 1}`" class="h-full w-full" />
            </button>
          </div>
        </div>
        <!-- Bilgi + seçenekler -->
        <div>
          <NuxtLink :to="`/restoran/${restaurant.slug}`" class="flex items-center gap-2 text-sm font-semibold text-ink hover:underline">
            <AtomsImage :src="restaurant.logo" :alt="restaurant.name" class="h-8 w-8" rounded="full" /> {{ restaurant.name }}
          </NuxtLink>
          <h1 class="mt-3 text-2xl font-bold text-ink-strong md:text-[28px]">{{ product.name }}</h1>
          <div class="mt-2 flex items-center gap-3">
            <AtomsRating :value="product.rating" :count="product.ratingCount" size="md" />
            <AtomsBadge v-if="product.isPopular" variant="deal">Popüler</AtomsBadge>
          </div>
          <AtomsPrice class="mt-3" :value="product.price" :old-value="product.oldPrice" size="lg" />
          <p class="mt-3 text-sm text-ink">{{ product.description }}</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <AtomsBadge v-for="t in product.tags" :key="t">{{ t }}</AtomsBadge>
          </div>
          <div class="mt-4 rounded-lg border border-line px-5">
            <ClientOnly>
              <OrganismsProductConfigurator :product="product" :restaurant="restaurant" @added="ui.openDrawer('miniCart')" />
              <template #fallback><AtomsSkeleton height="240px" class="my-4" /></template>
            </ClientOnly>
          </div>
        </div>
      </div>

      <!-- Yorumlar -->
      <section class="mt-12">
        <MoleculesSectionHeader title="Değerlendirmeler" variant="section" />
        <div v-if="reviewsPending" class="flex justify-center py-6"><AtomsSpinner /></div>
        <MoleculesEmptyState v-else-if="!reviews?.length" title="Bu ürün için henüz yorum yok" icon="chat" />
        <div v-else class="grid gap-x-8 md:grid-cols-2">
          <MoleculesReviewItem v-for="r in reviews" :key="r.id" :user-name="r.userName" :rating="r.rating" :comment="r.comment" :created-at="r.createdAt" />
        </div>
      </section>

      <!-- Benzer ürünler -->
      <section class="mt-12">
        <MoleculesSectionHeader title="Benzer ürünler" variant="section" />
        <div v-if="similarPending" class="grid gap-4 md:grid-cols-2">
          <AtomsSkeleton v-for="n in 4" :key="n" height="120px" rounded="lg" />
        </div>
        <div v-else class="grid gap-4 md:grid-cols-2">
          <MoleculesMenuItemCard
            v-for="p in similar ?? []"
            :key="p.id"
            :product="p"
            @select="p.restaurantId === restaurant.id ? select(p, restaurant) : navigateTo(`/urun/${p.slug}`)"
          />
        </div>
      </section>
    </template>
  </div>
</template>
