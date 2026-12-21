# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu projede yapay zeka araçları **açık ve belgeli** biçimde kullanıldı. Her kayıtta: kullanılan araç, verilen istem (prompt),
üretilen çıktının değerlendirmesi ve elle / yeniden yönlendirilerek yapılan düzeltmeler yer alır.

**Kullanılan araçlar**

| Araç | Kullanım amacı |
|---|---|
| Claude (Anthropic) — sohbet + kodlama ajanı | Yol haritası, ekran görüntüsü analizi, kod üretimi, test, commit |
| Tarayıcı geliştirici araçları | Hedef sitenin ekran görüntüleri, mobil görünüm kontrolü |

**Çalışma yöntemi:** "Plan önce, kod sonra." Her sprint için önce ajana plan yazdırıldı, plan gözden geçirildi, ardından
kod üretildi. Ajanın ürettiği her parça çalıştırılıp test edildikten sonra küçük commit'ler hâlinde repoya alındı.

---

## Kayıt 1 — Gereksinim analizi ve yol haritası

- **Araç:** Claude (sohbet)
- **İstem (özet):** "Elimde böyle bir proje gereksinimi var [proje_gereksinimleri.pdf metni]. Tüm işlemleri seninle yapmak istiyorum ama
  önce birlikte yol haritası hazırlayalım, ardından kaliteli promptlar üretip sırasıyla işe koyulalım."
- **Çıktı:** 13 aşamalı yol haritası; her aşamanın çıktısı ve tahmini commit sayısı; Firebase için Emulator / `.env` önerisi;
  hedef site, bireysel/grup çalışma, teslim tarihi, stil yaklaşımı soruları.
- **Değerlendirme:** Yol haritası belgedeki tüm sayısal alt sınırları (15 sayfa, 15 atom, 50 commit…) kapsıyordu.
  Teslim süresi kısa olduğu için aşamalar 6 sprinte indirildi.
- **Benim kararlarım:** Hedef site **yemeksepeti.com**, bireysel çalışma, stil için **Tailwind CSS** (birebir ölçü yakalamak için).

## Kayıt 2 — Yemek platformunu e-ticaret kavramlarına eşleme

- **Araç:** Claude (sohbet)
- **İstem (özet):** "Hedef sitemiz yemeksepeti.com olacak. Hangisi gerçek bir klon olacaksa o stil yaklaşımını yapalım."
- **Çıktı:** Belgedeki kavramların Yemeksepeti karşılıkları:

  | Belgedeki kavram | Projedeki karşılığı |
  |---|---|
  | Kategori | Mutfak (`/mutfak/[slug]`) |
  | Marka / mağaza | Zincir marka (`/marka/[slug]`) ve restoran / mağaza (`/restoran/[slug]`) |
  | Ürün detay (varyant) | Menü ürünü + seçenek grupları (porsiyon, lavaş, içecek) |
  | Kampanya | `/kampanyalar`, `/kampanya/[slug]` |

- **Değerlendirme:** Yemeksepeti klasik e-ticaret değil; "varyant" yerine "seçenek grubu (zorunlu / isteğe bağlı)" modeli
  sitenin gerçek davranışına daha uygun. Bu eşleme hocaya site onayı alırken de gösterilecek.

## Kayıt 3 — Ekran görüntülerinden tasarım envanteri

- **Araç:** Claude (görsel analiz)
- **İstem (özet):** 71 ekran görüntüsü (giriş öncesi + giriş sonrası) yüklendi: "Bunlara göre birebir klon yapalım. Proje gerçek bir
  uygulama gibi işleyecek."
- **Çıktı:** Sayfa ve pencere envanteri (ana sayfa = restoran listesi + sol filtre paneli, Gel Al, Y-Market, Marketler,
  restoran sayfası + sağda sepet kutusu, ürün seçenek modalı, arama açılır paneli, adres seçim modalı, giriş modalı,
  hesap menüsü, önceki siparişler, sipariş detayı, favoriler, ödeme sayfası, SSS). Renkler piksel örneklemesiyle ölçüldü:
  ana renk `#EA004B`, açık pembe `#FDF2F5`, gri zemin `#F7F7F7`, metin `#333333`.
- **Değerlendirme:** Ekran görüntülerinde kişisel bilgiler (ad, e-posta, telefon, adres, kart son haneleri) vardı;
  bunlar projeye **aktarılmadı**, tüm veriler kurgusal üretildi.

