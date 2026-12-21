# Savunma Çalışma Notları

Savunmada hoca herhangi bir bileşeni, store'u, rotayı veya API ucunu açıklamanı ve **canlı küçük bir değişiklik** yapmanı
isteyebilir. Bu notları bir kez baştan sona oku, sonra "Canlı değişiklik alıştırmaları" bölümünü kendi bilgisayarında dene.

---

## 1. Projeyi 60 saniyede anlat

> "Yemeksepeti'nin ön yüzünü Nuxt 3 ile klonladım. İki veri kaynağı var: herkese açık katalog verisi (restoran, ürün,
> kampanya) benim yazdığım Express API'den JSON dosyalarından geliyor; kullanıcıya özel veri (sepet, adres, sipariş, favori,
> yorum) Firebase Auth ve Firestore'da. Bileşenler Atomic Design'a göre atom, molecule, organism olarak ayrıldı; layout'lar
> template katmanı. Herkese açık sayfalar SEO için SSR, yasal metinler build sırasında SSG, hesap ve ödeme gibi kişisel
> sayfalar CSR. Durum yönetimi Pinia ile, her şey TypeScript strict modda ve API ile ön yüz aynı tipleri paylaşıyor."

## 2. Bir isteğin yolculuğu (en sık sorulacak)

**Soru: Restoran sayfasını açtığımda ne oluyor?**

1. Tarayıcı `/restoran/pizzamia-sisli` ister. `nuxt.config.ts → routeRules` bu rota için `ssr: true` der → sayfa **sunucuda** render edilir.
2. `pages/restoran/[slug].vue` çalışır: `useRestaurantDetail(slug)` composable'ı → `useAsyncData` → `apiFetch` → Express'e
   `GET /api/restaurants/pizzamia-sisli` ve `/menu` istekleri **paralel** atılır (`Promise.all`).
3. Express (`server-api/src/routes/restaurants.ts`) JSON'dan restoranı bulur; yoksa `notFound()` → 404 gövdesi.
4. Sayfa 404 alırsa `createError({ statusCode: 404, fatal: true })` → `error.vue` gösterilir.
5. HTML + veri (payload) tarayıcıya gider; Vue **hidrasyon** yapar (aynı veriyle tekrar istek atmaz).
6. Kullanıcı ürüne tıklar → `MenuItemCard` (molecule) yalnızca `select` olayı yayar → `RestaurantMenu` (organism) →
   `useCart().select()` → seçenek varsa `ui.openProduct()` ile modal açılır, yoksa sepete eklenir.

**Soru: Sepete ekleyince veri nereye gidiyor?**
`stores/cart.ts → addItem()` → `touch()` → `persist()`: her zaman `localStorage`'a, kullanıcı giriş yapmışsa ayrıca
`useBackend().saveCart()` ile Firestore `carts/{uid}` belgesine. Giriş yapınca `02.session.client.ts` içindeki `watch`
yerel sepet doluysa buluta yazar, boşsa buluttakini yükler.

## 3. Render modları — "neden?" soruları

| Soru | Cevap |
|---|---|
| Neden ana sayfa SSR? | Arama motorları içeriği HTML'de görmeli; içerik (restoranlar, kampanyalar) sık değişir, build'de sabitlenemez. |
| Neden SSS SSG? | İçerik nadiren değişir; build sırasında HTML üretilir, sunucu hiç çalışmadan CDN'den servis edilebilir. `nuxt build` çıktısında "Prerendering 7 routes" görülür. |
| Neden ödeme CSR? | Kişisel veri, giriş şart, SEO gereksiz; Firebase Auth zaten yalnızca tarayıcıda çalışıyor. |
| Nerede tanımlı? | `nuxt.config.ts` → `routeRules`. Sayfa dosyasının içinde değil. |
| Hidrasyon uyuşmazlığı nedir, nasıl önledin? | Sunucunun ürettiği HTML ile istemcinin ilk render'ı farklıysa olur. Sunucu localStorage'ı ve oturumu bilemez; bu yüzden sepet ve oturum `onNuxtReady` ile hidrasyon bittikten sonra yükleniyor, oturuma bağlı header kısmı `<ClientOnly>` içinde. (AI-LOG Kayıt 7) |

## 4. Atomic Design — kurallar ve örnekler

| Katman | Kural | Örnek |
|---|---|---|
| Atom | Tek sorumlu, store/API yok | `atoms/Price.vue` yalnızca `value` ve `oldValue` alır, TL biçiminde yazar |
| Molecule | Yalnızca prop/emit | `molecules/QuantitySelector.vue` → `v-model` ile sayı, `remove` olayı |
| Organism | Store/composable kullanabilir | `organisms/CartPanel.vue` → `useCartStore()` |
| Template | Yalnızca iskelet + slot | `layouts/checkout.vue` → `#steps` slot'u + varsayılan slot |
| Page | Veri çeker, organism'leri birleştirir | `pages/index.vue` → `useRestaurantList` + `OrganismsRestaurantGrid` |

