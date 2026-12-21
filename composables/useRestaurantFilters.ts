import type { LocationQueryRaw } from 'vue-router'
import type { PriceLevel, RestaurantQuery, RestaurantSort } from '~/types'

export interface RestaurantFilterState {
  sort: RestaurantSort
  cuisines: string[]
  express: boolean
  freeDelivery: boolean
  acceptsCoupon: boolean
  priceLevels: PriceLevel[]
  shopCategories: string[]
  page: number
}

const SORTS: RestaurantSort[] = ['recommended', 'delivery_time', 'distance', 'rating']

const asList = (v: unknown): string[] =>
  (Array.isArray(v) ? v.join(',') : typeof v === 'string' ? v : '').split(',').filter(Boolean)

/**
 * Filtre panelinin durumunu URL sorgu parametreleriyle senkron tutar.
 * Böylece filtreli sayfa paylaşılabilir, geri tuşu çalışır ve SSR doğru içerikle render edilir.
 * URL biçimi: ?siralama=rating&mutfak=burger,pizza&express=1&sayfa=2
 */
export function useRestaurantFilters(base: MaybeRefOrGetter<Partial<RestaurantQuery>> = {}) {
  const route = useRoute()
  const router = useRouter()

  const state = computed<RestaurantFilterState>(() => {
    const q = route.query
    const sort = String(q.siralama ?? '') as RestaurantSort
    return {
      sort: SORTS.includes(sort) ? sort : 'recommended',
      cuisines: asList(q.mutfak),
      express: q.express === '1',
      freeDelivery: q.ucretsiz === '1',
      acceptsCoupon: q.kupon === '1',
      priceLevels: asList(q.fiyat).map(Number).filter((n): n is PriceLevel => n === 1 || n === 2 || n === 3),
      shopCategories: asList(q.tur),
      page: Math.max(1, Number(q.sayfa) || 1),
    }
  })

  /** API'ye gönderilecek sorgu */
  const apiQuery = computed<RestaurantQuery>(() => ({
    ...toValue(base),
    sort: state.value.sort,
    cuisine: state.value.cuisines.length ? state.value.cuisines : toValue(base).cuisine,
    express: state.value.express || undefined,
    freeDelivery: state.value.freeDelivery || undefined,
    acceptsCoupon: state.value.acceptsCoupon || undefined,
    priceLevel: state.value.priceLevels.length ? state.value.priceLevels : undefined,
    shopCategory: state.value.shopCategories.length ? state.value.shopCategories : undefined,
    page: state.value.page,
    limit: 12,
  }))

  const activeCount = computed(
    () =>
      state.value.cuisines.length +
      state.value.priceLevels.length +
      state.value.shopCategories.length +
      Number(state.value.express) +
      Number(state.value.freeDelivery) +
      Number(state.value.acceptsCoupon) +
      Number(state.value.sort !== 'recommended'),
  )

  function update(patch: Partial<RestaurantFilterState>) {
    const next = { ...state.value, page: 1, ...patch }
    const managed = ['siralama', 'mutfak', 'express', 'ucretsiz', 'kupon', 'fiyat', 'tur', 'sayfa']
    // Bu composable'ın yönetmediği parametreler (ör. ?q, ?tip) korunur
    const query: LocationQueryRaw = Object.fromEntries(Object.entries(route.query).filter(([k]) => !managed.includes(k)))
    const set = (key: string, value: string | undefined) => {
      if (value) query[key] = value
    }
    set('siralama', next.sort !== 'recommended' ? next.sort : undefined)
    set('mutfak', next.cuisines.join(',') || undefined)
    set('express', next.express ? '1' : undefined)
    set('ucretsiz', next.freeDelivery ? '1' : undefined)
    set('kupon', next.acceptsCoupon ? '1' : undefined)
    set('fiyat', next.priceLevels.join(',') || undefined)
    set('tur', next.shopCategories.join(',') || undefined)
    set('sayfa', next.page > 1 ? String(next.page) : undefined)
    return router.replace({ query })
  }

  function reset() {
    return router.replace({ query: {} })
  }

  return { state, apiQuery, activeCount, update, reset }
}
