# Kısa Rapor — Yemeksepeti Klon

**Ders:** Web Programlama · **Öğrenci:** Hamza Çimen · **Öğretmen:** Hüseyin Savran · **Hedef site:** yemeksepeti.com · 
**Repo:** github.com/hamzacimendev/yemeksepeti

## 1. Özet

Yemeksepeti.com'un ön yüzü Nuxt 3, Vue 3 (Composition API), TypeScript (strict), Pinia ve Tailwind CSS ile yeniden geliştirildi.
Katalog verisi (35 restoran/mağaza, 303 ürün, 18 mutfak, 8 marka) Express 5 ile yazılmış 23 uçlu bir REST API'den; kullanıcıya özel
veri (profil, sepet, adres, favori, sipariş, yorum) Firebase Authentication ve Firestore'dan gelir. 34 sayfa (12 SSR, 7 SSG, 14 CSR),
5 layout, 20 atom, 30 molecule, 30 organism, 7 store, 12 composable ve 4 middleware bulunur. Proje Firebase yapılandırılmadan da
"demo modunda" uçtan uca çalışır.

## 2. Karşılaşılan zorluklar

**Hedef sitenin e-ticaret kavramlarına eşlenmesi.** Yemeksepeti klasik bir mağaza değil; "kategori" yerine mutfak, "varyant" yerine
zorunlu/isteğe bağlı seçenek grupları (lavaş, içecek, boy) var ve sepet tek restorana bağlı. Bu yüzden ürün modeli
`ProductOptionGroup` ile kuruldu, sepet farklı restorandan ürün eklenince onay isteyecek şekilde tasarlandı.

**SSR hidrasyon uyuşmazlıkları.** En zor sorun buydu. Sunucu oturumu ve localStorage'daki sepeti bilemediği için, giriş yapmış
kullanıcıda header'daki adres metni sunucu ve istemcide farklı render ediliyordu. İlk çözüm (`app:mounted`) yetmedi, çünkü
`app.vue` asenkron olduğundan hidrasyon Suspense ile daha geç bitiyor. Sonunda `onNuxtReady` kullanıldı; CSR sayfalarda ise
middleware oturumu bekleyebilsin diye oturum hemen başlatıldı. Bu, render modlarının pratikte ne anlama geldiğini en iyi öğreten kısım oldu.

**Firebase olmadan da çalışabilme.** Değerlendirmede "temiz kurulumda çalışmazsa en fazla 50" kuralı olduğu için, Firebase ile aynı
arayüzü uygulayan yerel bir servis yazıldı. Store'lar yalnızca `Backend` arayüzünü bildiği için bu, mimariyi bozmadan mümkün oldu.

**Görsel benzerlik ve telif dengesi.** Gerçek fotoğraf kullanılamadığı için emoji tabanlı SVG yer tutucular üretildi; renk, boşluk,
tipografi ve yerleşim ise ekran görüntülerinden ölçüldü (ana renk `#EA004B`, piksel örneklemesiyle).

**Zaman.** Proje kısa sürede tamamlanmak zorundaydı; bu yüzden işler 6 sprinte bölündü ve her sprint sonunda doğrulama yapıldı.

## 3. Yapay zekanın katkısı

- **Hız:** Bileşen kütüphanesi, tipler, API ve veri üreticisi gibi tekrarlı ama kurallı işleri çok hızlı üretti.
- **Ekran görüntüsü analizi:** 71 ekran görüntüsünden sayfa/pencere envanteri ve tasarım ölçüleri çıkarıldı.
- **Test ve doğrulama:** Tip kontrolü, ESLint, 24 Vitest testi ve 16 adımlı Playwright tarayıcı testi yazıp çalıştırdı; hidrasyon
  hatası ve zincir marka logolarının boş kalması gibi gerçek hataları bu testler yakaladı.
- **Dokümantasyon:** README, savunma notları ve bu raporun taslağı.

## 4. Yapay zekanın yetersiz kaldığı noktalar

- **Fazla iyimserlik:** İlk hidrasyon çözümünü "çalışır" diye önerdi; testte çalışmadığı görüldü. Ajanın beyanı değil, testin sonucu esas alındı.
- **Tip ve API ayrıntıları:** `<script setup>` içinden tip dışa aktarma, form değerlerine döngüsel başvuru (TS7022), şablonda açılmayan
  iç içe `computed` gibi hatalar yaptı; hepsi `nuxt typecheck` ile yakalanıp düzeltildi.
- **Gizli anahtar kısıtı:** Kural gereği Firebase anahtarları ajana verilmedi; bu yüzden gerçek Firebase projesine karşı test edemedi.
  Bu bağlantı ve `npm run seed:firebase` adımı tarafımdan yapıldı.
- **Görsel yargı:** Taşan metin, yuvarlak görünen onay kutusu gibi küçük görsel hataları kendisi fark etmedi; ekran görüntülerini
  hedef siteyle yan yana koyunca düzeltildi.

## 5. Sonuç

Belgedeki tüm asgari sayılar karşılandı (bkz. README §7). En önemli kazanım, render modlarının ve hidrasyonun pratikte nasıl
davrandığını ve yapay zeka çıktısının ancak test ve tip kontrolüyle güvenilir hâle geldiğini görmek oldu.
