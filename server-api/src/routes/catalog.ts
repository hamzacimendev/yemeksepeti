import { Router } from 'express'
import type { MarketHome } from '../../../types'
import { db, MARKET_SLUG } from '../lib/db'
import { notFound, ok } from '../lib/http'
import { qEnum } from '../lib/query'
import { sortRestaurants } from './restaurants'

/** Mutfak, marka, kampanya, banner, şehir, kupon ve market uçları */
export const catalogRouter = Router()

/** GET /api/cuisines */
catalogRouter.get('/cuisines', (_req, res) => {
  ok(res, db.cuisines)
})

/** GET /api/cuisines/:slug — mutfak + o mutfaktaki restoran sayısı */
catalogRouter.get('/cuisines/:slug', (req, res) => {
  const cuisine = db.cuisines.find((c) => c.slug === req.params.slug)
  if (!cuisine) throw notFound(`'${req.params.slug}' mutfağı bulunamadı.`)
  ok(res, cuisine)
})

/** GET /api/brands */
catalogRouter.get('/brands', (_req, res) => {
  ok(res, db.brands)
})

/** GET /api/brands/:slug — marka + şubeleri + popüler ürünleri */
catalogRouter.get('/brands/:slug', (req, res) => {
  const brand = db.brands.find((b) => b.slug === req.params.slug)
  if (!brand) throw notFound(`'${req.params.slug}' markası bulunamadı.`)
  const restaurants = sortRestaurants(
    db.restaurants.filter((r) => r.brandSlug === brand.slug),
    'rating',
  )
  const ids = new Set(restaurants.map((r) => r.id))
  const products = db.products.filter((p) => ids.has(p.restaurantId) && p.isPopular).slice(0, 8)
  ok(res, { brand, restaurants, products })
})

/** GET /api/campaigns?mode=delivery|pickup */
catalogRouter.get('/campaigns', (req, res) => {
  const mode = qEnum(req, 'mode', ['delivery', 'pickup'] as const)
  ok(res, mode ? db.campaigns.filter((c) => c.mode === 'all' || c.mode === mode) : db.campaigns)
})

/** GET /api/campaigns/:slug — kampanya + katılımcı restoranlar */
catalogRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = db.campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) throw notFound(`'${req.params.slug}' kampanyası bulunamadı.`)
  const restaurants = sortRestaurants(
    db.restaurants.filter((r) => r.campaignSlugs.includes(campaign.slug)),
    'recommended',
  )
  ok(res, { campaign, restaurants })
})

/** GET /api/banners?placement=home-hero|home-app|market-hero|market-promo */
catalogRouter.get('/banners', (req, res) => {
  const placement = qEnum(req, 'placement', ['home-hero', 'home-app', 'market-hero', 'market-promo'] as const)
  ok(res, placement ? db.banners.filter((b) => b.placement === placement) : db.banners)
})

/** GET /api/cities */
catalogRouter.get('/cities', (_req, res) => {
  ok(res, db.cities)
})

/** GET /api/shop-categories — Marketler sekmesindeki mağaza türleri */
catalogRouter.get('/shop-categories', (_req, res) => {
  ok(res, db.shopCategories)
})

/** GET /api/coupons */
catalogRouter.get('/coupons', (_req, res) => {
  ok(res, db.coupons)
})

/** GET /api/market — Y-Market ana sayfası (kategoriler, bannerlar, ürün satırları) */
catalogRouter.get('/market', (_req, res) => {
  const store = db.restaurants.find((r) => r.slug === MARKET_SLUG)
  if (!store) throw notFound('Market bulunamadı.')
  const marketProducts = db.products.filter((p) => p.restaurantId === store.id)
  const discounted = marketProducts.filter((p) => p.oldPrice !== undefined)
  const rows: MarketHome['rows'] = [
    { id: 'firsatlar', title: 'Senin için seçtik!', products: discounted },
    ...db.marketCategories
      .map((c, i) => ({
        id: c.slug,
        title: c.name,
        products: marketProducts.filter((p) => p.sectionId === `s-m-${i + 1}`),
      }))
      .filter((row) => row.products.length > 0),
  ]
  const body: MarketHome = {
    store,
    categories: db.marketCategories,
    banners: db.banners.filter((b) => b.placement.startsWith('market')),
    rows,
  }
  ok(res, body)
})
