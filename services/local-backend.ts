import type { Address, AddressInput, AuthUser, Cart, FavoriteRestaurant, Order, Review, ReviewInput, UserProfile } from '~/types'
import type { Backend, RegisterInput } from './backend'

/**
 * Demo modu: Firebase yapılandırması (.env) yoksa devreye girer.
 * Firebase ile AYNI arayüzü uygular; veriler tarayıcının localStorage alanında tutulur.
 * Şifreler düz metin saklanmaz; basit bir özet (hash) tutulur. Yalnızca yerel deneme içindir.
 */
interface LocalUser {
  uid: string
  email: string
  passwordHash: string
  displayName: string
}

interface LocalDb {
  users: LocalUser[]
  profiles: Record<string, UserProfile>
  addresses: Record<string, Address[]>
  favorites: Record<string, FavoriteRestaurant[]>
  carts: Record<string, Cart>
  orders: Order[]
  reviews: Review[]
  session: string | null
}

const KEY = 'ys-klon-demo-db'

class LocalAuthError extends Error {
  constructor(public code: string) {
    super(code)
  }
}

const emptyDb = (): LocalDb => ({ users: [], profiles: {}, addresses: {}, favorites: {}, carts: {}, orders: [], reviews: [], session: null })
const id = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
const delay = <T>(value: T, ms = 250) => new Promise<T>((resolve) => setTimeout(() => resolve(value), ms))