## Kayıt 4 — S1: İskelet, tipler ve veri katmanı

- **Araç:** Claude (kodlama ajanı)
- **İstem:**
  > **Rol:** Kıdemli Nuxt 3 / TypeScript geliştiricisisin. Yemeksepeti.com'un ön yüzünü eğitim amaçlı klonlayan bir dönem projesinin temelini kuruyorsun.
  > **Görev:** 1) Nuxt 3, `typescript.strict`, Pinia, Tailwind, ESLint; Atomic Design klasörleri. 2) Tailwind token'ları: Yemeksepeti pembe ana rengi,
  > nötr griler, köşe yarıçapları, gölgeler, 3 kırılım. 3) `types/` altında en az 12 tip. 4) `server-api/`: Express + TypeScript (port 3001),
  > json-server yok; özgün örnek veri: 100+ ürün, 10+ mutfak, 20+ restoran, 8 zincir marka. 5) En az 12 GET ucu, tutarlı hata gövdesi,
  > 400/404/500, CORS. 6) AGENTS.md, AI-LOG.md, README, .env.example. 7) `npm run api` ve `npm run dev` ile iki adımda ayağa kalksın.
  > **Kurallar:** Açık `any` yok, Options API yok, her mantıksal parça ayrı commit, her commit'ten önce çalıştır ve doğrula.
- **Çıktı:** Nuxt 3.21 + TS strict iskeleti, Tailwind token'ları, `types/` altında tipler, deterministik veri üreticisi
  (`generate-data.ts`: 303 ürün, 35 restoran, 18 mutfak, 8 marka), 23 uçlu Express API, AGENTS.md / AI-LOG.md / .env.example.
- **Doğrulama:** Tüm uçlar `curl` ile tek tek denendi; hata senaryoları (`sort=foo`, `page=99`, `limit=500`, `minPrice>maxPrice`,
  olmayan slug, olmayan uç) 400/404 ve tutarlı gövde döndürdü; CORS başlığı kontrol edildi.
- **Ajanın yaptığı hata ve düzeltme:** API için `tsc` çalıştırıldığında `Property 'logo' does not exist on type 'BrandSeed'`
  hatası çıktı. Üretici betik, zincir markaya ait restoranların logosunu tohum (seed) nesnesinden okumaya çalışıyordu;
  sonuçta **zincir şubelerin logo alanı boş** kalıyordu. Yol, marka slug'ından üretilecek şekilde düzeltildi ve veri yeniden
  üretildi (commit: `fix(seed): zincir marka şubelerinde eksik kalan logo yolunu düzelt`).
  → Ders: tip kontrolü yalnızca ön yüzde değil, betiklerde de çalıştırılmalı.
- **Karar:** `types/` klasörü hem Express hem Nuxt tarafından içe aktarılıyor; API'nin döndürdüğü şekil ile ön yüzün beklediği
  şekil aynı tipten geliyor (uçtan uca tip güvenliği).

## Kayıt 5 — S2: Atomic Design bileşen kütüphanesi

- **Araç:** Claude (kodlama ajanı)
- **İstem (özet):** "AGENTS.md'deki katman kurallarına uyarak en az 15 atom, 12 molecule, 8 organism ve 4 layout yaz. Atom ve
  molecule'lerde store/API çağrısı olmasın, yalnızca prop/emit/v-model. Görünüm ekran görüntülerindeki ölçülere uysun."
- **Plan (ajana önce yazdırıldı):** Bileşen listesi katmanlara göre çıkarıldı; ikonun bir atom olduğu ve diğer atomların ikon
  kullanabileceği kararı AGENTS.md'ye yazıldı. Aynı katman içinde birleşime (molecule içinde molecule) izin verildi.
- **Çıktı:** 20 atom, 30 molecule, 30 organism, 5 layout.
- **Ajanın yaptığı hatalar ve düzeltmeler:**
  1. `Icon.vue` içinde `export type IconName = keyof typeof paths` yazılmıştı; `<script setup>` içindeki yerel bir sabite
     modül düzeyinde tip olarak başvurulamaz. İkon yolları `utils/icons.ts` dosyasına taşındı.
  2. `RegisterForm.vue` içinde "şifre tekrar" kuralı form değerlerine kendi tanımı içinde başvurduğu için
     `TS7022: 'values' implicitly has type 'any'` hatası verdi. Döngüsel çıkarım bir ara fonksiyonla kırıldı.
  3. `useApi` sorgu tipi sayı dizisini (`priceLevel=[1,2]`) kabul etmiyordu; tip genişletildi.
