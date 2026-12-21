import { describe, expect, it } from 'vitest'
import { calculateTotals, cartItemKey } from '~/stores/cart'
import type { Cart, CartItem, Coupon, SelectedOption } from '~/types'

const option = (id: string, price: number): SelectedOption => ({ groupId: 'g', groupTitle: 'Grup', option: { id, name: id, price } })

const item = (unitPrice: number, quantity: number): CartItem => ({
  key: `k-${unitPrice}-${quantity}`,
  productId: 'p',
  restaurantId: 'r',
  name: 'Ürün',
  image: '',
  unitPrice,
  quantity,
  selectedOptions: [],
})

const cart = (items: CartItem[], extra: Partial<Cart> = {}): Cart => ({
  restaurantId: 'r',
  restaurantSlug: 'r',
  restaurantName: 'R',
  restaurantLogo: null,
  deliveryTime: '20-30',
  minBasket: 300,
  deliveryFee: 24.99,
  items,
  couponCode: null,
  cutleryWanted: false,
  updatedAt: '',
  ...extra,
})

const coupon: Coupon = { id: 'c', code: 'LEZZET', title: '', amount: 200, minBasket: 600, validUntil: '2027-01-01' }

describe('sepet hesapları', () => {
  it('ara toplam, adet ve teslimat ücretini hesaplar', () => {
    const t = calculateTotals(cart([item(100, 2), item(50.5, 1)]), null)
    expect(t.subtotal).toBe(250.5)
    expect(t.itemCount).toBe(3)
    expect(t.deliveryFee).toBe(24.99)
    expect(t.total).toBe(275.49)
    expect(t.remainingToMinBasket).toBe(49.5)
  })

  it('boş sepette teslimat ücreti alınmaz', () => {
    const t = calculateTotals(cart([]), null)
    expect(t.total).toBe(0)
    expect(t.deliveryFee).toBe(0)
  })

  it('kupon minimum tutar karşılanınca uygulanır', () => {
    expect(calculateTotals(cart([item(300, 2)], { deliveryFee: 0 }), coupon).discount).toBe(200)
    expect(calculateTotals(cart([item(300, 2)], { deliveryFee: 0 }), coupon).total).toBe(400)
    expect(calculateTotals(cart([item(300, 1)]), coupon).discount).toBe(0)
  })

  it('aynı ürün + aynı seçenekler aynı satır anahtarını üretir (sıra önemsiz)', () => {
    const a = cartItemKey('p1', [option('o1', 0), option('o2', 10)])
    const b = cartItemKey('p1', [option('o2', 10), option('o1', 0)])
    const c = cartItemKey('p1', [option('o1', 0)])
    const d = cartItemKey('p1', [option('o1', 0)], 'soğansız')
    expect(a).toBe(b)
    expect(a).not.toBe(c)
    expect(c).not.toBe(d)
  })
})