async function hash(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`ys-klon:${text}`))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Demo modu test kullanıcısı (README'de belgelenmiştir) */
export const DEMO_USER = { email: 'test@ys-klon.dev', password: 'Test1234' }

export class LocalBackend implements Backend {
  readonly kind = 'local' as const
  private listeners = new Set<(u: AuthUser | null) => void>()
  private seeding: Promise<void>

  constructor() {
    this.seeding = this.seedDemoData()
  }

  /** İlk açılışta bir test kullanıcısı, adres ve örnek sipariş oluşturur */
  private async seedDemoData() {
    const db = this.read()
    if (db.users.some((u) => u.email === DEMO_USER.email)) return
    const uid = 'local-demo-user'
    const now = Date.now()
    const address: Address = {
      id: 'demo-addr-1',
      label: 'Ev',
      title: 'Ev',
      city: 'İstanbul',
      district: 'Beşiktaş',
      neighborhood: 'Sinanpaşa Mah.',
      street: 'Örnek Sokak',
      buildingNo: '12',
      floor: '3',
      apartmentNo: '7',
      phone: '05551112233',
      isDefault: true,
      createdAt: new Date(now - 86400000 * 30).toISOString(),
    }
    const order: Order = {
      id: 'demo-order-1',
      code: 'demo-2651-ys01',
      userId: uid,
      restaurantId: 'r-14',
      restaurantSlug: 'mersin-tantuncusu-ali',
      restaurantName: 'Mersin Tantuncusu Ali',
      restaurantLogo: '/img/logos/mersin-tantuncusu-ali.svg',
      items: [
        { key: 'p-135::::', productId: 'p-135', restaurantId: 'r-14', name: 'Ekmek Arası Tavuk Tantuni', image: '/img/products/p-135.svg', unitPrice: 194, quantity: 2, selectedOptions: [] },
        { key: 'p-138::::', productId: 'p-138', restaurantId: 'r-14', name: 'Ayran (30 cl)', image: '/img/products/p-138.svg', unitPrice: 35, quantity: 1, selectedOptions: [] },
      ],
      address,
      mode: 'delivery',
      deliveryOption: 'standard',
      contactless: false,
      payment: { method: 'online_card', cardBrand: 'mastercard', cardLast4: '0270', cardHolder: 'TEST KULLANICI' },
      subtotal: 423,
      deliveryFee: 0,
      discount: 0,
      total: 423,
      status: 'delivered',
      createdAt: new Date(now - 86400000 * 3).toISOString(),
      deliveredAt: new Date(now - 86400000 * 3 + 1800000).toISOString(),
      reviewed: false,
    }
    const user: LocalUser = { uid, email: DEMO_USER.email, passwordHash: await hash(DEMO_USER.password), displayName: 'Test Kullanıcı' }
    this.mutate((d) => {
      d.users.push(user)
      d.profiles[uid] = { uid, email: DEMO_USER.email, firstName: 'Test', lastName: 'Kullanıcı', phone: '05551112233', marketingConsent: false, createdAt: address.createdAt }
      d.addresses[uid] = [address]
      d.orders.push(order)
    })
  }

  private read(): LocalDb {
    try {
      const raw = localStorage.getItem(KEY)
      return raw ? { ...emptyDb(), ...(JSON.parse(raw) as Partial<LocalDb>) } : emptyDb()
    } catch {
      return emptyDb()
    }
  }

  private write(db: LocalDb) {
    try {
      localStorage.setItem(KEY, JSON.stringify(db))
    } catch {
      /* depolama dolu veya engelli — demo modunda yoksayılır */
    }
  }

  private mutate<T>(fn: (db: LocalDb) => T): T {
    const db = this.read()
    const result = fn(db)
    this.write(db)
    return result
  }

  private toAuthUser(u: LocalUser): AuthUser {
    return { uid: u.uid, email: u.email, displayName: u.displayName, emailVerified: true }
  }

  private emit() {
    const db = this.read()
    const user = db.users.find((u) => u.uid === db.session)
    const authUser = user ? this.toAuthUser(user) : null
    this.listeners.forEach((cb) => cb(authUser))
  }

  onAuthChange(callback: (user: AuthUser | null) => void) {
    this.listeners.add(callback)
    setTimeout(() => this.emit(), 0)
    return () => {
      this.listeners.delete(callback)
    }
  }

  async login(email: string, password: string) {
    await this.seeding
    const db = this.read()
    const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!user || user.passwordHash !== (await hash(password))) throw new LocalAuthError('auth/invalid-credential')
    this.mutate((d) => {
      d.session = user.uid
    })
    this.emit()
    return delay(this.toAuthUser(user))
  }

  async register(input: RegisterInput) {
    const db = this.read()
    if (db.users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) throw new LocalAuthError('auth/email-already-in-use')
    if (input.password.length < 6) throw new LocalAuthError('auth/weak-password')
    const user: LocalUser = {
      uid: `local-${id()}`,
      email: input.email,
      passwordHash: await hash(input.password),
      displayName: `${input.firstName} ${input.lastName}`,
    }
    this.mutate((d) => {
      d.users.push(user)
      d.session = user.uid
      d.profiles[user.uid] = {
        uid: user.uid,
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        phone: input.phone,
        marketingConsent: input.marketingConsent,
        createdAt: new Date().toISOString(),
      }
    })
    this.emit()
    return delay(this.toAuthUser(user))
  }

  async logout() {
    this.mutate((d) => {
      d.session = null
    })
    this.emit()
    await delay(undefined, 100)
  }

  async resetPassword(email: string) {
    if (!/^\S+@\S+\.\S+$/.test(email)) throw new LocalAuthError('auth/invalid-email')
    await delay(undefined, 400)
  }

  async getProfile(uid: string) {
    return delay(this.read().profiles[uid] ?? null, 50)
  }

  async saveProfile(profile: UserProfile) {
    this.mutate((d) => {
      d.profiles[profile.uid] = profile
      const user = d.users.find((u) => u.uid === profile.uid)
      if (user) user.displayName = `${profile.firstName} ${profile.lastName}`
    })
    this.emit()
    await delay(undefined, 150)
  }

  async listAddresses(uid: string) {
    return delay([...(this.read().addresses[uid] ?? [])], 100)
  }

  async addAddress(uid: string, input: AddressInput) {
    const address: Address = { ...input, id: id(), createdAt: new Date().toISOString() }
    this.mutate((d) => {
      d.addresses[uid] = [address, ...(d.addresses[uid] ?? [])]
    })
    return delay(address)
  }

  async updateAddress(uid: string, addressId: string, input: AddressInput) {
    const updated = this.mutate((d) => {
      const list = d.addresses[uid] ?? []
      const index = list.findIndex((a) => a.id === addressId)
      const existing = list[index]
      if (!existing) throw new Error('Adres bulunamadı')
      const next = { ...existing, ...input }
      list[index] = next
      return next
    })
    return delay(updated)
  }

  async removeAddress(uid: string, addressId: string) {
    this.mutate((d) => {
      d.addresses[uid] = (d.addresses[uid] ?? []).filter((a) => a.id !== addressId)
    })
    await delay(undefined, 100)
  }

  async listFavorites(uid: string) {
    return delay([...(this.read().favorites[uid] ?? [])], 80)
  }

  async addFavorite(uid: string, fav: FavoriteRestaurant) {
    this.mutate((d) => {
      d.favorites[uid] = [fav, ...(d.favorites[uid] ?? []).filter((f) => f.restaurantId !== fav.restaurantId)]
    })
  }

  async removeFavorite(uid: string, restaurantId: string) {
    this.mutate((d) => {
      d.favorites[uid] = (d.favorites[uid] ?? []).filter((f) => f.restaurantId !== restaurantId)
    })
  }

  async getCart(uid: string) {
    return this.read().carts[uid] ?? null
  }

  async saveCart(uid: string, cart: Cart) {
    this.mutate((d) => {
      d.carts[uid] = cart
    })
  }

  async listOrders(uid: string) {
    return delay(this.read().orders.filter((o) => o.userId === uid).sort((a, b) => b.createdAt.localeCompare(a.createdAt)), 150)
  }

  async getOrder(uid: string, orderId: string) {
    return delay(this.read().orders.find((o) => o.id === orderId && o.userId === uid) ?? null, 100)
  }

  async createOrder(order: Omit<Order, 'id'>) {
    const created: Order = { ...order, id: id() }
    this.mutate((d) => {
      d.orders.push(created)
    })
    return delay(created, 600)
  }

  async markOrderReviewed(_uid: string, orderId: string) {
    this.mutate((d) => {
      const order = d.orders.find((o) => o.id === orderId)
      if (order) order.reviewed = true
    })
  }

  async listMyReviews(uid: string) {
    return delay(this.read().reviews.filter((r) => r.userId === uid).sort((a, b) => b.createdAt.localeCompare(a.createdAt)), 100)
  }

  async createReview(user: AuthUser, input: ReviewInput) {
    const review: Review = {
      ...input,
      id: id(),
      userId: user.uid,
      userName: user.displayName || 'Kullanıcı',
      createdAt: new Date().toISOString(),
    }
    this.mutate((d) => {
      d.reviews.push(review)
    })
    return delay(review)
  }

  async deleteReview(_uid: string, reviewId: string) {
    this.mutate((d) => {
      d.reviews = d.reviews.filter((r) => r.id !== reviewId)
    })
  }
}
