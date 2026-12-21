/**
 * Örnek veri üreticisi.
 *
 * Çalıştırma:  npm run seed
 *
 * - server-api/data/*.json dosyalarını üretir (katalog verisi)
 * - public/img/** altına yer tutucu SVG görselleri üretir (telif içermeyen, yerel görseller)
 *
 * Rastgelelik sabit bir tohumla (seed) yapılır; betik her çalıştığında aynı veriyi üretir.
 */
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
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
  ProductOptionGroup,
  Restaurant,
  RestaurantDeal,
  SeedReview,
  ShopCategory,
} from '../../types'
import {
  brands as brandSeeds,
  cities as cityNames,
  cuisines as cuisineSeeds,
  marketCategories as marketCategorySeeds,
  marketProducts as marketProductSeeds,
  menus,
  optionTemplates,
  popularCities,
  restaurants as restaurantSeeds,
  reviewComments,
  reviewerNames,
  shopCategories as shopCategorySeeds,
  shopMenus,
  type MenuSectionSeed,
  type OptionTemplateKey,
} from './seed-content'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const dataDir = join(root, 'server-api', 'data')
const imgDir = join(root, 'public', 'img')

// ---------------------------------------------------------------- yardımcılar

/** mulberry32 — küçük, deterministik PRNG */
function createRng(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = createRng(20261221)
const between = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min
const pick = <T>(list: readonly T[]): T => list[Math.floor(rand() * list.length)] as T
const round1 = (n: number) => Math.round(n * 10) / 10

export function slugify(text: string): string {
  const map: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', Ö: 'o', Ş: 's', Ü: 'u' }
  return text
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function writeJson(name: string, value: unknown) {
  writeFileSync(join(dataDir, `${name}.json`), `${JSON.stringify(value, null, 2)}\n`, 'utf8')
}

function writeSvg(path: string, svg: string) {
  const full = join(imgDir, path)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, svg, 'utf8')
}

const EMOJI_FONT = "'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"
const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&apos;')

/** Hex rengi açar / koyulaştırır */
function shade(hex: string, percent: number): string {
  const n = Number.parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const t = percent < 0 ? 0 : 255
  const p = Math.abs(percent)
  const mix = (c: number) => Math.round((t - c) * p + c)
  return `#${((1 << 24) + (mix(r) << 16) + (mix(g) << 8) + mix(b)).toString(16).slice(1)}`
}

// ---------------------------------------------------------------- SVG şablonları

function coverSvg(id: string, emoji: string, color: string, extras: string[]): string {
  const dots = Array.from({ length: 14 }, () => `<circle cx="${between(0, 600)}" cy="${between(0, 340)}" r="${between(2, 6)}" fill="#fff" opacity="${(rand() * 0.35 + 0.1).toFixed(2)}"/>`).join('')
  const side = extras
    .slice(0, 2)
    .map((e, i) => `<text x="${i === 0 ? 110 : 490}" y="${i === 0 ? 110 : 250}" font-size="64" text-anchor="middle" dominant-baseline="central" font-family="${EMOJI_FONT}">${e}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice">
<defs><radialGradient id="g${id}" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="${shade(color, 0.35)}"/><stop offset="1" stop-color="${shade(color, -0.25)}"/></radialGradient>
<filter id="s${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-opacity="0.28"/></filter></defs>
<rect width="600" height="340" fill="url(#g${id})"/>${dots}
<ellipse cx="300" cy="178" rx="128" ry="120" fill="#fff" filter="url(#s${id})"/>
<ellipse cx="300" cy="178" rx="98" ry="92" fill="none" stroke="${shade(color, 0.6)}" stroke-width="3"/>
<text x="300" y="182" font-size="132" text-anchor="middle" dominant-baseline="central" font-family="${EMOJI_FONT}">${emoji}</text>${side}
</svg>
`
}

function productSvg(emoji: string, color: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="${shade(color, 0.82)}"/>
<circle cx="150" cy="158" r="104" fill="#fff" opacity="0.9"/>
<text x="150" y="160" font-size="140" text-anchor="middle" dominant-baseline="central" font-family="${EMOJI_FONT}">${emoji}</text>
</svg>
`
}

function logoSvg(name: string, color: string): string {
  const initials = name
    .split(/\s+/)
    .filter((w) => /^[A-Za-zÇĞİÖŞÜçğıöşü0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]?.toLocaleUpperCase('tr-TR'))
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
<rect width="120" height="120" rx="24" fill="${color}"/>
<circle cx="60" cy="60" r="44" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="3"/>
<text x="60" y="62" font-size="38" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central" font-family="'Open Sans',Arial,sans-serif">${escapeXml(initials)}</text>
</svg>
`
}

function cuisineSvg(emoji: string, color: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
<rect width="160" height="160" rx="16" fill="#F5F5F5"/>
<circle cx="80" cy="82" r="58" fill="${shade(color, 0.55)}"/>
<text x="80" y="84" font-size="78" text-anchor="middle" dominant-baseline="central" font-family="${EMOJI_FONT}">${emoji}</text>
</svg>
`
}

function campaignSvg(title: string, discount: string, emoji: string, color: string): string {
  const lines = title.length > 16 ? [title.slice(0, title.lastIndexOf(' ', 16)), title.slice(title.lastIndexOf(' ', 16) + 1)] : [title]
  const text = lines
    .map((l, i) => `<text x="28" y="${70 + i * 30}" font-size="26" font-weight="700" fill="#fff" font-family="'Open Sans',Arial,sans-serif">${escapeXml(l)}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="490" height="196" viewBox="0 0 490 196">
<defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${shade(color, -0.25)}"/></linearGradient></defs>
<rect width="490" height="196" rx="16" fill="url(#c)"/>
<circle cx="392" cy="98" r="118" fill="#fff" opacity="0.14"/>
${text}
<rect x="28" y="${86 + (lines.length - 1) * 30}" rx="14" width="${Math.max(110, discount.length * 14 + 28)}" height="36" fill="#5EF0B0"/>
<text x="42" y="${110 + (lines.length - 1) * 30}" font-size="20" font-weight="700" fill="#1F1F1F" font-family="'Open Sans',Arial,sans-serif">${escapeXml(discount)}</text>
<text x="392" y="100" font-size="112" text-anchor="middle" dominant-baseline="central" font-family="${EMOJI_FONT}">${emoji}</text>
</svg>
`
}

// ---------------------------------------------------------------- üretim

rmSync(imgDir, { recursive: true, force: true })
mkdirSync(dataDir, { recursive: true })

const cuisineBySlug = new Map(cuisineSeeds.map((c) => [c.slug, c]))
const brandBySlug = new Map(brandSeeds.map((b) => [b.slug, b]))

// Mutfaklar
const cuisines: Cuisine[] = cuisineSeeds.map((c, i) => {
  writeSvg(`cuisines/${c.slug}.svg`, cuisineSvg(c.emoji, c.color))
  return { id: `cu-${i + 1}`, slug: c.slug, name: c.name, image: `/img/cuisines/${c.slug}.svg`, description: c.description }
})

// Markalar
const brands: Brand[] = brandSeeds.map((b, i) => {
  writeSvg(`logos/${b.slug}.svg`, logoSvg(b.name, b.color))
  return {
    id: `br-${i + 1}`,
    slug: b.slug,
    name: b.name,
    logo: `/img/logos/${b.slug}.svg`,
    color: b.color,
    description: b.description,
    cuisineSlug: b.cuisine,
    foundedYear: b.founded,
  }
})

// Kampanyalar
const campaignSeeds = [
  { slug: '25-yil-firsati', title: '25. Yıl Fırsatı', subtitle: '600 TL ve üzeri siparişte 200 TL indirim', discount: '₺150 ₺200 ₺250', emoji: '🍔', color: '#EA004B', code: 'LEZZET', min: 600, mode: 'delivery' as const },
  { slug: 'tum-urunlerde-indirim', title: 'Tüm Ürünlerde', subtitle: 'Seçili restoranlarda tüm ürünlerde %30 a varan indirim', discount: '%20 %25 %30', emoji: '🍢', color: '#F0386B', mode: 'delivery' as const },
  { slug: 'pizza-ikili-firsat', title: '2 Orta Boy Pizza', subtitle: 'İkinci pizza neredeyse bedava', discount: '₺440', emoji: '🍕', color: '#C2185B', mode: 'all' as const },
  { slug: 'firsat-menuleri', title: 'Fırsat Menülerinde', subtitle: 'İçecekli menülerde %30 a varan indirim', discount: '%10 %20 %30', emoji: '🥤', color: '#D81B60', mode: 'delivery' as const },
  { slug: 'yilbasi-lezzetleri', title: 'Yılbaşı Lezzetleri', subtitle: 'Yeni yıla özel menüler', discount: '%15', emoji: '🎄', color: '#B0003A', mode: 'all' as const },
  { slug: 'dondurma-menuleri', title: 'Dondurmalı Menüler', subtitle: 'Dondurma eklenen menülerde indirim', discount: '%10 %15 %20', emoji: '🍨', color: '#FF4081', mode: 'delivery' as const },
  { slug: 'gel-al-20', title: 'Gel Al İndirimi', subtitle: 'Gel Al siparişlerinde 20GELAL kuponuyla %20 indirim', discount: '%20', emoji: '🛍️', color: '#E91E63', code: '20GELAL', mode: 'pickup' as const },
  { slug: 'ilk-siparis-ucretsiz-teslimat', title: 'İlk Sipariş', subtitle: 'İlk siparişinizde teslimat ücretsiz', discount: 'Ücretsiz', emoji: '🛵', color: '#AD1457', mode: 'delivery' as const },
]
const campaigns: Campaign[] = campaignSeeds.map((c, i) => {
  writeSvg(`campaigns/${c.slug}.svg`, campaignSvg(c.title, c.discount, c.emoji, c.color))
  return {
    id: `cmp-${i + 1}`,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    description: `${c.subtitle}. Kampanya, katılımcı restoranlarda stoklarla ve kampanya süresiyle sınırlıdır.`,
    image: `/img/campaigns/${c.slug}.svg`,
    color: c.color,
    discountText: c.discount,
    code: c.code,
    minBasket: c.min,
    validUntil: '2027-01-31',
    terms: [
      'Kampanya yalnızca katılımcı restoranlarda geçerlidir.',
      c.min ? `Minimum sepet tutarı ${c.min} TL'dir.` : 'Minimum sepet tutarı restorana göre değişir.',
      'Diğer kampanyalarla birleştirilemez.',
      'Yemeksepeti Klon kampanya koşullarını değiştirme hakkını saklı tutar.',
    ],
    mode: c.mode,
  }
})

