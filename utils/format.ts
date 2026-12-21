/** Saf biçimlendirme yardımcıları (bileşenlerden bağımsız, test edilebilir) */

export function formatPrice(value: number, opts: { decimals?: boolean } = {}): string {
  const decimals = opts.decimals || !Number.isInteger(value)
  return `${value.toLocaleString('tr-TR', { minimumFractionDigits: decimals ? 2 : 0, maximumFractionDigits: 2 })} TL`
}

export function formatDeliveryTime(min: number, max: number): string {
  return `${min}-${max} min`
}

export function formatDistance(meters: number): string {
  return meters < 1000 ? `${meters} m uzaklıkta` : `${(meters / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} km uzaklıkta`
}

export function priceLevelText(level: number): string {
  return '₺'.repeat(level)
}

const shortMonths = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
const shortDays = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']

/** "21 Ara Pzt 01:29" — sitedeki sipariş tarihi biçimi */
export function formatOrderDate(iso: string): string {
  const d = new Date(iso)
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${d.getDate()} ${shortMonths[d.getMonth()]} ${shortDays[d.getDay()]} ${hh}:${mm}`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Sipariş kodu üretir: "q0sc-2651-3dom" */
export function createOrderCode(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  const part = (n: number) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `${part(4)}-${Math.floor(1000 + Math.random() * 9000)}-${part(4)}`
}

/** Telefonu "0 (5xx) xxx xx xx" biçimine getirir */
export function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').replace(/^90/, '').replace(/^0/, '')
  if (d.length !== 10) return raw
  return `0 (${d.slice(0, 3)}) ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`
}
