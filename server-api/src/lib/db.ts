import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Banner,
  Brand,
  Campaign,
  City,
  Coupon,
  Cuisine,
  MarketCategory,
  MenuSection,
  Product,
  Restaurant,
  SeedReview,
  ShopCategory,
} from '../../../types'

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'data')

function load<T>(name: string): T[] {
  const parsed: unknown = JSON.parse(readFileSync(join(dataDir, `${name}.json`), 'utf8'))
  if (!Array.isArray(parsed)) throw new Error(`${name}.json bir dizi olmalı`)
  return parsed as T[]
}

/**
 * Yerel JSON dosyalarından yüklenen salt okunur veri deposu.
 * Sunucu açılışında bir kez okunur; uçlar bu bellek içi diziler üzerinde çalışır.
 */
export const db = {
  cuisines: load<Cuisine>('cuisines'),
  brands: load<Brand>('brands'),
  restaurants: load<Restaurant>('restaurants'),
  sections: load<MenuSection>('menu-sections'),
  products: load<Product>('products'),
  campaigns: load<Campaign>('campaigns'),
  banners: load<Banner>('banners'),
  coupons: load<Coupon>('coupons'),
  reviews: load<SeedReview>('reviews'),
  cities: load<City>('cities'),
  shopCategories: load<ShopCategory>('shop-categories'),
  marketCategories: load<MarketCategory>('market-categories'),
}

export const MARKET_SLUG = 'y-market'
