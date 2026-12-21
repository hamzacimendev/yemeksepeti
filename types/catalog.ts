import type { PriceLevel } from './api'

/** Mutfak = belgedeki "kategori" karşılığı (Burger, Pizza, Döner...) */
export interface Cuisine {
  id: string
  slug: string
  name: string
  image: string
  description: string
  restaurantCount?: number
}

/** Zincir marka = belgedeki "marka" karşılığı (birden fazla şubesi olan restoran markası) */
export interface Brand {
  id: string
  slug: string
  name: string
  logo: string
  color: string
  description: string
  cuisineSlug: string
  foundedYear: number
}

/** Restoran ya da mağaza (Marketler sekmesi) = belgedeki "mağaza" karşılığı */
export interface Restaurant {
  id: string
  slug: string
  name: string
  kind: 'restaurant' | 'shop'
  /** Marketler sekmesindeki mağaza türü (Çiçek, Pet Shop...) */
  shopCategory?: string
  brandSlug?: string
  cuisineSlugs: string[]
  /** Liste kartında görünen mutfak etiketi */
  cuisineLabel: string
  city: string
  district: string
  image: string
  logo: string
  rating: number
  ratingCount: number
  priceLevel: PriceLevel
  deliveryTimeMin: number
  deliveryTimeMax: number
  /** Restorana uzaklık (metre) — "Mesafe" sıralaması ve Gel Al kartı için */
  distanceMeters: number
  minBasket: number
  deliveryFee: number
  /** İlk siparişte ücretsiz teslimat göstergesi */
  firstOrderFreeDelivery: boolean
  isExpress: boolean
  isFeatured: boolean
  isNew: boolean
  acceptsCoupon: boolean
  supportsPickup: boolean
  /** Kart üzerindeki pembe kampanya etiketleri ("Tüm ürünlerde %20") */
  badges: string[]
  campaignSlugs: string[]
  about: string
  address: string
  workingHours: string
  /** Restoran sayfasındaki "Mevcut fırsatlar" kartları */
  deals: RestaurantDeal[]
  createdAt: string
}

export interface RestaurantDeal {
  id: string
  title: string
  description: string
  code?: string
  variant: 'dark' | 'light'
}

/** Menüdeki ürün seçenek grubu (Lavaş Seçimi, İçecek Seçimi...) */
export interface ProductOptionGroup {
  id: string
  title: string
  /** "Zorunlu" ya da "İsteğe bağlı" */
  required: boolean
  type: 'single' | 'multiple'
  /** multiple tipinde en fazla seçilebilecek sayı */
  max?: number
  description?: string
  options: ProductOption[]
}

export interface ProductOption {
  id: string
  name: string
  /** Ek ücret (0 = Ücretsiz) */
  price: number
  image?: string
}

/** Menüdeki ürün = belgedeki "ürün" karşılığı */
export interface Product {
  id: string
  slug: string
  restaurantId: string
  restaurantSlug: string
  sectionId: string
  name: string
  description: string
  price: number
  /** İndirimli ürünlerde üstü çizili eski fiyat */
  oldPrice?: number
  image: string
  /** Ürün detay sayfasındaki galeri */
  gallery: string[]
  cuisineSlug: string
  rating: number
  ratingCount: number
  isPopular: boolean
  tags: string[]
  optionGroups: ProductOptionGroup[]
}

/** Restoran menüsündeki bölüm (sekme) */
export interface MenuSection {
  id: string
  restaurantId: string
  title: string
  description?: string
  order: number
}

/** Restoran sayfası için menü yanıtı */
export interface RestaurantMenu {
  sections: Array<MenuSection & { products: Product[] }>
}

/** Kampanya = belgedeki "kampanya / indirim" karşılığı */
export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  image: string
  /** Banner arka plan rengi */
  color: string
  discountText: string
  code?: string
  minBasket?: number
  validUntil: string
  terms: string[]
  mode: 'delivery' | 'pickup' | 'all'
}

/** Ana sayfa bannerları (Üye ol, mobil uygulama...) */
export interface Banner {
  id: string
  placement: 'home-hero' | 'home-app' | 'market-hero' | 'market-promo'
  title: string
  subtitle?: string
  ctaText?: string
  ctaLink?: string
  image: string
  color: string
}

/** Şehir (footer'daki şehir listesi) */
export interface City {
  slug: string
  name: string
  popular: boolean
}

/** Marketler sekmesindeki mağaza türü */
export interface ShopCategory {
  slug: string
  name: string
}

/** Y-Market kategori sekmesi */
export interface MarketCategory {
  id: string
  slug: string
  name: string
  image: string
  color: string
}

/** Y-Market sayfası yanıtı */
export interface MarketHome {
  store: Restaurant
  categories: MarketCategory[]
  banners: Banner[]
  rows: Array<{ id: string; title: string; products: Product[] }>
}

/** Kupon (ödeme adımında "Kullanabileceğiniz Kuponlar") */
export interface Coupon {
  id: string
  code: string
  title: string
  amount: number
  minBasket: number
  validUntil: string
  restaurantSlugs?: string[]
}

/** API tarafında tutulan örnek (seed) yorum */
export interface SeedReview {
  id: string
  restaurantId: string
  productId?: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

/** Arama öneri öğesi */
export interface SearchSuggestion {
  type: 'restaurant' | 'product' | 'cuisine'
  id: string
  label: string
  sublabel?: string
  slug: string
  image?: string
}

/** GET /api/search yanıtı */
export interface SearchResult {
  query: string
  restaurants: Restaurant[]
  products: Product[]
  cuisines: Cuisine[]
}

/** Arama kutusu açıldığında gösterilen hızlı kategoriler ve popüler aramalar */
export interface SearchDiscovery {
  quickLinks: Array<{ label: string; image: string; to: string }>
  popularSearches: string[]
}