// Restoranlar, menüler, ürünler
const restaurants: Restaurant[] = []
const sections: MenuSection[] = []
const products: Product[] = []
const reviews: SeedReview[] = []
let productCounter = 0
let sectionCounter = 0

function buildOptionGroups(keys: OptionTemplateKey[] | undefined, productId: string): ProductOptionGroup[] {
  return (keys ?? []).map((key, gi) => {
    const t = optionTemplates[key]
    return {
      id: `${productId}-g${gi + 1}`,
      title: t.title,
      required: t.required,
      type: t.type,
      max: t.max,
      description: t.description ?? (t.required ? '1 Seçim' : t.type === 'multiple' ? `En fazla ${t.max ?? 1} seçebilirsiniz (isteğe bağlı)` : 'En fazla 1 seçebilirsiniz (isteğe bağlı)'),
      options: t.options.map((o, oi) => ({ id: `${productId}-g${gi + 1}-o${oi + 1}`, name: o.name, price: o.price })),
    }
  })
}

const dealPool: Array<Omit<RestaurantDeal, 'id'>> = [
  { title: 'Yalnızca uygulamaya özel', description: 'Daha fazla indirimden yararlanmak için uygulamayı indirin', variant: 'dark' },
  { title: '200 TL indirim (LEZZET)', description: 'Tüm ürünlerde geçerli. Sepette uygulanır', code: 'LEZZET', variant: 'light' },
  { title: '%20 indirim', description: 'Seçili ürünlerde geçerli', variant: 'light' },
]
const badgePool = ['Tüm ürünlerde %20', 'Seçili ürünlerde %26', "600₺'ye 200₺ indirim", 'Tüm ürünlerde %15', 'Seçili ürünlerde %12', 'Tüm ürünlerde %25']

