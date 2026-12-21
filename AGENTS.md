# AGENTS.md — Yapay Zeka Ajanı Kural Dosyası

Bu dosya, bu repoda çalışan her yapay zeka kodlama ajanı (Claude, Cursor, Copilot, Codex…) için bağlayıcı kurallardır.
Ajan, her göreve başlamadan önce bu dosyayı okumalı; kurallarla çelişen bir istek gelirse önce bunu belirtmelidir.

## 1. Proje özeti

Yemeksepeti.com'un ön yüzünün **eğitim amaçlı** klonu. Yayımlanmaz, ticari kullanılmaz.
Gerçek logo, fotoğraf ve metin kopyalanmaz; hedef sitenin API'lerine istek atılmaz (scraping yasak).

## 2. Teknoloji yığını

| Katman | Teknoloji | Not |
|---|---|---|
| Framework | Nuxt 3 (Vue 3) | Dosya tabanlı rota, `routeRules` ile sayfa bazlı render |
| Dil | TypeScript | `strict: true` |
| Durum | Pinia | `stores/` altında setup store sözdizimi |
| Stil | Tailwind CSS 3 | Token'lar `tailwind.config.ts` içinde |
| Katalog verisi | Express 5 + yerel JSON | `server-api/` — port 3001, json-server **yasak** |
| Kullanıcı verisi | Firebase Auth + Firestore | `plugins/firebase.client.ts`, yapılandırma `.env` |
| Test | Vitest | `tests/` |

## 3. Atomic Design kuralları (en önemli bölüm)

| Katman | Klasör | Kural |
|---|---|---|
| Atom | `components/atoms/` | Tek sorumlu, en küçük parça. **Başka bileşen içe aktarmaz** (yalnızca `AtomIcon` hariç tutulabilir — ikon bir atomdur ve atomlar ikon kullanabilir). Store, composable veya API çağrısı **yok**. |
| Molecule | `components/molecules/` | Atomların birleşimi. Yalnızca **prop / emit / v-model** ile çalışır. Store'a, `$fetch`'e, Firebase'e **erişmez**. Saf yardımcılar (`utils/`) serbesttir. |
| Organism | `components/organisms/` | Bağımsız arayüz bölümü. Composable ve store kullanabilir. Molecule ve atom içe aktarabilir. |
| Template | `layouts/` | Yalnızca iskelet ve `<slot />`. Veri çekmez. Layout içinde organism kullanılabilir (Header, Footer). |
| Page | `pages/` | Rotaya karşılık gelir. Veriyi `useAsyncData` / `useFetch` (veya bunları saran composable'lar) ile çeker, organism'leri bir araya getirir. |

**Bağımlılık yönü yalnızca yukarı doğrudur.** Atom → molecule, molecule → organism içe aktaramaz.
Aynı katman içinde birleştirme serbesttir (ör. `MoleculesCartLine` içinde `MoleculesQuantitySelector`); yasak olan yalnızca alt katmanın üst katmanı içe aktarmasıdır.
Yeni bileşen eklerken önce hangi katmana ait olduğuna karar ver; emin değilsen daha alt katmanı seç ve veriyi prop ile ver.

## 4. İsimlendirme

- Bileşen dosyaları PascalCase ve katman önekli **değil**; Nuxt otomatik olarak klasör adını önek yapar:
  `components/atoms/Button.vue` → `<AtomsButton />`, `components/organisms/Header.vue` → `<OrganismsHeader />`.
- Composable: `useXxx.ts`, tek bir `export function useXxx()`.
- Store: `stores/xxx.ts`, `export const useXxxStore = defineStore('xxx', () => { ... })`.
- Middleware: kebab-case (`cart-not-empty.ts`).
- Rotalar Türkçe ve kebab-case: `/restoran/[slug]`, `/hesap/siparisler/[id]`.
- Değişken ve fonksiyon adları İngilizce, arayüz metinleri Türkçe.
- Commit mesajları: Conventional Commits + Türkçe açıklama (`feat(cart): sepete ürün ekleme akışını ekle`).

## 5. TypeScript kuralları

- `any` **yasak** (açık ya da örtük). Bilinmeyen veri için `unknown` + daraltma kullan.
- Tüm paylaşılan tipler `types/` altında; bileşen içinde yerel `interface Props` serbest.
- Props `defineProps<Props>()` ile, emit'ler `defineEmits<{ ... }>()` ile tiplenir.
- API çağrıları `ApiResponse<T>` / `PaginatedResponse<T>` ile tiplenir. Express tarafı da aynı tipleri `types/` klasöründen içe aktarır.
- Non-null assertion (`!`) yalnızca gerçekten imkânsız durumda ve yorumla birlikte.

## 6. Vue / Nuxt kuralları

- Yalnızca `<script setup lang="ts">` — **Options API yasak**.
- Render modu `nuxt.config.ts > routeRules` içinde tanımlanır; sayfa içinde değiştirilmez.
- Herkese açık her sayfada `useSeoMeta` (title, description, ogTitle, ogDescription).
- Veri çeken her sayfada yükleme (skeleton), hata ve boş durum ekranı **zorunlu**.
- SSR sayfalarında hidrasyon uyuşmazlığına yol açacak kod yazma: `Date.now()`, `Math.random()`, `window`, `localStorage` yalnızca `onMounted` içinde ya da `<ClientOnly>` altında.
- Firebase yalnızca istemcide (`*.client.ts` eklentisi) başlatılır.

## 7. Veri katmanı

- **Katalog** (restoran, mutfak, marka, ürün, kampanya, banner, arama) → Express API (`useApi` composable'ı üzerinden).
- **Kullanıcıya özel** (profil, sepet, favori, adres, sipariş, yorum) → Firebase (`services/` altındaki servis üzerinden). Firebase yapılandırılmamışsa aynı arayüzü uygulayan yerel (localStorage) servis devreye girer.
- Firestore güvenlik kuralları `firestore.rules` içinde: kullanıcı yalnızca kendi verisine erişir.

## 8. Yapılmaması gerekenler

- ❌ API anahtarı, Firebase yapılandırması veya kişisel veri koda / commit'e / ajan bağlamına koymak (`.env` kullan).
- ❌ Hedef sitenin logosunu, fotoğraflarını, metinlerini kopyalamak; gerçek restoran / marka adı kullanmak.
- ❌ `json-server` vb. hazır sahte API araçları.
- ❌ Options API, `any`, `// @ts-ignore`.
- ❌ Molecule veya atom içinde store / `$fetch` / Firebase kullanmak.
- ❌ Çalıştırılıp doğrulanmamış kodu commit etmek.
- ❌ Tek seferde devasa commit; her mantıksal parça ayrı commit.
- ❌ Uydurma paket veya API kullanmak — emin değilsen paketin dokümantasyonunu kontrol et.

## 9. Doğrulama komutları

```bash
npm run api        # Express API (3001)
npm run dev        # Nuxt (3000)
npm run typecheck  # vue-tsc
npm run lint
npm run test       # Vitest
npm run build && npm run generate
```

Her görev sonunda ajan `AI-LOG.md` dosyasına bir kayıt ekler.
