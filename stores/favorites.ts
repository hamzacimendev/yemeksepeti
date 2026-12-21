import { defineStore } from 'pinia'
import type { FavoriteRestaurant, Restaurant } from '~/types'

/** Favori restoranlar — Firestore users/{uid}/favorites */
export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<FavoriteRestaurant[]>([])
  const loading = ref(false)
  const loadedFor = ref<string | null>(null)

  const ids = computed(() => new Set(items.value.map((f) => f.restaurantId)))
  const count = computed(() => items.value.length)

  function isFavorite(restaurantId: string) {
    return ids.value.has(restaurantId)
  }

  async function load(uid: string | null) {
    if (!uid) {
      items.value = []
      loadedFor.value = null
      return
    }
    if (loadedFor.value === uid) return
    loading.value = true
    try {
      items.value = await useBackend().listFavorites(uid)
      loadedFor.value = uid
    } finally {
      loading.value = false
    }
  }

  /** İyimser güncelleme: arayüz hemen değişir, hata olursa geri alınır */
  async function toggle(restaurant: Restaurant): Promise<'added' | 'removed'> {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Favorilere eklemek için giriş yapmalısınız.')
    const uid = auth.user.uid
    if (isFavorite(restaurant.id)) {
      const backup = items.value
      items.value = items.value.filter((f) => f.restaurantId !== restaurant.id)
      try {
        await useBackend().removeFavorite(uid, restaurant.id)
      } catch (e) {
        items.value = backup
        throw e
      }
      return 'removed'
    }
    const fav: FavoriteRestaurant = {
      restaurantId: restaurant.id,
      slug: restaurant.slug,
      name: restaurant.name,
      image: restaurant.image,
      cuisineLabel: restaurant.cuisineLabel,
      rating: restaurant.rating,
      addedAt: new Date().toISOString(),
    }
    items.value = [fav, ...items.value]
    try {
      await useBackend().addFavorite(uid, fav)
    } catch (e) {
      items.value = items.value.filter((f) => f.restaurantId !== restaurant.id)
      throw e
    }
    return 'added'
  }

  return { items, loading, ids, count, isFavorite, load, toggle }
})