restaurantSeeds.forEach((seed, ri) => {
  const id = `r-${ri + 1}`
  const kind = seed.kind ?? 'restaurant'
  const primary = seed.cuisines[0] ? cuisineBySlug.get(seed.cuisines[0]) : undefined
  const brand = seed.brand ? brandBySlug.get(seed.brand) : undefined
  const color = brand?.color ?? primary?.color ?? '#9C7CC8'
  const sectionSeeds: MenuSectionSeed[] = kind === 'shop' ? (shopMenus[seed.shopCategory ?? ''] ?? []) : (menus[seed.cuisines[0] ?? ''] ?? [])
  const firstEmoji = sectionSeeds[0]?.items[0]?.emoji ?? primary?.emoji ?? '🛍️'
  const extraEmojis = sectionSeeds.flatMap((s) => s.items.map((it) => it.emoji)).filter((e) => e !== firstEmoji)

  writeSvg(`restaurants/${seed.slug}.svg`, coverSvg(id, firstEmoji, primary?.color ?? '#C9B6E4', [...new Set(extraEmojis)]))
  if (!brand) writeSvg(`logos/${seed.slug}.svg`, logoSvg(seed.name, shade(color, -0.2)))

  const deliveryTimeMin = pick([10, 15, 20, 25, 30, 35])
  const rating = round1(3 + rand() * 2)
  const isFreeDelivery = rand() < 0.4
  const campaignSlugs = campaigns.filter(() => rand() < 0.28).map((c) => c.slug)
  if (seed.cuisines.includes('pizza')) campaignSlugs.push('pizza-ikili-firsat')
  const badgeCount = rand() < 0.65 ? 1 : 0

  const restaurant: Restaurant = {
    id,
    slug: seed.slug,
    name: seed.name,
    kind,
    shopCategory: seed.shopCategory,
    brandSlug: seed.brand,
    cuisineSlugs: seed.cuisines,
    cuisineLabel: kind === 'shop' ? (shopCategorySeeds.find((s) => s.slug === seed.shopCategory)?.name ?? 'Mağaza') : (primary?.name ?? ''),
    city: seed.city,
    district: seed.district,
    image: `/img/restaurants/${seed.slug}.svg`,
    logo: brand ? `/img/logos/${brand.slug}.svg` : `/img/logos/${seed.slug}.svg`,
    rating,
    ratingCount: pick([100, 500, 1000, 2000, 3000, 4000, 5000, 10000, 15000, 25000, 35000]),
    priceLevel: seed.priceLevel,
    deliveryTimeMin,
    deliveryTimeMax: deliveryTimeMin + pick([10, 15]),
    distanceMeters: between(60, 4800),
    minBasket: kind === 'shop' ? 150 : pick([150, 200, 300, 300, 300, 400]),
    deliveryFee: isFreeDelivery ? 0 : pick([9.99, 14.99, 24.99, 29.99, 34.99]),
    firstOrderFreeDelivery: !isFreeDelivery,
    isExpress: rand() < 0.35,
    isFeatured: brand !== undefined || rand() < 0.2,
    isNew: rand() < 0.15,
    acceptsCoupon: rand() < 0.7,
    supportsPickup: kind === 'restaurant' && rand() < 0.75,
    badges: Array.from({ length: badgeCount }, () => pick(badgePool)),
    campaignSlugs: [...new Set(campaignSlugs)],
    about: `${seed.name}, ${seed.district} bölgesinde ${primary ? primary.name.toLocaleLowerCase('tr-TR') : 'mağaza'} alanında hizmet veriyor. Tüm ürünler sipariş üzerine hazırlanır.`,
    address: `${pick(['Cumhuriyet', 'Atatürk', 'İnönü', 'Bağdat', 'Barbaros', 'Halaskargazi'])} Cad. No:${between(1, 240)}, ${seed.district} / ${seed.city}`,
    workingHours: pick(['10:00 - 23:00', '11:00 - 02:00', '09:00 - 22:00', '07:30 - 21:00', '00:00 - 24:00']),
    deals: kind === 'shop' ? [] : dealPool.slice(0, between(1, 3)).map((d, di) => ({ ...d, id: `${id}-d${di + 1}` })),
    createdAt: new Date(Date.UTC(2024, between(0, 11), between(1, 28))).toISOString(),
  }
  restaurants.push(restaurant)

  sectionSeeds.forEach((sec, si) => {
    sectionCounter += 1
    const sectionId = `s-${sectionCounter}`
    sections.push({ id: sectionId, restaurantId: id, title: sec.title, description: sec.description, order: si + 1 })
    sec.items.forEach((item) => {
      productCounter += 1
      const pid = `p-${productCounter}`
      // Aynı ürün adı farklı restoranlarda farklı fiyatla gelsin (±%10)
      const variance = 1 + (rand() - 0.5) * 0.2
      const price = Math.round(item.price * variance)
      const productSlug = `${slugify(item.name)}-${productCounter}`
      writeSvg(`products/${pid}.svg`, productSvg(item.emoji, primary?.color ?? '#C9B6E4'))
      products.push({
        id: pid,
        slug: productSlug,
        restaurantId: id,
        restaurantSlug: seed.slug,
        sectionId,
        name: item.name,
        description: item.description,
        price,
        oldPrice: item.oldPrice ? Math.round(item.oldPrice * variance) : undefined,
        image: `/img/products/${pid}.svg`,
        gallery: [`/img/products/${pid}.svg`, restaurant.image],
        cuisineSlug: seed.cuisines[0] ?? seed.shopCategory ?? 'market',
        rating: round1(3.4 + rand() * 1.6),
        ratingCount: between(4, 900),
        isPopular: Boolean(item.popular),
        tags: [primary?.name ?? restaurant.cuisineLabel, sec.title],
        optionGroups: buildOptionGroups(item.options, pid),
      })
    })
  })

  // Örnek yorumlar
  const reviewCount = kind === 'shop' ? 2 : between(3, 6)
  for (let k = 0; k < reviewCount; k += 1) {
    const restaurantProducts = products.filter((p) => p.restaurantId === id)
    reviews.push({
      id: `rv-${reviews.length + 1}`,
      restaurantId: id,
      productId: restaurantProducts.length ? pick(restaurantProducts).id : undefined,
      userName: pick(reviewerNames),
      rating: between(3, 5),
      comment: pick(reviewComments),
      createdAt: new Date(Date.UTC(2026, between(6, 11), between(1, 20), between(10, 22))).toISOString(),
    })
  }
})