**Soru: `RestaurantCard` favori butonunu nasıl biliyor, store kullanmıyor mu?**
Hayır. `favorite` prop'u ve `toggleFavorite` olayı var. Store'a erişen `RestaurantGrid` (organism): `favorites.isFavorite(r.id)`'yi prop olarak geçer, olayı dinleyip `favorites.toggle()` çağırır.

**Soru: Nuxt bileşen adları nereden geliyor?** Klasör adı önek olur: `components/atoms/Button.vue` → `<AtomsButton>`. Auto-import.

## 5. Pinia

- **Setup store** sözdizimi: `defineStore('cart', () => { const cart = ref(...); const totals = computed(...); function addItem() {} return {...} })`.
  `ref` = state, `computed` = getter, fonksiyon = action.
- **cart:** sepet tek restorana bağlı. Farklı restorandan ürün eklenince `useCart` → `ui.confirm()` (Promise döndüren onay penceresi) sorar.
- **favorites:** **iyimser güncelleme** — arayüz hemen değişir, Firebase hata verirse eski liste geri yüklenir.
- **ui:** hangi modalın/çekmecenin açık olduğu, toast'lar. Modallar tek yerde (`GlobalOverlays`) bağlı, her sayfa `ui.openModal('address')` ile açar.
- **catalog:** mutfak, marka, şehir listeleri. `app.vue` içinde `callOnce` ile SSR'da bir kez yüklenir; durum istemciye aktarılır.

## 6. Composable'lar

| Composable | Ne yapar |
|---|---|
| `useApi` | `apiFetch<T>()` tipli `$fetch` sarmalayıcısı; SSR'da sunucu adresini, tarayıcıda herkese açık adresi kullanır; `apiErrorInfo()` hata gövdesini çözer |
| `useRestaurantFilters` | Filtre durumunu **URL sorgusunda** tutar (`?siralama=rating&mutfak=burger`) — paylaşılabilir, geri tuşu çalışır, SSR doğru içerikle render eder |
| `useFormValidation` | `values`, `errors`, `touch`, `validateAll`; hata yalnızca alana dokunulunca ya da gönderimde görünür |
| `useDebounce` | Arama kutusu: her tuşta değil, yazmayı bırakınca 250 ms sonra istek |
| `useAuth` | Giriş/kayıt; Firebase hata kodlarını Türkçe mesaja çevirir (`auth/invalid-credential` → "E-posta adresi veya şifre hatalı.") |
| `useCart` | Seçenek varsa modal, farklı restoran onayı, siparişi tekrarla |

## 7. Middleware

| Dosya | Ne yapar | Nerede |
|---|---|---|
| `auth.ts` | Oturum hazır olana kadar bekler (`waitUntilReady`), giriş yoksa `/giris?redirect=...` | `/hesap/**`, `/odeme`, `/siparis-onay/**` |
| `guest.ts` | Giriş yapılmışsa `/hesap`'a yönlendirir | `/giris`, `/kayit`, `/sifremi-unuttum` |
| `cart-not-empty.ts` | Sepet boşsa ana sayfaya, minimum tutar yoksa restorana döner | `/odeme` |
| `close-overlays.global.ts` | Her sayfa değişiminde arama panelini ve çekmeceleri kapatır | global |

**Soru: `/hesap/adresler` alt sayfasında middleware nerede?** Üst rota `pages/hesap.vue` içinde `definePageMeta({ middleware: 'auth', layout: 'account' })`. İç içe rotalarda üst rotanın meta'sı alt rotalara da uygulanır; alt sayfa `<NuxtPage />` içinde render edilir.

## 8. Express API

- `app.ts`: CORS → istek günlüğü → router'lar → `notFoundHandler` (404) → `errorHandler` (400/404/500).
- `lib/query.ts`: `qNumber`, `qEnum`, `qBool`, `qPagination` — hatalı parametrede `badRequest()` fırlatır, böylece **her uç aynı hata mesajını** üretir.
- `lib/http.ts → paginated()`: `meta: { page, limit, total, totalPages, hasNext, hasPrev }`.
- Express 5 olduğu için async hatalar otomatik olarak hata ara katmanına düşer.
- Arama Türkçe karakterden bağımsız: `normalize("Döner") === "doner"`.

## 9. Firebase

- `plugins/01.firebase.client.ts` — **`.client.ts`** soneki: yalnızca tarayıcıda çalışır. Yapılandırma `useRuntimeConfig().public` (→ `.env`).
- Yapılandırma yoksa `LocalBackend` (demo). İkisi de `services/backend.ts → Backend` arayüzünü uygular → **Strateji / Adapter deseni**.
- Güvenlik kuralı örneği: `match /orders/{id} { allow read: if resource.data.userId == request.auth.uid; }`
  Sipariş güncellenirken yalnızca `reviewed` alanı değişebilir: `diff(...).affectedKeys().hasOnly(['reviewed'])`.

