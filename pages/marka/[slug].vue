<script setup lang="ts">
import type { ApiResponse, Brand, Product, Restaurant } from '~/types'

/** Marka sayfası (SSR, dinamik rota) — zincir markanın şubeleri ve popüler ürünleri */
const route = useRoute()
const slug = computed(() => String(route.params.slug))

const { data, error, pending, refresh } = await useAsyncData(`brand:${slug.value}`, async () =>
  (await apiFetch<ApiResponse<{ brand: Brand; restaurants: Restaurant[]; products: Product[] }>>(`/brands/${slug.value}`)).data,
)
if (error.value && apiErrorInfo(error.value).status === 404) throw createError({ statusCode: 404, statusMessage: 'Marka bulunamadı', fatal: true })

const brand = computed(() => data.value?.brand)
const result = computed(() =>
  data.value
    ? { success: true as const, data: data.value.restaurants, meta: { page: 1, limit: 50, total: data.value.restaurants.length, totalPages: 1, hasNext: false, hasPrev: false } }
    : null,
)

useSeoMeta({
  title: () => (brand.value ? `${brand.value.name} Şubeleri ve Menüsü` : 'Marka'),
  description: () => brand.value?.description ?? '',
  ogTitle: () => brand.value?.name ?? '',
  ogDescription: () => brand.value?.description ?? '',
  ogImage: () => brand.value?.logo,
})
</script>

<template>
  <div>
    <div class="container py-6">
      <MoleculesErrorState v-if="error && !brand" :message="apiErrorInfo(error).message" @retry="refresh" />
      <template v-else-if="brand">
        <MoleculesBreadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Markalar' }, { label: brand.name }]" />
        <section class="mt-4 flex flex-col gap-5 rounded-xl p-6 text-white md:flex-row md:items-center" :style="{ backgroundColor: brand.color }">
          <AtomsImage :src="brand.logo" :alt="`${brand.name} logosu`" class="h-24 w-24 shrink-0 ring-4 ring-white/30" rounded="lg" eager />
          <div>
            <h1 class="text-3xl font-bold">{{ brand.name }}</h1>
            <p class="mt-1 text-white/90">{{ brand.description }}</p>
            <p class="mt-2 text-sm text-white/80">{{ brand.foundedYear }}'den beri · {{ data?.restaurants.length }} şube</p>
          </div>
        </section>
        <OrganismsRestaurantGrid class="mt-10" title="Şubeler" :result="result" :pending="pending" :error="error" @retry="refresh" @reset="navigateTo('/')" />
        <section v-if="data?.products.length" class="mt-12">
          <MoleculesSectionHeader title="Popüler ürünler" variant="section" />
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <NuxtLink v-for="p in data.products" :key="p.id" :to="`/urun/${p.slug}`" class="rounded-lg border border-line p-3 transition hover:shadow-card">
              <AtomsImage :src="p.image" :alt="p.name" aspect="1 / 1" />
              <p class="mt-2 line-clamp-1 text-sm font-semibold">{{ p.name }}</p>
              <AtomsPrice :value="p.price" :old-value="p.oldPrice" />
            </NuxtLink>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>
