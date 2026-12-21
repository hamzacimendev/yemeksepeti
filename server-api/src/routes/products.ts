import { Router } from 'express'
import type { Product, ProductSort } from '../../../types'
import { db } from '../lib/db'
import { badRequest, notFound, ok, paginated } from '../lib/http'
import { normalize, qBool, qEnum, qNumber, qPagination, qString } from '../lib/query'

export const productsRouter = Router()

const SORTS: readonly ProductSort[] = ['recommended', 'price_asc', 'price_desc', 'rating', 'name']

function sortProducts(list: Product[], sort: ProductSort): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'price_asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price_desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating)
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
    default:
      return copy.sort((a, b) => Number(b.isPopular) - Number(a.isPopular) || b.ratingCount - a.ratingCount)
  }
}

/**
 * GET /api/products
 * Filtre: q, restaurant (slug), cuisine (slug), minPrice, maxPrice, discounted
 * Sıralama: sort=recommended|price_asc|price_desc|rating|name
 * Sayfalama: page, limit
 */
productsRouter.get('/', (req, res) => {
  const q = qString(req, 'q')
  const restaurant = qString(req, 'restaurant')
  const cuisine = qString(req, 'cuisine')
  const minPrice = qNumber(req, 'minPrice', { min: 0 })
  const maxPrice = qNumber(req, 'maxPrice', { min: 0 })
  const discounted = qBool(req, 'discounted')
  const sort = qEnum(req, 'sort', SORTS) ?? 'recommended'
  const { page, limit } = qPagination(req, 20)

  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    throw badRequest("'minPrice', 'maxPrice' değerinden büyük olamaz.")
  }

  let list = db.products
  if (q) {
    const nq = normalize(q)
    list = list.filter((p) => normalize(`${p.name} ${p.description} ${p.tags.join(' ')}`).includes(nq))
  }
  if (restaurant) list = list.filter((p) => p.restaurantSlug === restaurant)
  if (cuisine) list = list.filter((p) => p.cuisineSlug === cuisine)
  if (minPrice !== undefined) list = list.filter((p) => p.price >= minPrice)
  if (maxPrice !== undefined) list = list.filter((p) => p.price <= maxPrice)
  if (discounted) list = list.filter((p) => p.oldPrice !== undefined)

  paginated(res, sortProducts(list, sort), page, limit)
})

function findProduct(id: string): Product {
  const product = db.products.find((p) => p.id === id || p.slug === id)
  if (!product) throw notFound(`'${id}' ürünü bulunamadı.`)
  return product
}

/** GET /api/products/:id — id veya slug kabul eder; restoran bilgisini de döner */
productsRouter.get('/:id', (req, res) => {
  const product = findProduct(req.params.id)
  const restaurant = db.restaurants.find((r) => r.id === product.restaurantId)
  ok(res, { product, restaurant })
})

/** GET /api/products/:id/similar — aynı mutfaktan, aynı restoran öncelikli benzer ürünler */
productsRouter.get('/:id/similar', (req, res) => {
  const product = findProduct(req.params.id)
  const limit = qNumber(req, 'limit', { min: 1, max: 20, integer: true }) ?? 8
  const similar = db.products
    .filter((p) => p.id !== product.id && (p.cuisineSlug === product.cuisineSlug || p.restaurantId === product.restaurantId))
    .sort(
      (a, b) =>
        Number(b.restaurantId === product.restaurantId) - Number(a.restaurantId === product.restaurantId) ||
        Math.abs(a.price - product.price) - Math.abs(b.price - product.price),
    )
    .slice(0, limit)
  ok(res, similar)
})

/** GET /api/products/:id/reviews — ürüne ait örnek yorumlar */
productsRouter.get('/:id/reviews', (req, res) => {
  const product = findProduct(req.params.id)
  const list = db.reviews.filter((r) => r.productId === product.id || r.restaurantId === product.restaurantId)
  ok(res, list.slice(0, 10))
})
