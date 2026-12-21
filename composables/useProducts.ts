import type { ApiResponse, PaginatedResponse, Product, ProductQuery, Restaurant, SeedReview } from '~/types'

/** Ürün detayı + restoranı */
export function useProductDetail(id: MaybeRefOrGetter<string>) {
  return useAsyncData(
    () => `product:${toValue(id)}`,
    async () => (await apiFetch<ApiResponse<{ product: Product; restaurant: Restaurant | undefined }>>(`/products/${toValue(id)}`)).data,
    { watch: [() => toValue(id)] },
  )
}

/** Benzer ürünler */
export function useSimilarProducts(id: MaybeRefOrGetter<string>, limit = 8) {
  return useAsyncData(
    () => `similar:${toValue(id)}`,
    async () => (await apiFetch<ApiResponse<Product[]>>(`/products/${toValue(id)}/similar`, { limit })).data,
    { lazy: true, watch: [() => toValue(id)] },
  )
}

/** Ürün yorumları */
export function useProductReviews(id: MaybeRefOrGetter<string>) {
  return useAsyncData(
    () => `product-reviews:${toValue(id)}`,
    async () => (await apiFetch<ApiResponse<SeedReview[]>>(`/products/${toValue(id)}/reviews`)).data,
    { lazy: true, server: false, watch: [() => toValue(id)] },
  )
}

/** Ürün listesi (filtre / sıralama / sayfalama) */
export function useProductList(query: MaybeRefOrGetter<ProductQuery>, key = 'products') {
  return useAsyncData(
    () => `${key}:${JSON.stringify(toValue(query))}`,
    () => apiFetch<PaginatedResponse<Product>>('/products', { ...toValue(query) }),
    { watch: [() => JSON.stringify(toValue(query))] },
  )
}
