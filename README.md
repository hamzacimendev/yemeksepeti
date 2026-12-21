# Yemeksepeti Klon — Web Programlama Dönem Projesi

Yemeksepeti.com'un ön yüzünün **eğitim amaçlı** klonu.
Nuxt 3 · Vue 3 (Composition API) · TypeScript (strict) · Pinia · Tailwind CSS · Express + JSON · Firebase (Auth + Firestore) · Atomic Design

> Bu proje yalnızca eğitim amaçlıdır; yayımlanmaz ve ticari kullanılmaz. Hedef sitenin logosu, fotoğrafları ve metinleri
> kopyalanmamıştır. Tüm restoran, marka, ürün ve kampanya verileri kurgusaldır; görseller proje içinde üretilen SVG yer tutuculardır.

---

## 1. Hedef site ve seçim gerekçesi

**Hedef site:** [yemeksepeti.com](https://www.yemeksepeti.com)

- Türkiye'nin en yaygın online yemek ve market sipariş platformlarından biri; 15 sayfadan çok daha zengin bir yapıya sahip
  (restoran listesi, Gel Al, Y-Market, Marketler, restoran/menü, ürün seçenekleri, sepet, çok adımlı ödeme, hesap alanı, statik sayfalar).
- Modal ve çekmece yoğun bir arayüzü var (ürün seçenek penceresi, adres seçimi, giriş modalı, mini sepet, arama paneli, filtre paneli).
- Klasik e-ticaret kavramlarıyla birebir eşlenebilir:

| Belgedeki kavram | Projedeki karşılığı | Rota |
|---|---|---|
| Kategori listeleme | Mutfak (Burger, Pizza, Döner…) | `/mutfak/[slug]` |
| Marka | Zincir marka (şubeleri ve popüler ürünleri) | `/marka/[slug]` |
| Mağaza | Restoran / mağaza sayfası (menüsüyle) | `/restoran/[slug]` |
| Ürün detay (galeri, varyant, yorum, benzer) | Menü ürünü — seçenek grupları (zorunlu / isteğe bağlı) | `/urun/[id]` |
| Kampanya / indirim | Kampanyalar ve kampanya detayı | `/kampanyalar`, `/kampanya/[slug]` |

## 2. Kurulum ve çalıştırma

Gereksinim: **Node.js 20+** (önerilen 22).

```bash
git clone https://github.com/hamzacimendev/yemeksepeti.git
cd yemeksepeti
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

**İki komutla** (iki ayrı terminal):

```bash
npm run api    # Express katalog API'si → http://localhost:3001/api
npm run dev    # Nuxt uygulaması       → http://localhost:3000
```

**ya da tek komutla:** `npm start` (ikisini birlikte başlatır).

### Demo modu (Firebase olmadan)

`.env` içindeki Firebase alanları boş bırakılırsa uygulama **demo modunda** çalışır: Firebase ile aynı arayüzü uygulayan
yerel bir servis (`services/local-backend.ts`) veriyi tarayıcının localStorage alanında tutar. Böylece proje
`npm install` sonrası hiçbir hesap açmadan uçtan uca denenebilir.

| Test kullanıcısı | |
|---|---|
| E-posta | `test@ys-klon.dev` |
| Şifre | `Test1234` |
| Hazır veri | 1 adres + 1 teslim edilmiş örnek sipariş |
| Test kartı | `4242 4242 4242 4242`, gelecekteki herhangi bir tarih, herhangi 3 haneli CVV |

### Firebase'i bağlama (gerçek veri)

1. [Firebase Console](https://console.firebase.google.com) → **Proje ekle**.
2. **Authentication → Sign-in method → E-posta/Şifre**'yi etkinleştirin.
3. **Firestore Database → Veritabanı oluştur** (üretim modu, `eur3` önerilir).
4. **Firestore → Kurallar** sekmesine `firestore.rules` dosyasının içeriğini yapıştırıp **Yayınla**
   (ya da Firebase CLI ile: `npx firebase-tools deploy --only firestore:rules`).
5. **Proje ayarları → Genel → Uygulamalarınız → Web uygulaması ekle**; verilen yapılandırma değerlerini `.env` dosyasındaki
   `NUXT_PUBLIC_FIREBASE_*` alanlarına yazın. (Bu dosya `.gitignore` içindedir, repoya girmez.)
6. Test kullanıcısı ve örnek siparişi yükleyin: `npm run seed:firebase`
7. `npm run dev` ile yeniden başlatın. Hesap sayfasında "Veri kaynağı: Firebase" yazısını görmelisiniz.

İsteğe bağlı: yerel **Firebase Emulator** için `npx firebase-tools emulators:start` ve `.env` içinde
`NUXT_PUBLIC_FIREBASE_USE_EMULATOR=true`.

### Diğer komutlar

| Komut | Açıklama |
|---|---|
| `npm run build` | Üretim derlemesi (SSR + 7 SSG sayfası prerender) |
| `npm run generate` | Statik çıktı (`nuxt generate`) |
| `npm run preview` | Üretim derlemesini önizle |
| `npm run typecheck` | `vue-tsc` tip kontrolü |
| `npm run lint` | ESLint (`any` yasağı dahil) |
| `npm run test` | Vitest — 24 birim + API entegrasyon testi |
| `npm run check` | typecheck + lint + test birlikte |
| `npm run seed` | Katalog JSON verisini ve SVG görselleri yeniden üretir |
| `npm run seed:firebase` | Firebase'e test kullanıcısı + örnek sipariş yükler |

## 3. Klasör yapısı

```
├── assets/css/main.css        Tailwind katmanları, ortak sınıflar
├── components/
│   ├── atoms/        (20)     Button, Input, Icon, Rating, Price, Badge, Chip, Checkbox, Radio, Toggle…
│   ├── molecules/    (30)     SearchBar, QuantitySelector, FormField, Breadcrumb, RestaurantCard, OptionGroup, Modal, Drawer…
│   └── organisms/    (30)     Header, Footer, FilterSidebar, RestaurantGrid, MiniCart, ProductModal, CheckoutSummary…
├── layouts/          (5)      default, auth, checkout, account, static   ← Atomic Design "template" katmanı
├── pages/            (34)     Rotalar (aşağıdaki tabloya bakınız)
├── stores/           (7)      auth, cart, favorites, catalog, ui, address, orders
├── composables/      (12)     useApi, useAuth, useCart, useRestaurants, useProducts, useSearch, useDebounce,
│                              useFormValidation, useToast, useRestaurantFilters, useHorizontalScroll, useBackend
├── middleware/       (4)      auth, guest, cart-not-empty, close-overlays.global
├── plugins/                   01.firebase.client.ts, 02.session.client.ts
├── services/                  Backend arayüzü + FirebaseBackend + LocalBackend (demo)
├── types/                     Merkezi TypeScript tipleri (57 tip/arayüz) — API ve ön yüz ortak kullanır
├── utils/                     Saf yardımcılar: biçimlendirme, doğrulama kuralları, sipariş durumu, ikonlar
├── server-api/
│   ├── src/                   Express uygulaması (app.ts, routes/, lib/)
│   ├── data/                  Örnek JSON verisi (303 ürün, 35 restoran/mağaza, 18 mutfak, 8 marka…)
│   └── scripts/               generate-data.ts (seed), seed-firebase.ts
├── public/img/                Üretilmiş yer tutucu SVG görseller
├── tests/                     Vitest (unit/, api/)
├── firestore.rules            Firestore güvenlik kuralları
├── nuxt.config.ts             routeRules (render modları), runtimeConfig
├── AGENTS.md                  Yapay zeka ajanı kural dosyası
└── AI-LOG.md                  Yapay zeka kullanım günlüğü
```

## 4. Sayfalar ve render modları

Render modları `nuxt.config.ts → routeRules` içinde tanımlıdır.

| # | Sayfa | Rota | Mod | Gerekçe |
|---|---|---|---|---|
| 1 | Ana sayfa (Restoran) | `/` | **SSR** | SEO ve ilk yükleme hızı; restoran listesi ve kampanyalar sık değişir |
| 2 | Gel Al | `/gel-al` | **SSR** | Herkese açık liste, SEO |
| 3 | Mutfak (kategori) listeleme | `/mutfak/[slug]` | **SSR** | Kategori sayfaları arama motorlarından trafik alır |
| 4 | Restoran / mağaza | `/restoran/[slug]` | **SSR** | Menü ve fiyatlar indekslenmeli, sık güncellenir |
| 5 | Ürün detay | `/urun/[id]` | **SSR** | Ürün paylaşım bağlantıları için Open Graph etiketleri |
| 6 | Arama sonuçları | `/arama?q=` | **SSR** | Paylaşılabilir arama URL'si; `noindex` |
| 7 | Kampanyalar | `/kampanyalar` | **SSR** | Kampanyalar sık değişir |
| 8 | Kampanya detay | `/kampanya/[slug]` | **SSR** | Kampanya sayfası paylaşılır |
| 9 | Marka | `/marka/[slug]` | **SSR** | Marka sayfaları SEO için önemli |
| 10 | Marketler | `/marketler` | **SSR** | Herkese açık liste |
| 11 | Y-Market | `/market` | **SSR** | Ürün ve fiyatlar indekslenmeli |
| 12 | Şehir | `/sehir/[slug]` | **SSR** | Footer'daki 81 şehir bağlantısı, yerel SEO |
| 13 | Hakkımızda | `/hakkimizda` | **SSG** | İçerik nadiren değişir; build'de HTML üretilir |
| 14 | S.S.S. / Yardım | `/yardim` | **SSG** | Statik içerik (istemcide arama yapılabilir) |
| 15 | İletişim | `/iletisim` | **SSG** | Statik içerik + istemci tarafı form |
| 16 | Gizlilik politikası | `/gizlilik-politikasi` | **SSG** | Yasal metin |
| 17 | İade ve değişim | `/iade-ve-degisim` | **SSG** | Yasal metin |
| 18 | Kullanım koşulları | `/kullanim-kosullari` | **SSG** | Yasal metin |
| 19 | Çerez politikası | `/cerez-politikasi` | **SSG** | Yasal metin |
| 20 | Sepet | `/sepet` | **CSR** | Kullanıcıya özel (localStorage / Firestore); SEO gerekmez |
| 21 | Ödeme (adres → teslimat → ödeme) | `/odeme` | **CSR** | Giriş şart, kişisel veri |
| 22 | Sipariş onayı | `/siparis-onay/[id]` | **CSR** | Kullanıcıya özel |
| 23 | Hesap (iç içe rota kabuğu) | `/hesap` | **CSR** | Giriş şart |
| 24 | Profilim | `/hesap` (index) | **CSR** | Kişisel veri |
| 25 | Siparişlerim | `/hesap/siparisler` | **CSR** | Kişisel veri |
| 26 | Sipariş detay | `/hesap/siparisler/[id]` | **CSR** | Kişisel veri |
| 27 | Adreslerim | `/hesap/adresler` | **CSR** | Kişisel veri |
| 28 | Favorilerim | `/hesap/favoriler` | **CSR** | Kişisel veri |
| 29 | Değerlendirmelerim | `/hesap/degerlendirmeler` | **CSR** | Kişisel veri |
| 30 | Cüzdan & Kuponlarım | `/hesap/kuponlar` | **CSR** | Kişisel veri |
| 31 | Giriş | `/giris` | **CSR** | Firebase Auth yalnızca istemcide |
| 32 | Kayıt | `/kayit` | **CSR** | Firebase Auth yalnızca istemcide |
| 33 | Şifre sıfırlama | `/sifremi-unuttum` | **CSR** | Firebase Auth yalnızca istemcide |
| 34 | 404 | `/[...slug]` (+ `error.vue`) | SSR | Eşleşmeyen tüm rotalar, HTTP 404 döner |
| — | Genel hata sayfası | `error.vue` | — | `createError` ile fırlatılan hatalar, 500 |

**Dağılım:** SSR 12 · SSG 7 · CSR 14 (asgari: SSR 6, SSG 4, CSR 2).

**Modal / çekmeceler:** Mini sepet çekmecesi · Mobil menü çekmecesi · Mobil filtre paneli · Adres seçim penceresi ·
Adres ekle/düzenle penceresi · Giriş modalı (karşılama → giriş / kayıt / şifre sıfırlama) · Ürün seçenek modalı / hızlı önizleme ·
Arama açılır paneli · Hesap açılır menüsü · Onay penceresi · Değerlendirme penceresi · Restoran yorumları ve "Hakkında" pencereleri · Toast bildirimleri.

**Hidrasyon:** Tarayıcıya özgü durum (localStorage sepeti, oturum) `plugins/02.session.client.ts` içinde `onNuxtReady` ile
hidrasyon **bittikten sonra** yüklenir; oturuma bağlı header öğeleri `<ClientOnly>` içindedir. Uçtan uca testte konsol temizdir.

**SEO:** Herkese açık her sayfada `useSeoMeta` ile `title`, `description`, `ogTitle`, `ogDescription` (ve uygunsa `ogImage`) tanımlıdır.

## 5. Veri katmanı

### Express API (`server-api/`, port 3001)

json-server kullanılmamıştır; veri `server-api/data/*.json` dosyalarından okunur. Tüm yanıtlar `types/api.ts` içindeki
`ApiResponse<T>` / `PaginatedResponse<T>` / `ApiErrorBody` sözleşmesine uyar (ön yüz de aynı tipleri kullanır).

| # | Uç | Açıklama |
|---|---|---|
| 1 | `GET /api/health` | Sağlık kontrolü |
| 2 | `GET /api/restaurants` | **Filtre** (`q, cuisine, kind, shopCategory, mode, freeDelivery, express, acceptsCoupon, priceLevel, minRating, campaign, brand`), **sıralama** (`sort=recommended\|delivery_time\|distance\|rating`), **sayfalama** (`page, limit`) |
| 3 | `GET /api/restaurants/:slug` | Restoran detayı |
| 4 | `GET /api/restaurants/:slug/menu` | Bölümlere ayrılmış menü (`?q=` menüde arama) |
| 5 | `GET /api/restaurants/:slug/reviews` | Yorumlar (sayfalı) |
| 6 | `GET /api/products` | **Filtre** (`q, restaurant, cuisine, minPrice, maxPrice, discounted`), **sıralama** (`price_asc, price_desc, rating, name`), **sayfalama** |
| 7 | `GET /api/products/:id` | Ürün detayı (id veya slug) + restoranı |
| 8 | `GET /api/products/:id/similar` | Benzer ürünler |
| 9 | `GET /api/products/:id/reviews` | Ürün yorumları |
| 10 | `GET /api/cuisines` | Mutfaklar (kategoriler) |
| 11 | `GET /api/cuisines/:slug` | Mutfak detayı |
| 12 | `GET /api/brands` | Markalar |
| 13 | `GET /api/brands/:slug` | Marka + şubeleri + popüler ürünleri |
| 14 | `GET /api/campaigns` | Kampanyalar (`?mode=delivery\|pickup`) |
| 15 | `GET /api/campaigns/:slug` | Kampanya + katılımcı restoranlar |
| 16 | `GET /api/banners` | Bannerlar (`?placement=`) |
| 17 | `GET /api/search` | Restoran, ürün ve mutfaklarda arama (Türkçe karakterden bağımsız) |
| 18 | `GET /api/search/suggestions` | Otomatik tamamlama önerileri |
| 19 | `GET /api/search/discovery` | Hızlı bağlantılar ve popüler aramalar |
| 20 | `GET /api/market` | Y-Market ana sayfası |
| 21 | `GET /api/cities` | 81 il |
| 22 | `GET /api/shop-categories` | Mağaza türleri |
| 23 | `GET /api/coupons` | Kuponlar |

**Hata kodları:** `400 BAD_REQUEST` (geçersiz parametre — ör. `sort=foo`, `limit=500`, `minPrice > maxPrice`),
`404 NOT_FOUND` (kayıt veya uç yok), `500 INTERNAL_ERROR`. Gövde: `{ success: false, error: { status, code, message } }`. **CORS** etkin.

**Örnek veri:** 303 ürün · 35 restoran/mağaza (+ Y-Market) · 18 mutfak · 8 zincir marka · 8 kampanya · 119 yorum · 81 şehir.
Veri `server-api/scripts/generate-data.ts` ile sabit tohumlu (deterministik) olarak üretilir.

### Firebase (kullanıcıya özel veri)

| Koleksiyon | İçerik |
|---|---|
| `users/{uid}` | Profil |
| `users/{uid}/addresses/{id}` | Adresler |
| `users/{uid}/favorites/{restaurantId}` | Favori restoranlar |
| `carts/{uid}` | Sepet (giriş yapınca yerel sepetle senkronize) |
| `orders/{id}` | Siparişler (`userId` alanı) |
| `reviews/{id}` | Değerlendirmeler (`userId` alanı) |

**Güvenlik kuralları** (`firestore.rules`): kullanıcı yalnızca kendi belgelerine erişir; sipariş oluştururken `userId`
kendi uid'si olmalı; sipariş yalnızca `reviewed` alanı güncellenebilir, silinemez; yorum puanı 1-5 arası tam sayı olmalı.

Firebase yapılandırması `.env` → `runtimeConfig.public` üzerinden okunur; koda yazılmaz. Firebase SDK'sı dinamik import ile
ayrı bir parçaya bölünmüştür ve yalnızca yapılandırma varsa indirilir.

## 6. Mimari özet

- **Atomic Design** kuralları `AGENTS.md` içinde. Atom ve molecule'lerde store / API çağrısı **yoktur** (otomatik kontrol:
  `grep -lE "useXStore|apiFetch" components/atoms components/molecules` → boş). Bağımlılık yönü yalnızca yukarı doğrudur.
- **Store'lar** (setup syntax): `auth` (oturum, profil, hazır bekleme), `cart` (tek restorana bağlı sepet, kupon, tutar hesabı),
  `favorites` (iyimser güncelleme), `catalog` (SSR önbelleği), `ui` (modal/çekmece/toast/onay), `address`, `orders`.
- **Servis katmanı:** store'lar yalnızca `Backend` arayüzünü bilir; Firebase ve demo uygulamaları değiştirilebilir.
- **Filtre durumu URL'de** (`?siralama=rating&mutfak=burger,pizza&sayfa=2`) — paylaşılabilir, geri tuşu çalışır, SSR doğru render eder.
- **Form doğrulaması:** giriş, kayıt, şifre sıfırlama, adres, ödeme (Luhn + son kullanma tarihi + CVV), profil ve iletişim formları
  (`useFormValidation` + `utils/validators.ts`).
- **Responsive:** mobil (<768), tablet (768-1023), masaüstü (≥1024) — mobilde filtre paneli çekmeceye, hesap menüsü yatay şeride dönüşür.

## 7. Asgari gereksinim kontrolü

| Gereksinim | Asgari | Projede |
|---|---|---|
| Sayfa (`pages/`) | 15 | **34** |
| Template / Layout | 4 | **5** |
| Atom | 15 | **20** |
| Molecule | 12 | **30** |
| Organism | 8 | **30** |
| Pinia store | 5 | **7** |
| Composable | 6 | **12** |
| Route middleware | 3 | **4** |
| Dinamik / iç içe rota | 4 | **9 dinamik + iç içe `/hesap/**`** |
| Express endpoint | 12 | **23** (2 ucu filtre + sıralama + sayfalama) |
| Firebase koleksiyonu | 4 | **6** |
| Render modu | SSR 6, SSG 4, CSR 2 | **SSR 12, SSG 7, CSR 14** |
| TypeScript tip/arayüz | 12 | **57** |
| Responsive kırılım | 3 | **3** (+ `sm` ara kırılımı) |
| Form doğrulaması | 4 | **7** (giriş, kayıt, şifre sıfırlama, adres, ödeme, profil, iletişim) |
| Commit | 50 | **80+** |

**Bonus:** Vitest (24 test) · Firebase SDK'sının tembel yüklenmesi · erişilebilirlik (aria etiketleri, klavye ile ESC kapatma,
odak halkaları, `role="dialog"`, `aria-live` toast'lar).

## 8. Bilinen eksikler

- Ödeme, kurye takibi ve stok **simüle edilir** (gereksinim gereği). Sipariş durumu, sipariş anından geçen süreye göre ilerler.
- Facebook / Google ile giriş eklenmedi (yalnızca e-posta/şifre).
- Harita ("Haritada göster") ve "Konumumu bul" gerçek harita servisine bağlı değildir.
- Dil seçici (TR) yalnızca görseldir; çoklu dil (i18n) yapılmadı.
- Görseller yer tutucu SVG çizimlerdir; gerçek yemek fotoğrafı kullanılmadı (telif kuralı).
- Örnek restoran verisi İstanbul içindir; diğer şehir sayfaları aynı örnek veriyi gösterir.
- Restoran sayfasındaki "Grup siparişi başlat" bağlantıyı kopyalar; gerçek grup siparişi akışı yoktur.

## 9. Yapay zeka kullanımı

Bu proje yapay zeka kodlama ajanı (Claude) ile geliştirilmiştir. Kurallar `AGENTS.md`, kullanım günlüğü (istemler,
değerlendirme, düzeltilen hatalar) `AI-LOG.md` dosyasındadır.
