import type { OrderMode } from './api'
import type { ProductOption } from './catalog'

/** Firestore: users/{uid} */
export interface UserProfile {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
  birthDate?: string
  marketingConsent: boolean
  createdAt: string
}

/** Oturumdaki kullanıcının özet bilgisi (auth store) */
export interface AuthUser {
  uid: string
  email: string
  displayName: string
  emailVerified: boolean
}

export type AddressLabel = 'Ev' | 'İş' | 'Diğer'

/** Firestore: users/{uid}/addresses/{id} */
export interface Address {
  id: string
  label: AddressLabel
  title: string
  city: string
  district: string
  neighborhood: string
  street: string
  buildingNo: string
  floor?: string
  apartmentNo?: string
  directions?: string
  phone: string
  isDefault: boolean
  createdAt: string
}

export type AddressInput = Omit<Address, 'id' | 'createdAt'>

/** Sepetteki bir üründe yapılan seçim */
export interface SelectedOption {
  groupId: string
  groupTitle: string
  option: ProductOption
}

/** Firestore: carts/{uid} içindeki satır */
export interface CartItem {
  /** Ürün + seçenek kombinasyonundan üretilen benzersiz anahtar */
  key: string
  productId: string
  restaurantId: string
  name: string
  image: string
  unitPrice: number
  quantity: number
  selectedOptions: SelectedOption[]
  note?: string
}

/** Sepet — Yemeksepeti'nde sepet tek restorana bağlıdır */
export interface Cart {
  restaurantId: string | null
  restaurantSlug: string | null
  restaurantName: string | null
  restaurantLogo: string | null
  deliveryTime: string | null
  minBasket: number
  deliveryFee: number
  items: CartItem[]
  couponCode: string | null
  cutleryWanted: boolean
  updatedAt: string
}

/** Sepet tutarları */
export interface CartTotals {
  subtotal: number
  deliveryFee: number
  discount: number
  total: number
  itemCount: number
  remainingToMinBasket: number
}

export type OrderStatus = 'received' | 'preparing' | 'on_the_way' | 'delivered' | 'cancelled'

export type PaymentMethodType = 'online_card' | 'card_on_delivery' | 'cash_on_delivery' | 'meal_card'

export type DeliveryOption = 'standard' | 'scheduled'

/** Ödeme adımında seçilen yöntem (kart bilgisi asla saklanmaz, yalnızca son 4 hane) */
export interface PaymentInfo {
  method: PaymentMethodType
  cardBrand?: 'visa' | 'mastercard' | 'troy'
  cardLast4?: string
  cardHolder?: string
}

/** Firestore: orders/{id} */
export interface Order {
  id: string
  /** Kullanıcıya gösterilen sipariş numarası (#q0sc-2651-3dom) */
  code: string
  userId: string
  restaurantId: string
  restaurantSlug: string
  restaurantName: string
  restaurantLogo: string
  items: CartItem[]
  address: Address | null
  mode: OrderMode
  deliveryOption: DeliveryOption
  scheduledAt?: string
  contactless: boolean
  courierNote?: string
  payment: PaymentInfo
  subtotal: number
  deliveryFee: number
  discount: number
  total: number
  couponCode?: string
  status: OrderStatus
  createdAt: string
  deliveredAt?: string
  reviewed: boolean
}

/** Firestore: reviews/{id} — kullanıcının yaptığı değerlendirme */
export interface Review {
  id: string
  userId: string
  userName: string
  orderId: string
  restaurantId: string
  restaurantSlug: string
  restaurantName: string
  rating: number
  /** Lezzet, servis ve teslimat alt puanları */
  taste: number
  service: number
  delivery: number
  comment: string
  createdAt: string
}

export type ReviewInput = Omit<Review, 'id' | 'createdAt' | 'userId' | 'userName'>

/** Firestore: favorites/{uid} içindeki restoran kaydı */
export interface FavoriteRestaurant {
  restaurantId: string
  slug: string
  name: string
  image: string
  cuisineLabel: string
  rating: number
  addedAt: string
}