// Y-Market (karanlık mağaza)
const marketStoreId = 'r-ymarket'
writeSvg('restaurants/y-market.svg', coverSvg('ym', '🛒', '#EA004B', ['🍌', '🥛']))
writeSvg('logos/y-market.svg', logoSvg('Y Market', '#EA004B'))
const marketStore: Restaurant = {
  id: marketStoreId,
  slug: 'y-market',
  name: 'Y-Market, Merkez',
  kind: 'shop',
  shopCategory: 'supermarket',
  cuisineSlugs: [],
  cuisineLabel: 'Süpermarket',
  city: 'İstanbul',
  district: 'Şişli',
  image: '/img/restaurants/y-market.svg',
  logo: '/img/logos/y-market.svg',
  rating: 4.6,
  ratingCount: 50000,
  priceLevel: 1,
  deliveryTimeMin: 15,
  deliveryTimeMax: 25,
  distanceMeters: 900,
  minBasket: 250,
  deliveryFee: 59.99,
  firstOrderFreeDelivery: true,
  isExpress: true,
  isFeatured: true,
  isNew: false,
  acceptsCoupon: true,
  supportsPickup: false,
  badges: ['Tüm ürünlerde %15'],
  campaignSlugs: [],
  about: "Y-Market, binlerce ürünü dakikalar içinde kapınıza getiren klon uygulamanın market servisidir.",
  address: 'Halaskargazi Cad. No:100, Şişli / İstanbul',
  workingHours: '00:00 - 24:00',
  deals: [],
  createdAt: '2024-01-01T00:00:00.000Z',
}
const marketCategories: MarketCategory[] = marketCategorySeeds.map((c, i) => {
  writeSvg(`market/${c.slug}.svg`, cuisineSvg(c.emoji, '#F4A6C0'))
  sectionCounter += 1
  sections.push({ id: `s-m-${i + 1}`, restaurantId: marketStoreId, title: c.name, order: i + 1 })
  return { id: `mc-${i + 1}`, slug: c.slug, name: c.name, image: `/img/market/${c.slug}.svg`, color: c.color }
})
marketProductSeeds.forEach((m) => {
  productCounter += 1
  const pid = `p-${productCounter}`
  const catIndex = marketCategorySeeds.findIndex((c) => c.slug === m.category)
  writeSvg(`products/${pid}.svg`, productSvg(m.emoji, '#F2D7E0'))
  products.push({
    id: pid,
    slug: `${slugify(m.name)}-${productCounter}`,
    restaurantId: marketStoreId,
    restaurantSlug: 'y-market',
    sectionId: `s-m-${catIndex + 1}`,
    name: m.name,
    description: `${m.name} — Y-Market güvencesiyle.`,
    price: m.price,
    oldPrice: m.oldPrice,
    image: `/img/products/${pid}.svg`,
    gallery: [`/img/products/${pid}.svg`],
    cuisineSlug: 'market',
    rating: round1(4 + rand()),
    ratingCount: between(10, 2000),
    isPopular: m.oldPrice !== undefined,
    tags: ['Market', marketCategorySeeds[catIndex]?.name ?? ''],
    optionGroups: [],
  })
})
restaurants.push(marketStore)

