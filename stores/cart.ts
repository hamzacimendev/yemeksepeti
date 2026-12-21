import { defineStore } from 'pinia'
import type { Cart, CartItem, CartTotals, Coupon, Product, Restaurant, SelectedOption } from '~/types'

const STORAGE_KEY = 'ys-klon-cart'

const emptyCart = (): Cart => ({
  restaurantId: null,
  restaurantSlug: null,
  restaurantName: null,
  restaurantLogo: null,
  deliveryTime: null,
  minBasket: 0,
  deliveryFee: 0,
  items: [],
  couponCode: null,
  cutleryWanted: false,
  updatedAt: new Date(0).toISOString(),
})

/** Ürün + seçenek kombinasyonu aynıysa aynı satır sayılır */
export function cartItemKey(productId: string, options: SelectedOption[], note?: string): string {
  const optionIds = options.map((o) => o.option.id).sort().join('|')
  return `${productId}::${optionIds}::${note?.trim() ?? ''}`
}

/** Sepet tutarlarını hesaplayan saf fonksiyon (birim testleri var) */
export function calculateTotals(cart: Cart, coupon: Coupon | null): CartTotals {
  const subtotal = Math.round(cart.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0) * 100) / 100
  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0)
  const discount = coupon && subtotal >= coupon.minBasket ? Math.min(coupon.amount, subtotal) : 0
  const deliveryFee = itemCount === 0 ? 0 : cart.deliveryFee
  return {
    subtotal,
    deliveryFee,
    discount,
    total: Math.max(0, Math.round((subtotal - discount + deliveryFee) * 100) / 100),
    itemCount,
    remainingToMinBasket: Math.max(0, cart.minBasket - subtotal),
  }
}

/**
 * Sepet — Yemeksepeti'nde olduğu gibi tek bir restorana bağlıdır.
 * Misafirken localStorage'da, giriş yapınca Firestore'daki carts/{uid} belgesinde saklanır.
 */
