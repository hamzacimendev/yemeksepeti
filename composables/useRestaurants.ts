import type { PaginatedResponse, Restaurant, RestaurantMenu, RestaurantQuery, SeedReview } from '~/types'

/** Restoran listesi (filtre / sıralama / sayfalama) — SSR uyumlu */
export function useRestaurantList(query: MaybeRefOrGetter<RestaurantQuery>, key = 'restaurants') {
  return useAsyncData<PaginatedResponse<Restaurant>>(
    () => `${key}:${JSON.stringify(toValue(query))}`,
    () => apiFetch<PaginatedResponse<Restaurant>>('/restaurants', { ...toValue(query) }),
    { watch: [() => JSON.stringify(toValue(query))] },
  )
}

/** Restoran detayı + menüsü (paralel çekilir) */
export function useRestaurantDetail(slug: MaybeRefOrGetter<string>) {
  return useAsyncData(
    () => `restaurant:${toValue(slug)}`,
    async () => {
      const s = toValue(slug)
      const [restaurant, menu] = await Promise.all([
        apiFetch<{ data: Restaurant }>(`/restaurants/${s}`),
        apiFetch<{ data: RestaurantMenu }>(`/restaurants/${s}/menu`),
      ])
      return { restaurant: restaurant.data, menu: menu.data }
    },
    { watch: [() => toValue(slug)] },
  )
}

/** Restoran yorumları — istemcide, tembel yüklenir */
export function useRestaurantReviews(slug: MaybeRefOrGetter<string>) {
  return useAsyncData(
    () => `restaurant-reviews:${toValue(slug)}`,
    () => apiFetch<PaginatedResponse<SeedReview>>(`/restaurants/${toValue(slug)}/reviews`, { limit: 20 }),
    { lazy: true, server: false },
  )
}
