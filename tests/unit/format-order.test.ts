import { describe, expect, it } from 'vitest'
import { formatDistance, formatPhone, formatPrice, priceLevelText } from '~/utils/format'
import { simulatedStatus } from '~/utils/order'

describe('biçimlendirme', () => {
  it('fiyatı Türkçe yerel biçimde yazar', () => {
    expect(formatPrice(1220)).toBe('1.220 TL')
    expect(formatPrice(36.25)).toBe('36,25 TL')
    expect(formatPrice(310, { decimals: true })).toBe('310,00 TL')
  })

  it('mesafe ve fiyat seviyesi', () => {
    expect(formatDistance(75)).toBe('75 m uzaklıkta')
    expect(formatDistance(2500)).toBe('2,5 km uzaklıkta')
    expect(priceLevelText(3)).toBe('₺₺₺')
  })

  it('telefon numarasını biçimlendirir', () => {
    expect(formatPhone('05551112233')).toBe('0 (555) 111 22 33')
    expect(formatPhone('+90 555 111 22 33')).toBe('0 (555) 111 22 33')
  })
})

describe('sipariş durumu simülasyonu', () => {
  const created = new Date('2026-12-21T12:00:00Z').getTime()
  const order = { status: 'received' as const, createdAt: new Date(created).toISOString(), mode: 'delivery' as const }

  it('geçen süreye göre durumu ilerletir', () => {
    expect(simulatedStatus(order, created + 60_000)).toBe('received')
    expect(simulatedStatus(order, created + 5 * 60_000)).toBe('preparing')
    expect(simulatedStatus(order, created + 15 * 60_000)).toBe('on_the_way')
    expect(simulatedStatus(order, created + 40 * 60_000)).toBe('delivered')
  })

  it('Gel Al siparişi "yolda" adımını atlar', () => {
    expect(simulatedStatus({ ...order, mode: 'pickup' }, created + 15 * 60_000)).toBe('delivered')
  })

  it('iptal edilen sipariş değişmez', () => {
    expect(simulatedStatus({ ...order, status: 'cancelled' }, created + 99 * 60_000)).toBe('cancelled')
  })
})
