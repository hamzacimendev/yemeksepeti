import { Router } from 'express'
import type { PriceLevel, Restaurant, RestaurantMenu, RestaurantSort } from '../../../types'
import { db, MARKET_SLUG } from '../lib/db'
import { notFound, ok, paginated } from '../lib/http'
import { normalize, qBool, qEnum, qList, qNumber, qPagination, qString } from '../lib/query'

export const restaurantsRouter = Router()

const SORTS: readonly RestaurantSort[] = ['recommended', 'delivery_time', 'distance', 'rating']

/** "Önerilen" sıralaması: öne çıkanlar, puan ve yorum sayısının ağırlıklı toplamı */
const score = (r: Restaurant) => (r.isFeatured ? 2 : 0) + r.rating + Math.log10(r.ratingCount + 1) * 0.5

export function sortRestaurants(list: Restaurant[], sort: RestaurantSort): Restaurant[] {
  const copy = [...list]
  switch (sort) {
    case 'delivery_time':
      return copy.sort((a, b) => a.deliveryTimeMin - b.deliveryTimeMin || b.rating - a.rating)
    case 'distance':
      return copy.sort((a, b) => a.distanceMeters - b.distanceMeters)
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount)
    default:
      return copy.sort((a, b) => score(b) - score(a))
  }
}

/**
 * GET /api/restaurants
 * Filtre: q, cuisine (liste), kind, shopCategory (liste), mode, freeDelivery, express, acceptsCoupon,
 *         priceLevel (liste), minRating, campaign, brand
 * Sıralama: sort=recommended|delivery_time|distance|rating
 * Sayfalama: page, limit
 */
restaurantsRouter.get('/', (req, res) => {
  const q = qString(req, 'q')
  const cuisines = qList(req, 'cuisine')
  const kind = qEnum(req, 'kind', ['restaurant', 'shop'] as const) ?? 'restaurant'
  const shopCategories = qList(req, 'shopCategory')
  const mode = qEnum(req, 'mode', ['delivery', 'pickup'] as const)
  const freeDelivery = qBool(req, 'freeDelivery')
  const express = qBool(req, 'express')
  const acceptsCoupon = qBool(req, 'acceptsCoupon')
  const priceLevels = qList(req, 'priceLevel').map((v) => Number(v) as PriceLevel)
  const minRating = qNumber(req, 'minRating', { min: 0, max: 5 })
  const campaign = qString(req, 'campaign')
  const brand = qString(req, 'brand')
  const sort = qEnum(req, 'sort', SORTS) ?? 'recommended'
  const { page, limit } = qPagination(req, 12)

  let list = db.restaurants.filter((r) => r.kind === kind && r.slug !== MARKET_SLUG)

  if (q) {
    const nq = normalize(q)
    list = list.filter((r) => normalize(`${r.name} ${r.cuisineLabel} ${r.district}`).includes(nq))
  }
  if (cuisines.length) list = list.filter((r) => r.cuisineSlugs.some((c) => cuisines.includes(c)))
  if (shopCategories.length) list = list.filter((r) => r.shopCategory !== undefined && shopCategories.includes(r.shopCategory))
  if (mode === 'pickup') list = list.filter((r) => r.supportsPickup)
  if (freeDelivery) list = list.filter((r) => r.deliveryFee === 0)
  if (express) list = list.filter((r) => r.isExpress)
  if (acceptsCoupon) list = list.filter((r) => r.acceptsCoupon)
  if (priceLevels.length) list = list.filter((r) => priceLevels.includes(r.priceLevel))
  if (minRating !== undefined) list = list.filter((r) => r.rating >= minRating)
  if (campaign) list = list.filter((r) => r.campaignSlugs.includes(campaign))
  if (brand) list = list.filter((r) => r.brandSlug === brand)

  paginated(res, sortRestaurants(list, sort), page, limit)
})

function findRestaurant(slug: string): Restaurant {
  const restaurant = db.restaurants.find((r) => r.slug === slug)
  if (!restaurant) throw notFound(`'${slug}' adlı restoran bulunamadı.`)
  return restaurant
}

/** GET /api/restaurants/:slug */
restaurantsRouter.get('/:slug', (req, res) => {
  ok(res, findRestaurant(req.params.slug))
})

/** GET /api/restaurants/:slug/menu — bölümlere ayrılmış menü */
restaurantsRouter.get('/:slug/menu', (req, res) => {
  const restaurant = findRestaurant(req.params.slug)
  const q = qString(req, 'q')
  const nq = q ? normalize(q) : undefined
  const menu: RestaurantMenu = {
    sections: db.sections
      .filter((s) => s.restaurantId === restaurant.id)
      .sort((a, b) => a.order - b.order)
      .map((s) => ({
        ...s,
        products: db.products.filter(
          (p) => p.sectionId === s.id && (!nq || normalize(`${p.name} ${p.description}`).includes(nq)),
        ),
      }))
      .filter((s) => s.products.length > 0),
  }
  ok(res, menu)
})

/** GET /api/restaurants/:slug/reviews — örnek (seed) yorumlar, sayfalı */
restaurantsRouter.get('/:slug/reviews', (req, res) => {
  const restaurant = findRestaurant(req.params.slug)
  const { page, limit } = qPagination(req, 10)
  const list = db.reviews
    .filter((r) => r.restaurantId === restaurant.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  paginated(res, list, page, limit)
})