export const useCartStore = defineStore('cart', () => {
  const cart = ref<Cart>(emptyCart())
  const coupon = ref<Coupon | null>(null)
  const syncing = ref(false)

  const items = computed(() => cart.value.items)
  const isEmpty = computed(() => cart.value.items.length === 0)
  const totals = computed(() => calculateTotals(cart.value, coupon.value))
  const meetsMinBasket = computed(() => totals.value.remainingToMinBasket === 0)

  function quantityOf(productId: string) {
    return cart.value.items.filter((i) => i.productId === productId).reduce((s, i) => s + i.quantity, 0)
  }

  function belongsToOtherRestaurant(restaurantId: string) {
    return !isEmpty.value && cart.value.restaurantId !== restaurantId
  }

  function touch() {
    cart.value.updatedAt = new Date().toISOString()
    void persist()
  }

  function addItem(product: Product, restaurant: Restaurant, options: SelectedOption[] = [], quantity = 1, note?: string) {
    if (belongsToOtherRestaurant(restaurant.id)) clear(false)
    if (isEmpty.value) {
      cart.value.restaurantId = restaurant.id
      cart.value.restaurantSlug = restaurant.slug
      cart.value.restaurantName = restaurant.name
      cart.value.restaurantLogo = restaurant.logo
      cart.value.deliveryTime = `${restaurant.deliveryTimeMin}-${restaurant.deliveryTimeMax}`
      cart.value.minBasket = restaurant.minBasket
      cart.value.deliveryFee = restaurant.deliveryFee
    }
    const key = cartItemKey(product.id, options, note)
    const existing = cart.value.items.find((i) => i.key === key)
    if (existing) {
      existing.quantity = Math.min(20, existing.quantity + quantity)
    } else {
      const unitPrice = product.price + options.reduce((s, o) => s + o.option.price, 0)
      const item: CartItem = {
        key,
        productId: product.id,
        restaurantId: restaurant.id,
        name: product.name,
        image: product.image,
        unitPrice: Math.round(unitPrice * 100) / 100,
        quantity,
        selectedOptions: options,
        note: note?.trim() || undefined,
      }
      cart.value.items.push(item)
    }
    touch()
  }

  /** "Siparişi Tekrarla": önceki siparişin satırlarını aynı seçeneklerle sepete geri yükler */
  function restoreItems(restaurant: Restaurant, lines: CartItem[]) {
    clear(false)
    cart.value.restaurantId = restaurant.id
    cart.value.restaurantSlug = restaurant.slug
    cart.value.restaurantName = restaurant.name
    cart.value.restaurantLogo = restaurant.logo
    cart.value.deliveryTime = `${restaurant.deliveryTimeMin}-${restaurant.deliveryTimeMax}`
    cart.value.minBasket = restaurant.minBasket
    cart.value.deliveryFee = restaurant.deliveryFee
    cart.value.items = lines.map((l) => ({ ...l }))
    touch()
  }

  function updateQuantity(key: string, quantity: number) {
    const item = cart.value.items.find((i) => i.key === key)
    if (!item) return
    if (quantity <= 0) {
      removeItem(key)
      return
    }
    item.quantity = Math.min(20, quantity)
    touch()
  }

  function removeItem(key: string) {
    cart.value.items = cart.value.items.filter((i) => i.key !== key)
    if (isEmpty.value) clear()
    else touch()
  }

  function clear(save = true) {
    cart.value = emptyCart()
    coupon.value = null
    if (save) touch()
  }

  function applyCoupon(c: Coupon): string | null {
    if (totals.value.subtotal < c.minBasket) return `Bu kupon için minimum sepet tutarı ${c.minBasket} TL.`
    if (c.restaurantSlugs?.length && !c.restaurantSlugs.includes(cart.value.restaurantSlug ?? '')) {
      return 'Bu kupon bu restoranda geçerli değil.'
    }
    coupon.value = c
    cart.value.couponCode = c.code
    touch()
    return null
  }

  function removeCoupon() {
    coupon.value = null
    cart.value.couponCode = null
    touch()
  }

  function setCutlery(value: boolean) {
    cart.value.cutleryWanted = value
    touch()
  }

  // --- kalıcılık
  async function persist() {
    if (import.meta.server) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart: cart.value, coupon: coupon.value }))
    } catch {
      /* yoksay */
    }
    const auth = useAuthStore()
    if (auth.user) {
      try {
        await useBackend().saveCart(auth.user.uid, cart.value)
      } catch (e) {
        console.warn('[cart] Sepet buluta kaydedilemedi', e)
      }
    }
  }

  function restoreLocal() {
    if (import.meta.server) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as { cart?: Cart; coupon?: Coupon | null }
      if (parsed.cart) cart.value = { ...emptyCart(), ...parsed.cart }
      coupon.value = parsed.coupon ?? null
    } catch {
      /* bozuk veri — yoksay */
    }
  }

  /** Giriş yapıldığında: yerel sepet doluysa buluta yaz, boşsa buluttakini yükle */
  async function syncWithUser(uid: string | null) {
    if (!uid) return
    syncing.value = true
    try {
      if (isEmpty.value) {
        const remote = await useBackend().getCart(uid)
        if (remote) cart.value = { ...emptyCart(), ...remote }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart: cart.value, coupon: coupon.value }))
        } catch {
          /* yoksay */
        }
      } else {
        await useBackend().saveCart(uid, cart.value)
      }
    } finally {
      syncing.value = false
    }
  }

  return {
    cart,
    coupon,
    syncing,
    items,
    isEmpty,
    totals,
    meetsMinBasket,
    quantityOf,
    belongsToOtherRestaurant,
    addItem,
    restoreItems,
    updateQuantity,
    removeItem,
    clear,
    applyCoupon,
    removeCoupon,
    setCutlery,
    restoreLocal,
    syncWithUser,
  }
})