// Bannerlar
const banners: Banner[] = [
  { id: 'bn-1', placement: 'home-hero', title: 'İlk siparişinizde ücretsiz teslimat için kaydolun', ctaText: 'Üye ol', ctaLink: '/kayit', image: '🛍️', color: '#FDF2F5' },
  { id: 'bn-2', placement: 'home-app', title: 'Size özel kampanyalar ve çok daha fazlası', subtitle: 'Yemekten market ürünlerine ve fazlasına özel fırsatlar', ctaText: 'Mobil uygulamamız ile', image: '📱', color: '#FDF2F5' },
  { id: 'bn-3', placement: 'market-hero', title: 'Düşünmeden Al', subtitle: 'Haftanın fırsat ürünleri', ctaText: 'Ürünlere git', ctaLink: '/market?kategori=firsatlar', image: '🛒', color: '#EA004B' },
  { id: 'bn-4', placement: 'market-hero', title: 'Yeni Yılda Ferahlığı Yakala!', subtitle: 'İçeceklerde kış indirimi', ctaText: 'Ürünler için tıkla', ctaLink: '/market?kategori=su-icecek', image: '🎄', color: '#0F3D2E' },
  { id: 'bn-5', placement: 'market-hero', title: 'Bahçeden Taze', subtitle: 'Meyve ve sebzede %25 e varan indirim', ctaText: 'Keşfet', ctaLink: '/market?kategori=meyve-sebze', image: '🥬', color: '#2E7D32' },
  { id: 'bn-6', placement: 'market-promo', title: 'Atıştırmalıklarda fırsatlar', ctaLink: '/market?kategori=atistirmalik', image: '🍿', color: '#D9F2EE' },
  { id: 'bn-7', placement: 'market-promo', title: 'Aralık Özel', subtitle: 'İçeceklerde kış indirimi', ctaLink: '/market?kategori=su-icecek', image: '🥤', color: '#F3F0FA' },
]

