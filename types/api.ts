/**
 * Express API ile ön yüz arasındaki sözleşme.
 * Aynı tipler hem server-api/ hem de Nuxt tarafında kullanılır (uçtan uca tip güvenliği).
 */

/** Tüm başarılı yanıtların zarfı */
export interface ApiResponse<T> {
  success: true
  data: T
}

/** Sayfalama bilgisi */
export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

/** Sayfalı liste yanıtı */
export interface PaginatedResponse<T> {
  success: true
  data: T[]
  meta: PaginationMeta
}

/** API'nin döndürdüğü hata kodları */
export type ApiErrorCode = 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL_ERROR'

/** Tutarlı hata gövdesi */
export interface ApiErrorBody {
  success: false
  error: {
    status: 400 | 404 | 500
    code: ApiErrorCode
    message: string
    details?: string[]
  }
}

/** Restoran listesi sıralama seçenekleri (sitedeki "Sıralama" radyo grubu) */
export type RestaurantSort = 'recommended' | 'delivery_time' | 'distance' | 'rating'

/** Ürün listesi sıralama seçenekleri */
export type ProductSort = 'recommended' | 'price_asc' | 'price_desc' | 'rating' | 'name'

/** Restoran fiyat seviyesi (₺, ₺₺, ₺₺₺) */
export type PriceLevel = 1 | 2 | 3

/** Teslimat biçimi — Restoran (eve teslim) veya Gel Al */
export type OrderMode = 'delivery' | 'pickup'

/** GET /api/restaurants sorgu parametreleri */
export interface RestaurantQuery {
  q?: string
  cuisine?: string | string[]
  kind?: 'restaurant' | 'shop'
  shopCategory?: string | string[]
  sort?: RestaurantSort
  mode?: OrderMode
  freeDelivery?: boolean
  express?: boolean
  acceptsCoupon?: boolean
  priceLevel?: PriceLevel | PriceLevel[]
  minRating?: number
  campaign?: string
  brand?: string
  page?: number
  limit?: number
}

/** GET /api/products sorgu parametreleri */
export interface ProductQuery {
  q?: string
  restaurant?: string
  cuisine?: string
  minPrice?: number
  maxPrice?: number
  discounted?: boolean
  sort?: ProductSort
  page?: number
  limit?: number
}
