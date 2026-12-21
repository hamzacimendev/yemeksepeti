import type {
  Address,
  AddressInput,
  AuthUser,
  Cart,
  FavoriteRestaurant,
  Order,
  Review,
  ReviewInput,
  UserProfile,
} from '~/types'

/**
 * Kullanıcıya özel veriler için servis sözleşmesi.
 * İki uygulaması vardır:
 *  - FirebaseBackend: Firebase Authentication + Cloud Firestore (asıl hedef)
 *  - LocalBackend:    Firebase yapılandırılmamışsa tarayıcı içi (localStorage) demo modu
 * Store'lar yalnızca bu arayüzü bilir; hangi uygulamanın çalıştığından habersizdir.
 */
export interface RegisterInput {
  email: string
  password: string
  firstName: string
  lastName: string
  phone: string
  marketingConsent: boolean
}

export interface Backend {
  readonly kind: 'firebase' | 'local'

  // Kimlik doğrulama
  onAuthChange(callback: (user: AuthUser | null) => void): () => void
  login(email: string, password: string): Promise<AuthUser>
  register(input: RegisterInput): Promise<AuthUser>
  logout(): Promise<void>
  resetPassword(email: string): Promise<void>

  // users/{uid}
  getProfile(uid: string): Promise<UserProfile | null>
  saveProfile(profile: UserProfile): Promise<void>

  // users/{uid}/addresses
  listAddresses(uid: string): Promise<Address[]>
  addAddress(uid: string, input: AddressInput): Promise<Address>
  updateAddress(uid: string, id: string, input: AddressInput): Promise<Address>
  removeAddress(uid: string, id: string): Promise<void>

  // users/{uid}/favorites
  listFavorites(uid: string): Promise<FavoriteRestaurant[]>
  addFavorite(uid: string, fav: FavoriteRestaurant): Promise<void>
  removeFavorite(uid: string, restaurantId: string): Promise<void>

  // carts/{uid}
  getCart(uid: string): Promise<Cart | null>
  saveCart(uid: string, cart: Cart): Promise<void>

  // orders
  listOrders(uid: string): Promise<Order[]>
  getOrder(uid: string, id: string): Promise<Order | null>
  createOrder(order: Omit<Order, 'id'>): Promise<Order>
  markOrderReviewed(uid: string, id: string): Promise<void>

  // reviews
  listMyReviews(uid: string): Promise<Review[]>
  createReview(user: AuthUser, input: ReviewInput): Promise<Review>
  deleteReview(uid: string, id: string): Promise<void>
}

/** Firebase / yerel hata kodlarını Türkçe mesaja çevirir */
export function authErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String((error as { code: unknown }).code) : ''
  const messages: Record<string, string> = {
    'auth/invalid-credential': 'E-posta adresi veya şifre hatalı.',
    'auth/wrong-password': 'E-posta adresi veya şifre hatalı.',
    'auth/user-not-found': 'Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.',
    'auth/email-already-in-use': 'Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı deneyin.',
    'auth/weak-password': 'Şifre en az 6 karakter olmalıdır.',
    'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
    'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.',
    'auth/network-request-failed': 'Bağlantı hatası. İnternet bağlantınızı kontrol edin.',
  }
  if (messages[code]) return messages[code]
  if (error instanceof Error && error.message) return error.message
  return 'Beklenmeyen bir hata oluştu.'
}