// Kuponlar
const coupons: Coupon[] = [
  { id: 'cp-1', code: 'LEZZET', title: "Seçili restoranlarda geçerli 600 TL'ye 200 TL indirim", amount: 200, minBasket: 600, validUntil: '2027-07-01' },
  { id: 'cp-2', code: 'HOSGELDIN', title: 'İlk siparişe özel 150 TL indirim', amount: 150, minBasket: 400, validUntil: '2027-07-01' },
  { id: 'cp-3', code: 'TATLI50', title: 'Tatlı siparişlerinde 50 TL indirim', amount: 50, minBasket: 250, validUntil: '2027-03-01', restaurantSlugs: restaurants.filter((r) => r.cuisineSlugs.includes('tatli')).map((r) => r.slug) },
  { id: 'cp-4', code: '20GELAL', title: 'Gel Al siparişlerinde 100 TL indirim', amount: 100, minBasket: 300, validUntil: '2027-03-01' },
]

// Şehirler ve mağaza türleri
const cities: City[] = cityNames.map((name) => ({ slug: slugify(name), name, popular: popularCities.includes(name) }))
const shopCategories: ShopCategory[] = shopCategorySeeds

// Mutfak başına restoran sayısı
for (const c of cuisines) c.restaurantCount = restaurants.filter((r) => r.cuisineSlugs.includes(c.slug)).length

writeJson('cuisines', cuisines)
writeJson('brands', brands)
writeJson('restaurants', restaurants)
writeJson('menu-sections', sections)
writeJson('products', products)
writeJson('campaigns', campaigns)
writeJson('banners', banners)
writeJson('coupons', coupons)
writeJson('reviews', reviews)
writeJson('cities', cities)
writeJson('shop-categories', shopCategories)
writeJson('market-categories', marketCategories)

console.log(
  `✔ Veri üretildi: ${cuisines.length} mutfak, ${brands.length} marka, ${restaurants.length} restoran/mağaza, ` +
    `${sections.length} menü bölümü, ${products.length} ürün, ${campaigns.length} kampanya, ${reviews.length} yorum`,
)