- **Doğrulama:** Her parti sonrası `nuxt typecheck` çalıştırıldı. Katman kuralı otomatik kontrol edildi:
  `grep -lE "use[A-Z]\w*Store|apiFetch" components/atoms components/molecules` → boş.

## Kayıt 6 — S3: Store'lar, composable'lar, servis katmanı ve middleware

- **İstem (özet):** "auth, cart, favorites, catalog, ui store'larını; useAuth, useCart, useProducts, useDebounce,
  useFormValidation, useToast composable'larını; auth, guest, cart-not-empty middleware'lerini yaz. Firebase yapılandırılmamışsa
  da proje npm install sonrası çalışsın."
- **Kararım:** Değerlendirmede "temiz kurulumdan sonra çalışmıyorsa not en fazla 50" kuralı olduğu için, Firebase ile aynı
  arayüzü (`services/backend.ts`) uygulayan bir **demo servisi** (localStorage) istendi. Store'lar yalnızca arayüzü bilir.
- **Doğrulama:** Firebase SDK fonksiyonlarının (`getAuth`, `signInWithEmailAndPassword`, `connectFirestoreEmulator` …) gerçekten
  kurulu sürümde var olduğu `node_modules/@firebase/*/dist/*.d.ts` içinde tek tek kontrol edildi (uydurma API riski).

## Kayıt 7 — SSR hidrasyon uyuşmazlıkları (en öğretici hata)

- **Belirti:** Uçtan uca tarayıcı testinde giriş yaptıktan sonra SSR sayfası yenilenince konsolda
  `Hydration text content mismatch — rendered on server: "Yeni Adres Adresinizi seçin", expected on client: "Ev, Örnek Sokak…"`.
- **Neden:** Sunucu oturumu bilmez; istemci ise localStorage'daki sepeti ve oturumu hidrasyon **bitmeden** yüklüyordu.
  İlk deneme `app:mounted` kancasıydı ama yetmedi: `app.vue` içinde `await callOnce(...)` olduğu için kök bileşen asenkron,
  yani Suspense ile hidrasyon `app:mounted`'dan **sonra** bitiyor.
- **Çözüm:** `plugins/02.session.client.ts` içinde SSR sayfalarında `onNuxtReady` kullanıldı; CSR (ssr:false) sayfalarda hidrasyon
  olmadığı için oturum hemen başlatılıyor (yoksa `auth` middleware'i oturumu sonsuza kadar bekleyecekti).
  Ayrıca katalog verisi (footer, filtre paneli) bileşen sırası yüzünden SSR'da boş render olabiliyordu; `app.vue` içinde
  `callOnce` ile render öncesine alındı.
- **Sonuç:** Testte konsol temiz.

## Kayıt 8 — S4: Ödeme akışı (plan önce, kod sonra)

- **İstem (özet):** "Ödeme için önce plan yaz: adımlar, her adımın doğrulaması, middleware, siparişin Firestore şeması.
  Planı onaylarsam kodla."
- **Plan:** 1) Teslimat adresi (kayıtlı adres seçimi / yeni adres modalı, kuryeye not, temassız teslimat) → 2) Teslimat seçenekleri
  (standart / ileri tarihli gün-saat) → 3) Ödeme (kişisel bilgiler, ödeme yöntemi, kart formu, koşul onayı). Middleware: `auth` +
  `cart-not-empty`. Kartın yalnızca son 4 hanesi saklanır.
- **Benim düzeltmem:** İlk planda ödeme yöntemi seçimi ilk adımdaydı; hedef sitedeki sıraya (adres → teslimat → ödeme) göre değiştirildi.
- **Ajanın yaptığı hata:** Kart formu `const card = useFormValidation(...)` olarak tanımlanıp şablonda `card.errors.number`
  kullanılmıştı; iç içe `computed` şablonda açılmadığı için tip hatası verdi. Değerler yapısal olarak ayrıştırıldı (destructure).
- **Doğrulama:** Luhn algoritması birim testiyle (`4242…4242` geçerli, `…4241` geçersiz) ve tarayıcı testinde doğrulandı.

