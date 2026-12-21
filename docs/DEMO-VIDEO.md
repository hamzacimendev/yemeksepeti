# Demo Videosu Senaryosu (3-5 dakika)

**Hazırlık:** İki tarayıcı penceresini yan yana aç — solda yemeksepeti.com, sağda `http://localhost:3000`.
`npm run api` ve `npm run dev` açık olsun. Ekran kaydı: Windows'ta **Win + G** (Xbox Game Bar) veya OBS.
Kayıt sırasında gerçek sitede kişisel bilgilerinin görünmediği bir sayfa kullan.

| Süre | Ekran | Söyleyeceğin |
|---|---|---|
| 0:00–0:20 | İki site yan yana, ana sayfa | "Hedef sitem Yemeksepeti. Solda gerçek site, sağda Nuxt 3 ile yaptığım klon." |
| 0:20–0:50 | Klonda filtre: Restoran Puanı, Burger mutfağı, sayfa 2 | "Filtreler URL'de tutuluyor; bu sayfa SSR, yani filtreli hâli de sunucuda render ediliyor." Adres çubuğunu göster. |
| 0:50–1:20 | Arama kutusu: önce boş (popüler aramalar), sonra "döner" | "Arama Express API'deki öneri ucuna debounce ile istek atıyor." Enter → arama sonuçları sayfası. |
| 1:20–2:00 | Restoran sayfası (her iki sitede) → ürüne tıkla → seçenek modalı | "Zorunlu seçimleri yapmadan sepete eklenmiyor." Uyarıyı göster, seçim yap, ekle. Sağdaki sepet paneline dikkat çek. |
| 2:00–2:20 | Mini sepet çekmecesi → "Ödemeye geçin" | Giriş modalı açılır → test@ys-klon.dev ile giriş |
| 2:20–3:10 | Ödeme: adres → teslimat → ödeme | "Üç adımlı ödeme; kart numarası Luhn algoritmasıyla doğrulanıyor." Önce yanlış kart (…4241), hatayı göster, sonra 4242 4242 4242 4242. Siparişi tamamla. |
| 3:10–3:40 | Sipariş onayı → Siparişi takip et → Önceki Siparişlerim | "Sipariş Firestore'daki orders koleksiyonuna yazıldı." (Firebase bağlıysa Firebase Console'da belgeyi göster.) |
| 3:40–4:10 | Mobil görünüm: F12 → cihaz simgesi → iPhone | Filtrele butonu → mobil filtre çekmecesi, ☰ mobil menü |
| 4:10–4:30 | VS Code: `components/` klasörü, `nuxt.config.ts → routeRules` | "Atomic Design katmanları ve sayfa bazlı render modları burada." |
| 4:30–4:45 | Kapanış | "Proje 34 sayfa, 23 API ucu ve 80'den fazla commit'ten oluşuyor. Teşekkürler." |