## 10. TypeScript

- `strict: true`, ESLint'te `no-explicit-any: error`.
- `types/` hem Express hem Nuxt tarafından içe aktarılır → API'nin döndürdüğü ile ön yüzün beklediği aynı tip.
- Generic: `apiFetch<ApiResponse<Restaurant>>(...)`, `RadioGroup.vue` içinde `<script setup lang="ts" generic="T extends string">`.

---

## 11. Olası sorular ve kısa cevaplar

1. **`useAsyncData` ile `$fetch` farkı?** `$fetch` sadece istek atar; `useAsyncData` SSR'da sunucuda çalışıp sonucu payload ile istemciye aktarır, böylece istemci aynı isteği tekrar atmaz; `pending`, `error`, `refresh` verir.
2. **Yükleme / hata / boş durum nerede?** `RestaurantGrid`: `pending` → `RestaurantCardSkeleton`, `error` → `ErrorState` (Tekrar dene), boş → `EmptyState` (Filtreleri temizle).
3. **Sayfalama nasıl çalışıyor?** `Pagination` molecule `change` yayar → sayfa `update({ page })` → URL `?sayfa=2` → `apiQuery` değişir → `useAsyncData`'nın `watch`'ı yeniden ister → API `page=2&limit=12`.
4. **Kart numarası nasıl doğrulanıyor?** Luhn algoritması (`utils/validators.ts → cardNumber`): sağdan her ikinci rakam iki katına çıkarılır, 9'dan büyükse 9 çıkarılır, toplam 10'a bölünmeli. Test: `4242 4242 4242 4242`.
5. **Sipariş durumu nasıl değişiyor?** Gerçek kurye yok; `utils/order.ts → simulatedStatus` sipariş anından geçen dakikaya göre: <2 alındı, <10 hazırlanıyor, <25 yolda, sonra teslim edildi.
6. **Neden Tailwind?** Hedef sitenin renk/boşluk ölçülerini `tailwind.config.ts` token'larına koyup tutarlı kullanmak için (ana renk `#EA004B` ekran görüntüsünden piksel örneklemesiyle ölçüldü).
7. **Yapay zekayı nasıl kullandın?** AGENTS.md ile kural koydum, her büyük özellikte önce plan yazdırdım, her parçayı typecheck/test/tarayıcı testiyle doğruladım; ajanın hatalarını AI-LOG'a yazdım (logo hatası, hidrasyon, tip döngüsü).

---

## 12. Canlı değişiklik alıştırmaları (mutlaka dene)

Her birini `npm run api` + `npm run dev` açıkken yap, tarayıcıda sonucu gör, sonra `git checkout .` ile geri al.

1. **Ana rengi değiştir:** `tailwind.config.ts → colors.brand.DEFAULT` değerini `'#0070F3'` yap → tüm butonlar maviye döner.
2. **Sayfa başına restoran sayısı:** `composables/useRestaurantFilters.ts` içinde `limit: 12` → `limit: 6`. Ana sayfada sayfalama artar.
3. **Yeni sıralama seçeneği ekle (API + ön yüz):**
   - `types/api.ts → RestaurantSort` tipine `| 'min_basket'` ekle.
   - `server-api/src/routes/restaurants.ts → SORTS` dizisine ve `sortRestaurants` içine
     `case 'min_basket': return copy.sort((a, b) => a.minBasket - b.minBasket)` ekle.
   - `organisms/FilterSidebar.vue → sortOptions` dizisine `{ label: 'Min. Sepet Tutarı', value: 'min_basket' }` ekle.
   - `composables/useRestaurantFilters.ts → SORTS` dizisine ekle. API'yi yeniden başlat.
4. **Yeni atom:** `components/atoms/NewBadge.vue` oluştur, `RestaurantCard.vue` içinde `<AtomsNewBadge />` olarak kullan.
5. **Minimum şifre uzunluğu:** `utils/validators.ts → password` içinde `v.length >= 6` → `>= 8`; kayıt formunda hata mesajı değişir. (`npm run test` bir testi kırar — testi de güncelle.)
6. **Yeni API ucu:** `server-api/src/routes/catalog.ts` içine
   `catalogRouter.get('/stats', (_req, res) => ok(res, { restaurants: db.restaurants.length, products: db.products.length }))`
   ekle, tarayıcıda `http://localhost:3001/api/stats` aç.
7. **Middleware'i kaldırıp etkisini göster:** `pages/odeme.vue` içinde `middleware: ['auth', 'cart-not-empty']` → `['auth']`; boş sepetle `/odeme`'ye gidilebildiğini göster, geri al.