## Kayıt 9 — Uçtan uca tarayıcı testi (Playwright)

- **İstem (özet):** "Gerçek bir kullanıcı gibi tüm akışı tarayıcıda dene ve konsol hatalarını raporla."
- **Senaryo (16 adım):** ana sayfa → sıralama filtresi (URL'ye yansıyor mu) → giriş → restoran → seçenekli ürün (zorunlu seçim
  uyarısı) → seçeneksiz ürün → sepet → ödeme adım 1-2 → geçersiz kart (Luhn hatası) → sipariş → siparişlerim → sipariş detayı →
  adres ekleme (boş form hataları) → favori → arama paneli → çıkış → giriş korumalı sayfa yönlendirmesi.
- **Bulunan sorunlar:** hidrasyon (Kayıt 7), `<Transition>` içinde tek kök elemanı olmayan sayfalar için Vue uyarısı (sayfa
  geçiş animasyonu kaldırıldı), `onMounted(async)` içinde kaydedilen `onBeforeUnmount` uyarısı (kanca setup düzeyine taşındı).
- **Not:** Bir adım testin kendi hatasıydı (koşul onay etiketindeki bağlantıya tıklıyordu); uygulama değil test düzeltildi.

## Kayıt 10 — Görsel karşılaştırma ve responsive kontrol

- **Yöntem:** Ajanın aldığı ekran görüntüleri, hedef sitenin ekran görüntüleriyle yan yana karşılaştırıldı.
- **Düzeltilenler:** onay kutularının yuvarlak görünmesi (köşe yarıçapı), filtre panelinde `fieldset`'in varsayılan
  `min-width: min-content` değeri yüzünden taşan arama kutusu, sepet butonundaki uzun metnin taşması, arama kutusunda
  çift odak çerçevesi.
- **Responsive:** iPhone 13 ve 820 px tablet görünümünde ana sayfa, restoran ve hesap sayfalarında yatay taşma 0 px ölçüldü.

## Kayıt 11 — Build, generate ve performans

- `nuxt build` ve `nuxt generate` hatasız tamamlandı; 7 statik sayfa build sırasında prerender edildi.
- Vite "500 kB üzeri parça" uyarısı verdi. İnceleme: Firestore SDK'sı (~590 kB) ana pakete giriyordu. Firebase eklentisi
  dinamik `import()` kullanacak şekilde yeniden yazıldı; SDK artık yalnızca `.env`'de Firebase yapılandırması varsa indiriliyor.

## Kayıt 12 — Test ve lint

- **Vitest:** 24 test — doğrulama kuralları (e-posta, telefon, şifre, Luhn, son kullanma tarihi), sepet tutarı / kupon / satır
  anahtarı, fiyat biçimi, sipariş durumu simülasyonu ve Express API entegrasyon testleri (rastgele portta gerçek sunucu).
- **ESLint:** `@typescript-eslint/no-explicit-any: error`. İlk çalıştırmada 2 hata (`no-dynamic-delete`) çıktı; düzeltilirken
  filtre composable'ının yönetmediği URL parametrelerini (ör. arama `?q=`) silme hatası da fark edilip giderildi.

## Kayıt 13 — Yapay zekanın yetersiz kaldığı / benim üstlendiğim noktalar

- **Gizli anahtarlar:** Kurallar gereği Firebase anahtarları ajana verilmedi. Bu yüzden ajan Firebase servisini gerçek bir projeye
  karşı çalıştıramadı; yalnızca tip düzeyinde ve demo servisiyle doğrulayabildi. Gerçek proje bağlantısı ve `npm run seed:firebase`
  tarafımdan yapılacak (README §2).
- **Görseller:** Telif kuralı nedeniyle gerçek yemek fotoğrafı yok; ajan emoji tabanlı SVG yer tutucular üretti. Bu, görsel
  benzerliği bir miktar düşürüyor.
- **Ajan bazen fazla iyimser:** İlk hidrasyon çözümü (`app:mounted`) "çalışır" diye önerildi ama testte çalışmadığı görüldü.
  Ajanın "düzeldi" demesi değil, testin geçmesi esas alındı.
- **Savunma hazırlığı:** Her sprint sonunda ajandan "nasıl çalışıyor" özeti ve olası savunma soruları istendi (`docs/SAVUNMA.md`).
