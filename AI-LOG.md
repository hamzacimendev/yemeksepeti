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
- **Çıktı:** _(sprint sonunda dolduruldu — aşağıdaki kayıtlara bakınız)_
