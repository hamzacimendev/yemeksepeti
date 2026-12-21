<script setup lang="ts">
import type { ApiResponse, Restaurant } from '~/types'

/** Favorilerim (CSR) — favori restoranlar */
useSeoMeta({ title: 'Favorilerim', robots: 'noindex' })

const favorites = useFavoritesStore()
const toast = useToast()

async function remove(slug: string, name: string) {
  try {
    const restaurant = (await apiFetch<ApiResponse<Restaurant>>(`/restaurants/${slug}`)).data
    await favorites.toggle(restaurant)
    toast.info(`${name} favorilerden çıkarıldı.`)
  } catch (e) {
    toast.error(apiErrorInfo(e).message)
  }
}
</script>

<template>
  <section>
    <h1 class="mb-6 text-[32px] font-normal text-ink-strong">Favorilerim</h1>
    <div v-if="favorites.loading" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><MoleculesRestaurantCardSkeleton v-for="n in 3" :key="n" /></div>
    <MoleculesEmptyState
      v-else-if="!favorites.items.length"
      class="rounded-lg bg-white"
      title="Favori mağazanız yok"
      description="Tüm favorilerinizi burada görebilirsiniz."
      icon="heart"
      action-text="Keşfet"
      action-to="/"
    />
    <div v-else class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <article v-for="f in favorites.items" :key="f.restaurantId" class="relative overflow-hidden rounded-lg bg-white shadow-card">
        <NuxtLink :to="`/restoran/${f.slug}`">
          <AtomsImage :src="f.image" :alt="f.name" aspect="16 / 9" rounded="none" />
          <div class="flex items-center justify-between p-3">
            <div>
              <p class="font-semibold text-ink-strong">{{ f.name }}</p>
              <p class="text-xs text-ink-muted">{{ f.cuisineLabel }}</p>
            </div>
            <AtomsRating :value="f.rating" />
          </div>
        </NuxtLink>
        <button type="button" class="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-card" aria-label="Favorilerden çıkar" @click="remove(f.slug, f.name)">
          <AtomsIcon name="heart" :size="18" filled class="text-brand" />
        </button>
      </article>
    </div>
  </section>
</template>
