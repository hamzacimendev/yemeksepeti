import { defineStore } from 'pinia'
import type { ApiResponse, Brand, Campaign, City, Cuisine, ShopCategory } from '~/types'

/**
 * Katalog önbelleği: sık kullanılan ve nadiren değişen liste verileri (mutfaklar, markalar,
 * kampanyalar, şehirler). SSR'da bir kez çekilir, Pinia durumu istemciye aktarılır.
 */
export const useCatalogStore = defineStore('catalog', () => {
  const cuisines = ref<Cuisine[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const cities = ref<City[]>([])
  const shopCategories = ref<ShopCategory[]>([])
  const loaded = ref(false)
  const error = ref<string | null>(null)

  const cuisineBySlug = computed(() => new Map(cuisines.value.map((c) => [c.slug, c])))
  const popularCities = computed(() => cities.value.filter((c) => c.popular))

  async function load(force = false) {
    if (loaded.value && !force) return
    try {
      const [c, b, cmp, ct, sc] = await Promise.all([
        apiFetch<ApiResponse<Cuisine[]>>('/cuisines'),
        apiFetch<ApiResponse<Brand[]>>('/brands'),
        apiFetch<ApiResponse<Campaign[]>>('/campaigns'),
        apiFetch<ApiResponse<City[]>>('/cities'),
        apiFetch<ApiResponse<ShopCategory[]>>('/shop-categories'),
      ])
      cuisines.value = c.data
      brands.value = b.data
      campaigns.value = cmp.data
      cities.value = ct.data
      shopCategories.value = sc.data
      loaded.value = true
      error.value = null
    } catch (e) {
      error.value = apiErrorInfo(e).message
    }
  }

  return { cuisines, brands, campaigns, cities, shopCategories, loaded, error, cuisineBySlug, popularCities, load }
})
