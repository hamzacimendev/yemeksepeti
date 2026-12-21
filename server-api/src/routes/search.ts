import { Router } from 'express'
import type { SearchDiscovery, SearchResult, SearchSuggestion } from '../../../types'
import { db, MARKET_SLUG } from '../lib/db'
import { badRequest, ok } from '../lib/http'
import { normalize, qNumber, qString } from '../lib/query'
import { sortRestaurants } from './restaurants'

export const searchRouter = Router()

/** GET /api/search?q=... — restoran, ürün ve mutfaklarda arama */
searchRouter.get('/', (req, res) => {
  const q = qString(req, 'q')
  if (!q || q.length < 2) throw badRequest("'q' en az 2 karakter olmalıdır.")
  const nq = normalize(q)

  const cuisines = db.cuisines.filter((c) => normalize(c.name).includes(nq))
  const cuisineSlugs = new Set(cuisines.map((c) => c.slug))
  const restaurants = sortRestaurants(
    db.restaurants.filter(
      (r) =>
        r.slug !== MARKET_SLUG &&
        (normalize(`${r.name} ${r.cuisineLabel}`).includes(nq) || r.cuisineSlugs.some((c) => cuisineSlugs.has(c))),
    ),
    'recommended',
  )
  const products = db.products.filter((p) => normalize(`${p.name} ${p.description}`).includes(nq)).slice(0, 40)

  const body: SearchResult = { query: q, restaurants, products, cuisines }
  ok(res, body)
})

/** GET /api/search/suggestions?q=... — arama kutusu için otomatik tamamlama */
searchRouter.get('/suggestions', (req, res) => {
  const q = qString(req, 'q')
  const limit = qNumber(req, 'limit', { min: 1, max: 20, integer: true }) ?? 8
  if (!q) {
    ok(res, [] as SearchSuggestion[])
    return
  }
  const nq = normalize(q)
  const startsFirst = (label: string) => (normalize(label).startsWith(nq) ? 0 : 1)

  const suggestions: SearchSuggestion[] = [
    ...db.cuisines
      .filter((c) => normalize(c.name).includes(nq))
      .map<SearchSuggestion>((c) => ({ type: 'cuisine', id: c.id, label: c.name, sublabel: 'Mutfak', slug: c.slug, image: c.image })),
    ...db.restaurants
      .filter((r) => r.slug !== MARKET_SLUG && normalize(r.name).includes(nq))
      .map<SearchSuggestion>((r) => ({ type: 'restaurant', id: r.id, label: r.name, sublabel: r.cuisineLabel, slug: r.slug, image: r.logo })),
    ...db.products
      .filter((p) => normalize(p.name).includes(nq))
      .slice(0, 20)
      .map<SearchSuggestion>((p) => {
        const restaurant = db.restaurants.find((r) => r.id === p.restaurantId)
        return { type: 'product', id: p.id, label: p.name, sublabel: restaurant?.name, slug: p.slug, image: p.image }
      }),
  ]
    .sort((a, b) => startsFirst(a.label) - startsFirst(b.label))
    .slice(0, limit)

  ok(res, suggestions)
})

/** GET /api/search/discovery — arama kutusu boşken gösterilen hızlı bağlantılar */
searchRouter.get('/discovery', (_req, res) => {
  const body: SearchDiscovery = {
    quickLinks: [
      { label: 'Teklifler', image: '/img/campaigns/25-yil-firsati.svg', to: '/kampanyalar' },
      { label: 'Market', image: '/img/market/meyve-sebze.svg', to: '/market' },
      ...db.cuisines.slice(0, 6).map((c) => ({ label: c.name, image: c.image, to: `/mutfak/${c.slug}` })),
    ],
    popularSearches: ['pizza', 'burger', 'döner', 'lahmacun', 'tantuni', 'kahve', 'baklava'],
  }
  ok(res, body)
})
