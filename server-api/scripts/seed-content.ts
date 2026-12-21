/**
 * Örnek veri içeriği (tamamen kurgusal).
 * Restoran / marka adları uydurmadır; gerçek bir işletmeyle ilgisi yoktur.
 * generate-data.ts bu tanımlardan server-api/data/*.json dosyalarını üretir.
 */
import type { PriceLevel } from '../../types'

export interface CuisineSeed {
  slug: string
  name: string
  emoji: string
  color: string
  description: string
}

export const cuisines: CuisineSeed[] = [
  { slug: 'burger', name: 'Burger', emoji: '🍔', color: '#F6C26B', description: 'Izgara köfteli, tavuklu ve vejetaryen burgerler.' },
  { slug: 'pizza', name: 'Pizza', emoji: '🍕', color: '#F28B6B', description: 'İnce ve kalın hamur, taş fırın pizzalar.' },
  { slug: 'doner', name: 'Döner', emoji: '🌯', color: '#E9A86B', description: 'Et ve tavuk döner, dürüm ve porsiyonlar.' },
  { slug: 'kebap-turk-mutfagi', name: 'Kebap & Türk Mutfağı', emoji: '🍢', color: '#D9825B', description: 'Adana, Urfa, İskender ve ocakbaşı lezzetleri.' },
  { slug: 'tavuk', name: 'Tavuk', emoji: '🍗', color: '#F4B860', description: 'Çıtır tavuk, kanat ve tavuk menüleri.' },
  { slug: 'kofte', name: 'Köfte', emoji: '🧆', color: '#C98B5E', description: 'Izgara köfte, piyaz ve köfte ekmek.' },
  { slug: 'tost-sandvic', name: 'Tost & Sandviç', emoji: '🥪', color: '#E8C27A', description: 'Kaşarlı tost, ayvalık tostu ve sandviçler.' },
  { slug: 'cig-kofte', name: 'Çiğ Köfte', emoji: '🥙', color: '#C7573F', description: 'Etsiz çiğ köfte dürüm ve porsiyonları.' },
  { slug: 'pide-lahmacun', name: 'Pide & Lahmacun', emoji: '🫓', color: '#E0965A', description: 'Odun fırınında pide ve lahmacun.' },
  { slug: 'tatli', name: 'Tatlı', emoji: '🍰', color: '#F2A7B8', description: 'Baklava, sütlü tatlılar ve pastalar.' },
  { slug: 'ev-yemekleri', name: 'Ev Yemekleri', emoji: '🍲', color: '#E6A15C', description: 'Günlük taze pişen sulu yemekler ve çorbalar.' },
  { slug: 'dunya-mutfagi', name: 'Dünya Mutfağı', emoji: '🌮', color: '#7FC8A9', description: 'Meksika, Uzak Doğu ve İtalyan lezzetleri.' },
  { slug: 'kahve', name: 'Kahve', emoji: '☕', color: '#B08968', description: 'Filtre kahve, espresso bazlı içecekler ve atıştırmalıklar.' },
  { slug: 'balik-deniz-urunleri', name: 'Balık ve Deniz Ürünleri', emoji: '🐟', color: '#6FB1D8', description: 'Izgara balık, midye ve deniz mahsulleri.' },
  { slug: 'kahvalti-borek', name: 'Kahvaltı & Börek', emoji: '🥐', color: '#F2C879', description: 'Serpme kahvaltı, börek ve poğaça.' },
  { slug: 'dondurma', name: 'Dondurma', emoji: '🍨', color: '#A9D6E5', description: 'Maraş usulü, gelato ve dondurmalı tatlılar.' },
  { slug: 'tantuni', name: 'Tantuni', emoji: '🌯', color: '#D7734E', description: 'Mersin usulü et ve tavuk tantuni.' },
  { slug: 'pastane-firin', name: 'Pastane & Fırın', emoji: '🥖', color: '#E3B17A', description: 'Taze ekmek, kurabiye ve pastalar.' },
]

export interface BrandSeed {
  slug: string
  name: string
  color: string
  cuisine: string
  founded: number
  description: string
}

export const brands: BrandSeed[] = [
  { slug: 'burgerium', name: 'Burgerium', color: '#D35400', cuisine: 'burger', founded: 2012, description: 'Günlük çekilen dana etiyle hazırlanan el yapımı burgerler.' },
  { slug: 'pizzamia', name: 'Pizzamia', color: '#C0392B', cuisine: 'pizza', founded: 2009, description: '48 saat dinlendirilmiş hamurla taş fırın pizzalar.' },
  { slug: 'donerist', name: 'Dönerist', color: '#8E5B2F', cuisine: 'doner', founded: 2015, description: 'Yaprak et ve tavuk dönerde ustalık.' },
  { slug: 'kanatci-kardesler', name: 'Kanatçı Kardeşler', color: '#E67E22', cuisine: 'tavuk', founded: 2017, description: 'Özel soslu çıtır kanatlar ve tavuk menüleri.' },
  { slug: 'kofte-konagi', name: 'Köfte Konağı', color: '#7B3F00', cuisine: 'kofte', founded: 1998, description: 'Kasap köfte ve yanında fasulye piyaz.' },
  { slug: 'tatlihane-1923', name: 'Tatlıhane 1923', color: '#B03A6B', cuisine: 'tatli', founded: 1923, description: 'Kuşaktan kuşağa aktarılan sütlü tatlı tarifleri.' },
  { slug: 'lahmacun-sokagi', name: 'Lahmacun Sokağı', color: '#A0522D', cuisine: 'pide-lahmacun', founded: 2011, description: 'İncecik hamur, bol malzeme, odun ateşi.' },
  { slug: 'kahve-duragi', name: 'Kahve Durağı', color: '#4E342E', cuisine: 'kahve', founded: 2016, description: 'Yerel kavrum çekirdeklerle demlenen kahveler.' },
]

export interface RestaurantSeed {
  slug: string
  name: string
  cuisines: string[]
  brand?: string
  district: string
  city: string
  priceLevel: PriceLevel
  kind?: 'restaurant' | 'shop'
  shopCategory?: string
}

export const restaurants: RestaurantSeed[] = [
  { slug: 'burgerium-besiktas', name: 'Burgerium', brand: 'burgerium', cuisines: ['burger'], district: 'Beşiktaş', city: 'İstanbul', priceLevel: 2 },
  { slug: 'burgerium-kadikoy', name: 'Burgerium Kadıköy', brand: 'burgerium', cuisines: ['burger'], district: 'Kadıköy', city: 'İstanbul', priceLevel: 2 },
  { slug: 'pizzamia-sisli', name: 'Pizzamia', brand: 'pizzamia', cuisines: ['pizza'], district: 'Şişli', city: 'İstanbul', priceLevel: 2 },
  { slug: 'pizzamia-atasehir', name: 'Pizzamia Ataşehir', brand: 'pizzamia', cuisines: ['pizza'], district: 'Ataşehir', city: 'İstanbul', priceLevel: 2 },
  { slug: 'donerist-mecidiyekoy', name: 'Dönerist', brand: 'donerist', cuisines: ['doner'], district: 'Şişli', city: 'İstanbul', priceLevel: 1 },
  { slug: 'donerist-bakirkoy', name: 'Dönerist Bakırköy', brand: 'donerist', cuisines: ['doner'], district: 'Bakırköy', city: 'İstanbul', priceLevel: 1 },
  { slug: 'kanatci-kardesler-bakirkoy', name: 'Kanatçı Kardeşler', brand: 'kanatci-kardesler', cuisines: ['tavuk'], district: 'Bakırköy', city: 'İstanbul', priceLevel: 2 },
  { slug: 'kofte-konagi-uskudar', name: 'Köfte Konağı', brand: 'kofte-konagi', cuisines: ['kofte', 'kebap-turk-mutfagi'], district: 'Üsküdar', city: 'İstanbul', priceLevel: 2 },
  { slug: 'tatlihane-1923-fatih', name: 'Tatlıhane 1923', brand: 'tatlihane-1923', cuisines: ['tatli'], district: 'Fatih', city: 'İstanbul', priceLevel: 2 },
  { slug: 'lahmacun-sokagi-beyoglu', name: 'Lahmacun Sokağı', brand: 'lahmacun-sokagi', cuisines: ['pide-lahmacun', 'kebap-turk-mutfagi'], district: 'Beyoğlu', city: 'İstanbul', priceLevel: 1 },
  { slug: 'kahve-duragi-kadikoy', name: 'Kahve Durağı', brand: 'kahve-duragi', cuisines: ['kahve'], district: 'Kadıköy', city: 'İstanbul', priceLevel: 2 },
  { slug: 'usta-pilavci', name: 'Usta Pilavcı', cuisines: ['ev-yemekleri'], district: 'Beyoğlu', city: 'İstanbul', priceLevel: 1 },
  { slug: 'anadolu-sofrasi', name: 'Anadolu Sofrası Ev Yemekleri', cuisines: ['ev-yemekleri'], district: 'Kağıthane', city: 'İstanbul', priceLevel: 1 },
  { slug: 'mersin-tantuncusu-ali', name: 'Mersin Tantuncusu Ali', cuisines: ['tantuni'], district: 'Kadıköy', city: 'İstanbul', priceLevel: 1 },
  { slug: 'erzurum-cag-evi', name: 'Erzurum Cağ Evi', cuisines: ['kebap-turk-mutfagi'], district: 'Fatih', city: 'İstanbul', priceLevel: 3 },
  { slug: 'ege-balikcisi', name: 'Ege Balıkçısı', cuisines: ['balik-deniz-urunleri'], district: 'Sarıyer', city: 'İstanbul', priceLevel: 3 },
  { slug: 'taco-loco', name: 'Taco Loco', cuisines: ['dunya-mutfagi'], district: 'Beşiktaş', city: 'İstanbul', priceLevel: 2 },
  { slug: 'wok-sokagi', name: 'Wok Sokağı', cuisines: ['dunya-mutfagi'], district: 'Ataşehir', city: 'İstanbul', priceLevel: 2 },
  { slug: 'aci-cigkofte', name: 'Acı Çiğköfte', cuisines: ['cig-kofte'], district: 'Esenyurt', city: 'İstanbul', priceLevel: 1 },
  { slug: 'kahvalti-bahcesi', name: 'Kahvaltı Bahçesi', cuisines: ['kahvalti-borek'], district: 'Üsküdar', city: 'İstanbul', priceLevel: 2 },
  { slug: 'tostcu-mehmet', name: 'Tostçu Mehmet', cuisines: ['tost-sandvic'], district: 'Kadıköy', city: 'İstanbul', priceLevel: 1 },
  { slug: 'gelato-bianco', name: 'Gelato Bianco', cuisines: ['dondurma', 'tatli'], district: 'Beşiktaş', city: 'İstanbul', priceLevel: 2 },
  { slug: 'milfoy-pastanesi', name: 'Milföy Pastanesi', cuisines: ['pastane-firin', 'tatli'], district: 'Şişli', city: 'İstanbul', priceLevel: 2 },
  { slug: 'ortakoy-kumpir', name: 'Ortaköy Kumpir Köşkü', cuisines: ['dunya-mutfagi'], district: 'Beşiktaş', city: 'İstanbul', priceLevel: 1 },
  { slug: 'iskenderci-hasan', name: 'İskenderci Hasan Usta', cuisines: ['kebap-turk-mutfagi', 'doner'], district: 'Bakırköy', city: 'İstanbul', priceLevel: 3 },
  { slug: 'mantici-nine', name: 'Mantıcı Nine', cuisines: ['ev-yemekleri'], district: 'Beşiktaş', city: 'İstanbul', priceLevel: 2 },
  // Marketler sekmesindeki mağazalar
  { slug: 'cicek-bahcesi', name: 'Çiçek Bahçesi', cuisines: [], district: 'Şişli', city: 'İstanbul', priceLevel: 2, kind: 'shop', shopCategory: 'cicek' },
  { slug: 'patili-dostlar', name: 'Patili Dostlar Pet Shop', cuisines: [], district: 'Kadıköy', city: 'İstanbul', priceLevel: 2, kind: 'shop', shopCategory: 'pet-shop' },
  { slug: 'mahalle-kirtasiye', name: 'Mahalle Kırtasiye', cuisines: [], district: 'Beşiktaş', city: 'İstanbul', priceLevel: 1, kind: 'shop', shopCategory: 'ev-yasam' },
  { slug: 'taze-manav', name: 'Taze Manav & Kasap', cuisines: [], district: 'Üsküdar', city: 'İstanbul', priceLevel: 1, kind: 'shop', shopCategory: 'kasap-manav' },
  { slug: 'kaynak-su', name: 'Kaynak Su Bayii', cuisines: [], district: 'Ataşehir', city: 'İstanbul', priceLevel: 1, kind: 'shop', shopCategory: 'su' },
  { slug: 'guzellik-kosesi', name: 'Güzellik Köşesi', cuisines: [], district: 'Bakırköy', city: 'İstanbul', priceLevel: 2, kind: 'shop', shopCategory: 'bakim-kozmetik' },
  { slug: 'kuruyemisci-osman', name: 'Kuruyemişçi Osman', cuisines: [], district: 'Fatih', city: 'İstanbul', priceLevel: 1, kind: 'shop', shopCategory: 'firin-kuruyemis' },
  { slug: 'semt-marketi', name: 'Semt Marketi', cuisines: [], district: 'Kağıthane', city: 'İstanbul', priceLevel: 1, kind: 'shop', shopCategory: 'yerel-marketler' },
]

export const shopCategories = [
  { slug: 'bakim-kozmetik', name: 'Bakım ve Kozmetik' },
  { slug: 'cicek', name: 'Çiçek' },
  { slug: 'ev-yasam', name: 'Ev & Yaşam' },
  { slug: 'firin-kuruyemis', name: 'Fırın & Kuruyemiş' },
  { slug: 'kasap-manav', name: 'Kasap & Manav' },
  { slug: 'pet-shop', name: 'Pet Shop' },
  { slug: 'su', name: 'Su' },
  { slug: 'supermarket', name: 'Süpermarket' },
  { slug: 'yerel-marketler', name: 'Yerel Marketler' },
]

/** Seçenek grubu şablonları — menü öğeleri bunlara anahtar ile başvurur */
export type OptionTemplateKey =
  | 'drink'
  | 'side'
  | 'burgerExtras'
  | 'burgerRemove'
  | 'pizzaSize'
  | 'pizzaDough'
  | 'pizzaExtras'
  | 'lavas'
  | 'onion'
  | 'donerExtra'
  | 'portion'
  | 'sauce'
  | 'spicy'
  | 'coffeeSize'
  | 'milk'
  | 'scoops'

export interface MenuItemSeed {
  name: string
  description: string
  price: number
  emoji: string
  options?: OptionTemplateKey[]
  popular?: boolean
  oldPrice?: number
}

export interface MenuSectionSeed {
  title: string
  description?: string
  items: MenuItemSeed[]
}

const drinkSection: MenuSectionSeed = {
  title: 'İçecekler',
  items: [
    { name: 'Ayran (30 cl)', description: 'Yöresel köpüklü ayran.', price: 35, emoji: '🥛' },
    { name: 'Kola (33 cl)', description: 'Kutu gazlı içecek.', price: 55, emoji: '🥤' },
    { name: 'Şalgam (33 cl)', description: 'Acılı veya acısız.', price: 45, emoji: '🧃', options: ['spicy'] },
    { name: 'Su (50 cl)', description: 'Pet şişe doğal kaynak suyu.', price: 15, emoji: '💧' },
  ],
}

/** Mutfak bazında menü şablonları (her restoran kendi mutfağının şablonunu kullanır) */
export const menus: Record<string, MenuSectionSeed[]> = {
  burger: [
    {
      title: 'Fırsat Menüleri',
      description: 'Sipariş notuna yazılan sos istekleri dikkate alınamamaktadır. Dilediğiniz sosu soslar menüsünden seçebilirsiniz.',
      items: [
        { name: 'İkili Klasik Fırsat', description: '2 Adet Klasik Burger (120 g) + Patates Kızartması (Orta) + 2 Kutu İçecek', price: 760, oldPrice: 890, emoji: '🍔', options: ['drink', 'side', 'burgerRemove'], popular: true },
        { name: 'Maç Menüsü', description: 'Cheeseburger + Çıtır Tavuk Burger + Soğan Halkası (6 Adet) + İçecek', price: 670, emoji: '🍔', options: ['drink', 'side'] },
      ],
    },
    {
      title: 'Burgerler',
      items: [
        { name: 'Klasik Burger', description: '120 g dana köfte, marul, domates, turşu, özel sos.', price: 285, emoji: '🍔', options: ['side', 'drink', 'burgerExtras', 'burgerRemove'], popular: true },
        { name: 'Cheeseburger', description: '120 g dana köfte, çift cheddar, karamelize soğan.', price: 310, emoji: '🍔', options: ['side', 'drink', 'burgerExtras', 'burgerRemove'] },
        { name: 'Çıtır Tavuk Burger', description: 'Çıtır kaplamalı tavuk göğsü, coleslaw, turşu.', price: 255, emoji: '🍔', options: ['side', 'drink', 'burgerRemove'] },
        { name: 'Mantarlı Burger', description: '150 g dana köfte, sote mantar, İsviçre peyniri.', price: 345, emoji: '🍔', options: ['side', 'drink', 'burgerExtras'] },
      ],
    },
    {
      title: 'Yan Ürünler',
      items: [
        { name: 'Patates Kızartması (Orta)', description: 'Çıtır elma dilim patates.', price: 95, emoji: '🍟', options: ['sauce'] },
        { name: 'Soğan Halkası (8 Adet)', description: 'Galeta unu kaplı soğan halkası.', price: 110, emoji: '🧅', options: ['sauce'] },
      ],
    },
    {
      title: 'Tatlılar',
      items: [{ name: 'Çikolatalı Sufle', description: 'Akışkan çikolata dolgulu sıcak sufle.', price: 90, emoji: '🧁' }],
    },
    drinkSection,
  ],
  pizza: [
    {
      title: '1-2 Kişilik Fırsatlar',
      items: [
        { name: 'Orta Boy Fırsat Pizza', description: 'Seçeceğiniz orta boy pizza + 2 Kutu İçecek', price: 440, oldPrice: 560, emoji: '🍕', options: ['pizzaDough', 'drink'], popular: true },
      ],
    },
    {
      title: '3-4 Kişilik Fırsatlar',
      items: [
        { name: '2 Orta Boy Pizza', description: '2 Adet orta boy klasik pizza + 1 L İçecek', price: 720, oldPrice: 840, emoji: '🍕', options: ['pizzaDough', 'drink'] },
      ],
    },
    {
      title: 'Pizzalar',
      items: [
        { name: 'Margarita', description: 'Domates sos, mozzarella, fesleğen.', price: 260, emoji: '🍕', options: ['pizzaSize', 'pizzaDough', 'pizzaExtras'], popular: true },
        { name: 'Karışık Pizza', description: 'Sucuk, salam, sosis, mantar, biber, zeytin.', price: 320, emoji: '🍕', options: ['pizzaSize', 'pizzaDough', 'pizzaExtras'] },
        { name: 'Sucuklu Pizza', description: 'Fermente sucuk, mozzarella, kekik.', price: 300, emoji: '🍕', options: ['pizzaSize', 'pizzaDough', 'pizzaExtras'] },
        { name: 'Ton Balıklı Pizza', description: 'Ton balığı, mısır, kırmızı soğan.', price: 330, emoji: '🍕', options: ['pizzaSize', 'pizzaDough'] },
        { name: 'Vejetaryen Pizza', description: 'Mantar, biber, mısır, siyah zeytin, domates.', price: 285, emoji: '🍕', options: ['pizzaSize', 'pizzaDough', 'pizzaExtras'] },
      ],
    },
    {
      title: 'Yan Ürünler',
      items: [
        { name: 'Sarımsaklı Ekmek', description: 'Tereyağlı sarımsaklı fırın ekmeği.', price: 85, emoji: '🥖' },
        { name: 'Tavuk Kanat (6 Adet)', description: 'Barbekü soslu fırın kanat.', price: 165, emoji: '🍗', options: ['sauce'] },
      ],
    },
    drinkSection,
  ],
  doner: [
    {
      title: 'Dürümler',
      items: [
        { name: 'Tavuk Döner Dürüm (80 g)', description: 'Lavaşa sarılı tavuk döner, patates, turşu, özel sos.', price: 175, emoji: '🌯', options: ['lavas', 'onion', 'donerExtra', 'drink'], popular: true },
        { name: 'Et Döner Dürüm (80 g)', description: 'Yaprak dana döner, domates, soğan, maydanoz.', price: 245, emoji: '🌯', options: ['lavas', 'onion', 'donerExtra', 'drink'] },
        { name: 'Mega Tavuk Dürüm (45 cm)', description: 'Bol tavuk döner, patates, turşu.', price: 230, emoji: '🌯', options: ['lavas', 'onion', 'drink'] },
      ],
    },
    {
      title: 'Porsiyonlar',
      items: [
        { name: 'İskender Porsiyon', description: 'Tereyağlı domates sos, yoğurt ve pide üzerinde et döner.', price: 395, emoji: '🍛', options: ['portion', 'drink'], popular: true },
        { name: 'Pilav Üstü Tavuk Döner', description: 'Tereyağlı pirinç pilavı üzerinde tavuk döner.', price: 225, emoji: '🍛', options: ['portion'] },
      ],
    },
    {
      title: 'Menüler',
      items: [
        { name: 'Dürüm Menü', description: 'Tavuk Döner Dürüm + Patates Kızartması + Ayran', price: 255, oldPrice: 290, emoji: '🌯', options: ['lavas', 'drink'] },
      ],
    },
    drinkSection,
  ],
  'kebap-turk-mutfagi': [
    {
      title: 'Kebaplar',
      items: [
        { name: 'Adana Kebap', description: 'Zırh kıyması acılı kebap, közlenmiş domates ve biber, lavaş.', price: 420, emoji: '🍢', options: ['portion', 'drink'], popular: true },
        { name: 'Urfa Kebap', description: 'Acısız zırh kıyması kebap, sumaklı soğan.', price: 420, emoji: '🍢', options: ['portion', 'drink'] },
        { name: 'Kuzu Şiş', description: 'Marine edilmiş kuzu kuşbaşı, bulgur pilavı.', price: 495, emoji: '🍢', options: ['portion'] },
        { name: 'Beyti Sarma', description: 'Lavaşa sarılı kebap, yoğurt ve tereyağlı sos.', price: 465, emoji: '🌯', options: ['portion'] },
      ],
    },
    {
      title: 'Pide & Lahmacun',
      items: [
        { name: 'Lahmacun', description: 'İnce hamur, kıymalı harç. Yanında yeşillik ve limon.', price: 95, emoji: '🫓', options: ['spicy'] },
        { name: 'Kaşarlı Pide', description: 'Bol kaşarlı, tereyağlı odun fırını pidesi.', price: 210, emoji: '🫓' },
      ],
    },
    {
      title: 'Tatlılar',
      items: [{ name: 'Künefe', description: 'Hatay peynirli, Antep fıstıklı sıcak künefe.', price: 180, emoji: '🍮' }],
    },
    drinkSection,
  ],
  tavuk: [
    {
      title: 'Kovalar',
      items: [
        { name: '12 Parça Çıtır Kova', description: '12 parça çıtır tavuk + 2 büyük patates + 1 L içecek', price: 690, oldPrice: 790, emoji: '🍗', options: ['sauce', 'drink'], popular: true },
        { name: '8 Parça Kanat Kova', description: 'Acı soslu ya da barbekü soslu kanatlar.', price: 385, emoji: '🍗', options: ['sauce', 'spicy'] },
      ],
    },
    {
      title: 'Menüler',
      items: [
        { name: 'Tavuk Burger Menü', description: 'Çıtır tavuk burger + patates + içecek', price: 265, emoji: '🍔', options: ['drink', 'side'] },
        { name: 'Tenders Menü (5 Adet)', description: 'Çıtır fileto tavuk + patates + sos + içecek', price: 295, emoji: '🍗', options: ['drink', 'sauce'] },
        { name: 'Tavuk Wrap', description: 'Lavaşa sarılı çıtır tavuk, marul, ranch sos.', price: 215, emoji: '🌯', options: ['drink'] },
      ],
    },
    drinkSection,
  ],
  kofte: [
    {
      title: 'Köfteler',
      items: [
        { name: 'Izgara Köfte Porsiyon', description: '200 g kasap köfte, piyaz, közlenmiş biber, pilav.', price: 365, emoji: '🧆', options: ['portion', 'drink'], popular: true },
        { name: 'Tam Ekmek Arası Köfte', description: '6 adet ızgara köfte, domates, soğan, biber.', price: 245, emoji: '🥖', options: ['onion', 'drink'] },
        { name: 'Kaşarlı Köfte', description: 'İçi kaşar dolgulu ızgara köfte.', price: 385, emoji: '🧆', options: ['portion'] },
      ],
    },
    {
      title: 'Yan Ürünler',
      items: [
        { name: 'Fasulye Piyaz', description: 'Tahinli ya da sirkeli piyaz.', price: 85, emoji: '🥗' },
        { name: 'Mercimek Çorbası', description: 'Tereyağlı, limonlu.', price: 75, emoji: '🍲' },
      ],
    },
    {
      title: 'Tatlılar',
      items: [{ name: 'İrmik Helvası', description: 'Dondurmalı sıcak irmik helvası.', price: 95, emoji: '🍮' }],
    },
    drinkSection,
  ],
  'tost-sandvic': [
    {
      title: 'Tostlar',
      items: [
        { name: 'Kaşarlı Tost', description: 'Bol kaşar, tereyağı, köy ekmeği.', price: 120, emoji: '🥪', options: ['drink'], popular: true },
        { name: 'Ayvalık Tostu', description: 'Sucuk, salam, kaşar, turşu, domates, özel sos.', price: 195, emoji: '🥪', options: ['drink', 'sauce'] },
        { name: 'Sucuklu Kaşarlı Tost', description: 'Fermente sucuk ve kaşar.', price: 150, emoji: '🥪', options: ['drink'] },
      ],
    },
    {
      title: 'Sandviçler',
      items: [
        { name: 'Soğuk Sandviç', description: 'Beyaz peynir, domates, salatalık, yeşillik.', price: 110, emoji: '🥖' },
        { name: 'Hindi Füme Sandviç', description: 'Hindi füme, cheddar, marul, hardal.', price: 165, emoji: '🥖' },
      ],
    },
    drinkSection,
  ],
  'cig-kofte': [
    {
      title: 'Dürümler',
      items: [
        { name: 'Çiğ Köfte Dürüm', description: 'Etsiz çiğ köfte, marul, nane, limon, nar ekşisi.', price: 95, emoji: '🥙', options: ['spicy', 'drink'], popular: true },
        { name: 'Mega Dürüm', description: 'Çift porsiyon çiğ köfte, bol yeşillik.', price: 140, emoji: '🥙', options: ['spicy', 'drink'] },
      ],
    },
    {
      title: 'Porsiyonlar',
      items: [
        { name: 'Çiğ Köfte Porsiyon (250 g)', description: '6 lavaş, yeşillik ve limon ile.', price: 165, emoji: '🥙', options: ['spicy'] },
        { name: 'Aile Boyu Çiğ Köfte (1 kg)', description: '20 lavaş, yeşillik, nar ekşisi.', price: 480, oldPrice: 560, emoji: '🥙', options: ['spicy'] },
      ],
    },
    drinkSection,
  ],
  'pide-lahmacun': [
    {
      title: 'Lahmacunlar',
      items: [
        { name: 'Lahmacun', description: 'İnce hamur, bol malzeme. Yanında yeşillik ve limon.', price: 85, emoji: '🫓', options: ['spicy'], popular: true },
        { name: '3 Lahmacun + Ayran', description: '3 adet lahmacun ve ayran.', price: 250, oldPrice: 290, emoji: '🫓', options: ['spicy'] },
      ],
    },
    {
      title: 'Pideler',
      items: [
        { name: 'Kıymalı Pide', description: 'Kıyma, domates, biber.', price: 220, emoji: '🫓', options: ['portion'] },
        { name: 'Kuşbaşılı Kaşarlı Pide', description: 'Dana kuşbaşı ve bol kaşar.', price: 295, emoji: '🫓', options: ['portion'], popular: true },
        { name: 'Karışık Pide', description: 'Sucuk, kıyma, kaşar, yumurta.', price: 275, emoji: '🫓', options: ['portion'] },
      ],
    },
    drinkSection,
  ],
  tatli: [
    {
      title: 'Sütlü Tatlılar',
      items: [
        { name: 'Fırın Sütlaç', description: 'Taş fırında üstü kızarmış sütlaç.', price: 95, emoji: '🍮', popular: true },
        { name: 'Kazandibi', description: 'Geleneksel yanık kazandibi.', price: 105, emoji: '🍮' },
        { name: 'Profiterol', description: 'Kremalı top hamur, bitter çikolata sos.', price: 140, emoji: '🍫' },
      ],
    },
    {
      title: 'Şerbetli Tatlılar',
      items: [
        { name: 'Fıstıklı Baklava (4 Dilim)', description: 'Antep fıstıklı ev baklavası.', price: 260, emoji: '🍯', options: ['scoops'], popular: true },
        { name: 'Şöbiyet (4 Adet)', description: 'Kaymaklı fıstıklı şöbiyet.', price: 240, emoji: '🍯' },
      ],
    },
    {
      title: 'Pastalar',
      items: [{ name: 'Çikolatalı Pasta Dilim', description: 'Yaş pasta, belçika çikolatası.', price: 150, emoji: '🍰' }],
    },
  ],
  'ev-yemekleri': [
    {
      title: 'Günün Menüsü',
      items: [
        { name: 'Kuru Fasulye + Pilav', description: 'Tereyağlı kuru fasulye ve pirinç pilavı.', price: 210, emoji: '🍲', options: ['portion'], popular: true },
        { name: 'Etli Nohut + Pilav', description: 'Kuzu etli nohut, pirinç pilavı, turşu.', price: 235, emoji: '🍲', options: ['portion'] },
        { name: 'Tavuk Sote', description: 'Biberli, domatesli tavuk sote ve bulgur pilavı.', price: 225, emoji: '🍛', options: ['portion'] },
      ],
    },
    {
      title: 'Çorbalar',
      items: [
        { name: 'Mercimek Çorbası', description: 'Limon ve kızarmış ekmek ile.', price: 75, emoji: '🍲' },
        { name: 'Ezogelin Çorbası', description: 'Naneli, pul biberli.', price: 75, emoji: '🍲' },
      ],
    },
    {
      title: 'Mantı & Hamur İşi',
      items: [
        { name: 'Kayseri Mantısı', description: 'Sarımsaklı yoğurt, tereyağlı sos.', price: 245, emoji: '🥟', options: ['portion'], popular: true },
      ],
    },
    drinkSection,
  ],
  'dunya-mutfagi': [
    {
      title: 'Tacolar',
      items: [
        { name: 'Et Taco (2 Adet)', description: 'Mısır tortilla, dana et, pico de gallo, guacamole.', price: 265, emoji: '🌮', options: ['spicy', 'sauce'], popular: true },
        { name: 'Tavuk Quesadilla', description: 'Tavuk, cheddar, jalapeno.', price: 245, emoji: '🫔', options: ['spicy'] },
      ],
    },
    {
      title: 'Uzak Doğu',
      items: [
        { name: 'Tavuklu Noodle', description: 'Wok sebzeler, soya sos, susam.', price: 255, emoji: '🍜', options: ['spicy'], popular: true },
        { name: 'Sebzeli Fried Rice', description: 'Yumurtalı, sebzeli wok pilavı.', price: 215, emoji: '🍚' },
        { name: 'Tatlı Ekşi Tavuk', description: 'Çıtır tavuk, tatlı ekşi sos, pilav.', price: 285, emoji: '🍱' },
      ],
    },
    {
      title: 'Kumpir',
      items: [
        { name: 'Karışık Kumpir', description: 'Kaşar, tereyağı, mısır, zeytin, sosis, rus salatası.', price: 230, emoji: '🥔' },
      ],
    },
    drinkSection,
  ],
  kahve: [
    {
      title: 'Sıcak Kahveler',
      items: [
        { name: 'Latte', description: 'Espresso ve buharla ısıtılmış süt.', price: 120, emoji: '☕', options: ['coffeeSize', 'milk'], popular: true },
        { name: 'Americano', description: 'Espresso ve sıcak su.', price: 100, emoji: '☕', options: ['coffeeSize'] },
        { name: 'Filtre Kahve', description: 'Günün çekirdeğiyle demlenen filtre kahve.', price: 95, emoji: '☕', options: ['coffeeSize', 'milk'] },
        { name: 'Türk Kahvesi', description: 'Lokum ile servis edilir.', price: 80, emoji: '☕' },
      ],
    },
    {
      title: 'Soğuk Kahveler',
      items: [
        { name: 'Iced Latte', description: 'Buzlu latte.', price: 130, emoji: '🧋', options: ['coffeeSize', 'milk'] },
      ],
    },
    {
      title: 'Atıştırmalıklar',
      items: [
        { name: 'Tereyağlı Kruvasan', description: 'Fransız usulü kat kat kruvasan.', price: 95, emoji: '🥐' },
        { name: 'San Sebastian Cheesecake', description: 'Yanık cheesecake dilim.', price: 155, emoji: '🍰' },
      ],
    },
  ],
  'balik-deniz-urunleri': [
    {
      title: 'Balıklar',
      items: [
        { name: 'Izgara Levrek', description: 'Roka salatası ve limon ile.', price: 520, emoji: '🐟', options: ['portion'], popular: true },
        { name: 'Hamsi Tava', description: 'Mısır unlu çıtır hamsi.', price: 340, emoji: '🐟' },
        { name: 'Balık Ekmek', description: 'Izgara uskumru, soğan, marul.', price: 210, emoji: '🥖', options: ['onion'] },
      ],
    },
    {
      title: 'Meze & Deniz Mahsulleri',
      items: [
        { name: 'Midye Dolma (10 Adet)', description: 'Baharatlı pirinç dolgulu midye.', price: 190, emoji: '🦪' },
        { name: 'Kalamar Tava', description: 'Tarator sos ile.', price: 360, emoji: '🦑' },
      ],
    },
    drinkSection,
  ],
  'kahvalti-borek': [
    {
      title: 'Kahvaltılar',
      items: [
        { name: 'Serpme Kahvaltı (2 Kişilik)', description: 'Peynir çeşitleri, zeytin, bal, kaymak, yumurta, sıcaklar.', price: 690, emoji: '🍳', popular: true },
        { name: 'Menemen', description: 'Domatesli, biberli; isteğe göre soğanlı.', price: 165, emoji: '🍳', options: ['onion'] },
        { name: 'Sucuklu Yumurta', description: 'Bakır sahanda.', price: 185, emoji: '🍳' },
      ],
    },
    {
      title: 'Börekler',
      items: [
        { name: 'Su Böreği', description: 'Peynirli, tereyağlı.', price: 145, emoji: '🥐', options: ['portion'] },
        { name: 'Kol Böreği (Patatesli)', description: 'Çıtır kol böreği.', price: 125, emoji: '🥐' },
      ],
    },
    drinkSection,
  ],
  dondurma: [
    {
      title: 'Dondurmalar',
      items: [
        { name: 'Maraş Usulü Dondurma', description: 'Sade, kaymaklı, çikolatalı seçenekleri.', price: 110, emoji: '🍨', options: ['scoops'], popular: true },
        { name: 'Gelato Kutu (500 ml)', description: 'Seçeceğiniz iki çeşit gelato.', price: 260, emoji: '🍨', options: ['scoops'] },
        { name: 'Dondurmalı Waffle', description: 'Meyve, çikolata sos ve iki top dondurma.', price: 230, emoji: '🧇' },
      ],
    },
  ],
  tantuni: [
    {
      title: 'Tantuniler',
      items: [
        { name: 'Ekmek Arası Et Tantuni', description: 'Pamuk yağında pişmiş dana et, domates, soğan, maydanoz.', price: 225, emoji: '🌯', options: ['onion', 'spicy', 'drink'], popular: true },
        { name: 'Ekmek Arası Tavuk Tantuni', description: 'Soğan, maydanoz, domates.', price: 180, emoji: '🌯', options: ['onion', 'spicy', 'drink'] },
        { name: 'Dürüm Et Tantuni', description: 'Lavaşa sarılı et tantuni.', price: 215, emoji: '🌯', options: ['onion', 'spicy', 'lavas'] },
      ],
    },
    {
      title: 'Porsiyonlar',
      items: [{ name: 'Tantuni Porsiyon', description: 'Lavaş üstü, közlenmiş biber.', price: 310, emoji: '🍛', options: ['portion'] }],
    },
    drinkSection,
  ],
  'pastane-firin': [
    {
      title: 'Pastalar',
      items: [
        { name: 'Frambuazlı Pasta Dilim', description: 'Taze frambuaz, krem şanti.', price: 140, emoji: '🍰', popular: true },
        { name: 'Milföy', description: 'Kat kat milföy, krema.', price: 90, emoji: '🥮' },
      ],
    },
    {
      title: 'Fırından',
      items: [
        { name: 'Ekşi Mayalı Köy Ekmeği', description: '750 g, tam buğday.', price: 70, emoji: '🍞' },
        { name: 'Tuzlu Kurabiye (250 g)', description: 'Susamlı, çörekotlu.', price: 120, emoji: '🍪' },
        { name: 'Poğaça (3 Adet)', description: 'Peynirli, zeytinli, sade.', price: 75, emoji: '🥯' },
      ],
    },
  ],
}

/** Sipariş seçenek grubu şablonları */
export const optionTemplates: Record<OptionTemplateKey, { title: string; required: boolean; type: 'single' | 'multiple'; max?: number; description?: string; options: Array<{ name: string; price: number; emoji?: string }> }> = {
  drink: {
    title: 'İçecek Seçimi',
    required: true,
    type: 'single',
    options: [
      { name: 'Kola (33 cl)', price: 0, emoji: '🥤' },
      { name: 'Kola Şekersiz (33 cl)', price: 0, emoji: '🥤' },
      { name: 'Ayran (30 cl)', price: 0, emoji: '🥛' },
      { name: 'Limonata (33 cl)', price: 15, emoji: '🍋' },
    ],
  },
  side: {
    title: 'Yanında İyi Gider',
    description: 'Genellikle birlikte satın alındı',
    required: false,
    type: 'multiple',
    max: 3,
    options: [
      { name: 'Patates Kızartması (Küçük)', price: 75, emoji: '🍟' },
      { name: 'Soğan Halkası (6 Adet)', price: 95, emoji: '🧅' },
      { name: 'Çıtır Tavuk (4 Adet)', price: 110, emoji: '🍗' },
      { name: 'Cin Biberi', price: 10, emoji: '🌶️' },
    ],
  },
  burgerExtras: {
    title: 'Ekstra Malzeme Seçimi',
    required: false,
    type: 'multiple',
    max: 4,
    options: [
      { name: 'Ekstra Cheddar', price: 25 },
      { name: 'Ekstra Köfte (120 g)', price: 120 },
      { name: 'Füme Et', price: 45 },
      { name: 'Jalapeno', price: 15 },
    ],
  },
  burgerRemove: {
    title: 'Çıkarılabilir Malzemeler',
    required: false,
    type: 'multiple',
    max: 4,
    options: [
      { name: 'Turşu İstemiyorum', price: 0 },
      { name: 'Soğan İstemiyorum', price: 0 },
      { name: 'Domates İstemiyorum', price: 0 },
      { name: 'Sos İstemiyorum', price: 0 },
    ],
  },
  pizzaSize: {
    title: 'Boy Seçimi',
    required: true,
    type: 'single',
    options: [
      { name: 'Küçük', price: 0 },
      { name: 'Orta', price: 70 },
      { name: 'Büyük', price: 140 },
    ],
  },
  pizzaDough: {
    title: 'Hamur Seçimi',
    required: true,
    type: 'single',
    options: [
      { name: 'Normal Hamur', price: 0 },
      { name: 'İnce Hamur', price: 0 },
      { name: 'Kenarı Peynirli', price: 45 },
    ],
  },
  pizzaExtras: {
    title: 'Ekstra Malzeme',
    required: false,
    type: 'multiple',
    max: 5,
    options: [
      { name: 'Ekstra Mozzarella', price: 35 },
      { name: 'Mantar', price: 20 },
      { name: 'Sucuk', price: 40 },
      { name: 'Jalapeno', price: 15 },
      { name: 'Siyah Zeytin', price: 15 },
    ],
  },
  lavas: {
    title: 'Lavaş Seçimi',
    required: true,
    type: 'single',
    options: [
      { name: 'Tek Lavaş', price: 0 },
      { name: 'Çift Lavaş', price: 36.25 },
    ],
  },
  onion: {
    title: 'Soğanlı / Soğansız Seçimi',
    required: false,
    type: 'single',
    description: 'En fazla 1 seçebilirsiniz (isteğe bağlı)',
    options: [
      { name: 'Soğan İstiyorum', price: 0 },
      { name: 'Soğan İstemiyorum', price: 0 },
    ],
  },
  donerExtra: {
    title: 'Ekstra Gramaj Seçimi',
    required: false,
    type: 'single',
    options: [
      { name: 'İstemiyorum', price: 0 },
      { name: 'Ekstra Döner (25 g)', price: 40 },
      { name: 'Ekstra Döner (50 g)', price: 75 },
    ],
  },
  portion: {
    title: 'Porsiyon Seçimi',
    required: true,
    type: 'single',
    options: [
      { name: '1 Porsiyon', price: 0 },
      { name: '1,5 Porsiyon', price: 110 },
      { name: '2 Porsiyon', price: 200 },
    ],
  },
  sauce: {
    title: 'Sos Seçimi',
    required: false,
    type: 'multiple',
    max: 3,
    options: [
      { name: 'Ketçap', price: 0 },
      { name: 'Mayonez', price: 0 },
      { name: 'Barbekü Sos', price: 10 },
      { name: 'Ranch Sos', price: 10 },
      { name: 'Acı Sos', price: 10 },
    ],
  },
  spicy: {
    title: 'Acı Tercihi',
    required: true,
    type: 'single',
    options: [
      { name: 'Acısız', price: 0 },
      { name: 'Az Acılı', price: 0 },
      { name: 'Acılı', price: 0 },
    ],
  },
  coffeeSize: {
    title: 'Boy Seçimi',
    required: true,
    type: 'single',
    options: [
      { name: 'Küçük (240 ml)', price: 0 },
      { name: 'Orta (360 ml)', price: 15 },
      { name: 'Büyük (480 ml)', price: 30 },
    ],
  },
  milk: {
    title: 'Süt Seçimi',
    required: false,
    type: 'single',
    options: [
      { name: 'Tam Yağlı Süt', price: 0 },
      { name: 'Laktozsuz Süt', price: 10 },
      { name: 'Yulaf Sütü', price: 20 },
      { name: 'Badem Sütü', price: 20 },
    ],
  },
  scoops: {
    title: 'Dondurma Eklensin mi?',
    required: false,
    type: 'single',
    options: [
      { name: 'İstemiyorum', price: 0 },
      { name: '1 Top Dondurma', price: 35 },
      { name: '2 Top Dondurma', price: 60 },
    ],
  },
}

/** Mağaza ürünleri (Marketler sekmesi) */
export const shopMenus: Record<string, MenuSectionSeed[]> = {
  cicek: [
    { title: 'Buketler', items: [
      { name: 'Kırmızı Gül Buketi (11 Adet)', description: 'Taze kesme gül, özel ambalaj.', price: 650, emoji: '🌹', popular: true },
      { name: 'Papatya Buketi', description: 'Mevsim papatyaları.', price: 320, emoji: '🌼' },
      { name: 'Saksı Orkide', description: 'Çift dallı beyaz orkide.', price: 890, emoji: '🌸' },
    ] },
  ],
  'pet-shop': [
    { title: 'Mama', items: [
      { name: 'Yetişkin Kedi Maması (1,5 kg)', description: 'Tavuklu kuru mama.', price: 420, emoji: '🐱', popular: true },
      { name: 'Köpek Ödül Maması', description: 'Kuzu etli 100 g.', price: 95, emoji: '🐶' },
      { name: 'Kedi Kumu (10 L)', description: 'Topaklaşan bentonit.', price: 210, emoji: '🪣' },
    ] },
  ],
  'ev-yasam': [
    { title: 'Kırtasiye', items: [
      { name: 'Spiralli Defter (A4)', description: '100 yaprak kareli.', price: 85, emoji: '📓' },
      { name: 'Tükenmez Kalem (5\'li)', description: 'Mavi mürekkep.', price: 60, emoji: '🖊️' },
      { name: 'Boya Kalemi Seti (24 Renk)', description: 'Kuru boya.', price: 145, emoji: '🖍️' },
    ] },
  ],
  'kasap-manav': [
    { title: 'Kasap', items: [
      { name: 'Dana Kıyma (500 g)', description: 'Orta yağlı, günlük çekim.', price: 340, emoji: '🥩', popular: true },
      { name: 'Tavuk Göğüs Fileto (1 kg)', description: 'Kemiksiz derisiz.', price: 260, emoji: '🍗' },
    ] },
    { title: 'Manav', items: [
      { name: 'Domates (1 kg)', description: 'Yerli sera domatesi.', price: 45, emoji: '🍅' },
      { name: 'Muz (1 kg)', description: 'İthal muz.', price: 75, emoji: '🍌' },
    ] },
  ],
  su: [
    { title: 'Su', items: [
      { name: 'Damacana Su (19 L)', description: 'Kapıya teslim.', price: 120, emoji: '💧', popular: true },
      { name: 'Pet Su (6 x 1,5 L)', description: 'Doğal kaynak suyu.', price: 65, emoji: '💧' },
      { name: 'Maden Suyu (6 x 200 ml)', description: 'Sade.', price: 55, emoji: '🫧' },
    ] },
  ],
  'bakim-kozmetik': [
    { title: 'Kişisel Bakım', items: [
      { name: 'Nemlendirici Krem (50 ml)', description: 'Tüm cilt tipleri için.', price: 230, emoji: '🧴' },
      { name: 'Şampuan (400 ml)', description: 'Kepeğe karşı.', price: 145, emoji: '🧴' },
      { name: 'Diş Macunu (75 ml)', description: 'Beyazlatıcı.', price: 70, emoji: '🪥' },
    ] },
  ],
  'firin-kuruyemis': [
    { title: 'Kuruyemiş', items: [
      { name: 'Antep Fıstığı (250 g)', description: 'Kavrulmuş tuzlu.', price: 380, emoji: '🥜', popular: true },
      { name: 'Karışık Kuruyemiş (250 g)', description: 'Fındık, badem, kaju, leblebi.', price: 220, emoji: '🥜' },
      { name: 'Kuru Kayısı (250 g)', description: 'Malatya gün kurusu.', price: 150, emoji: '🍑' },
    ] },
  ],
  'yerel-marketler': [
    { title: 'Temel Gıda', items: [
      { name: 'Yumurta (15\'li)', description: 'Gezen tavuk.', price: 115, emoji: '🥚', popular: true },
      { name: 'Süt (1 L)', description: 'Tam yağlı günlük süt.', price: 42, emoji: '🥛' },
      { name: 'Ekmek', description: 'Günlük taze somun.', price: 15, emoji: '🍞' },
    ] },
  ],
}

/** Y-Market kategorileri ve ürünleri */
export const marketCategories = [
  { slug: 'firsatlar', name: 'Fırsatlar', emoji: '💥', color: '#FDE7EE' },
  { slug: 'meyve-sebze', name: 'Meyve & Sebze', emoji: '🍌', color: '#EAF6E3' },
  { slug: 'et-tavuk-sarkuteri', name: 'Et & Tavuk & Şarküteri', emoji: '🥩', color: '#FCE7E7' },
  { slug: 'su-icecek', name: 'Su & İçecek', emoji: '🥤', color: '#E3F2FB' },
  { slug: 'atistirmalik', name: 'Atıştırmalık', emoji: '🍫', color: '#FFF1DC' },
  { slug: 'sut-urunleri', name: 'Süt & Süt Ürünleri', emoji: '🧀', color: '#FFF8DC' },
  { slug: 'kahvaltilik', name: 'Kahvaltılık', emoji: '🥚', color: '#FFF3E0' },
  { slug: 'firindan', name: 'Fırından', emoji: '🥖', color: '#F7EBDD' },
  { slug: 'dondurma', name: 'Dondurma', emoji: '🍦', color: '#E8F4FA' },
  { slug: 'temel-gida', name: 'Temel Gıda', emoji: '🍝', color: '#F3EDE4' },
  { slug: 'temizlik', name: 'Temizlik', emoji: '🧽', color: '#E6F4F1' },
  { slug: 'kisisel-bakim', name: 'Kişisel Bakım', emoji: '🧴', color: '#F1EAF7' },
]

export const marketProducts: Array<{ category: string; name: string; price: number; oldPrice?: number; emoji: string }> = [
  { category: 'meyve-sebze', name: 'Mandalina (1 kg)', price: 74.92, oldPrice: 99.9, emoji: '🍊' },
  { category: 'meyve-sebze', name: 'Limon (1 kg)', price: 69.89, oldPrice: 79.9, emoji: '🍋' },
  { category: 'meyve-sebze', name: 'Maydanoz (Adet)', price: 24.92, oldPrice: 32.9, emoji: '🌿' },
  { category: 'meyve-sebze', name: 'Kapya Biber (500 g)', price: 89.89, oldPrice: 109.9, emoji: '🫑' },
  { category: 'meyve-sebze', name: 'Kabak (500 g)', price: 49.99, emoji: '🥒' },
  { category: 'meyve-sebze', name: 'Çeri Domates (250 g)', price: 52.42, oldPrice: 69.9, emoji: '🍅' },
  { category: 'et-tavuk-sarkuteri', name: 'Piliç Bonfile (750 g)', price: 220.91, oldPrice: 259.9, emoji: '🍗' },
  { category: 'et-tavuk-sarkuteri', name: 'Dana Kuşbaşı (500 g)', price: 389.9, emoji: '🥩' },
  { category: 'et-tavuk-sarkuteri', name: 'Kangal Sucuk (250 g)', price: 179.9, oldPrice: 199.9, emoji: '🌭' },
  { category: 'su-icecek', name: 'Doğal Kaynak Suyu (6 x 1,5 L)', price: 59.9, emoji: '💧' },
  { category: 'su-icecek', name: 'Portakal Suyu (1 L)', price: 64.9, oldPrice: 79.9, emoji: '🧃' },
  { category: 'su-icecek', name: 'Soğuk Çay Şeftali (1,5 L)', price: 45, emoji: '🧋' },
  { category: 'atistirmalik', name: 'Sütlü Çikolata (80 g)', price: 39.9, oldPrice: 49.9, emoji: '🍫' },
  { category: 'atistirmalik', name: 'Patates Cipsi (Parti Boy)', price: 74.9, emoji: '🥔' },
  { category: 'atistirmalik', name: 'Kavrulmuş Fındık (180 g)', price: 115, emoji: '🌰' },
  { category: 'sut-urunleri', name: 'Günlük Süt (1 L)', price: 41.9, emoji: '🥛' },
  { category: 'sut-urunleri', name: 'Kaşar Peyniri (400 g)', price: 169.9, oldPrice: 199.9, emoji: '🧀' },
  { category: 'sut-urunleri', name: 'Süzme Yoğurt (750 g)', price: 89.9, emoji: '🥣' },
  { category: 'kahvaltilik', name: 'Gezen Tavuk Yumurtası (10\'lu)', price: 94.9, emoji: '🥚' },
  { category: 'kahvaltilik', name: 'Çiçek Balı (450 g)', price: 245, oldPrice: 279, emoji: '🍯' },
  { category: 'kahvaltilik', name: 'Siyah Zeytin (500 g)', price: 139.9, emoji: '🫒' },
  { category: 'firindan', name: 'Tam Buğday Ekmeği', price: 32.5, emoji: '🍞' },
  { category: 'firindan', name: 'Simit (2 Adet)', price: 30, emoji: '🥯' },
  { category: 'dondurma', name: 'Kaymaklı Dondurma (500 ml)', price: 119.9, oldPrice: 139.9, emoji: '🍦' },
  { category: 'dondurma', name: 'Çikolatalı Külah Dondurma', price: 35, emoji: '🍦' },
  { category: 'temel-gida', name: 'Spagetti Makarna (500 g)', price: 24.9, emoji: '🍝' },
  { category: 'temel-gida', name: 'Baldo Pirinç (1 kg)', price: 79.9, oldPrice: 94.9, emoji: '🍚' },
  { category: 'temel-gida', name: 'Ayçiçek Yağı (5 L)', price: 489.9, oldPrice: 529.9, emoji: '🌻' },
  { category: 'temizlik', name: 'Bulaşık Deterjanı (750 ml)', price: 59.9, emoji: '🧽' },
  { category: 'temizlik', name: 'Kağıt Havlu (6 Rulo)', price: 109.9, oldPrice: 129.9, emoji: '🧻' },
  { category: 'kisisel-bakim', name: 'Sıvı Sabun (500 ml)', price: 54.9, emoji: '🧴' },
  { category: 'kisisel-bakim', name: 'Diş Fırçası (Orta)', price: 39.9, emoji: '🪥' },
]

export const reviewComments = [
  'Sıcacık geldi, çok lezzetliydi. Kurye de çok kibardı.',
  'Porsiyonlar doyurucu, fiyatına göre gayet iyi.',
  'Teslimat biraz gecikti ama yemek güzeldi.',
  'Her zamanki gibi harika, tekrar sipariş vereceğim.',
  'Soslar biraz azdı, onun dışında memnunum.',
  'Paketleme çok özenliydi, hiçbir şey dökülmemişti.',
  'Beklediğimden lezzetliydi, tavsiye ederim.',
  'Ürün soğuk geldi, biraz hayal kırıklığı oldu.',
  'Hızlı teslimat, sıcak yemek. Teşekkürler!',
  'Fiyat performans açısından çok başarılı.',
]

export const reviewerNames = ['Ayşe K.', 'Mehmet Y.', 'Zeynep A.', 'Can D.', 'Elif S.', 'Burak T.', 'Selin Ö.', 'Emre B.', 'Derya Ç.', 'Kaan E.', 'Merve G.', 'Onur P.']

export const cities = [
  'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Amasya', 'Ankara', 'Antalya', 'Artvin', 'Aydın', 'Balıkesir', 'Bilecik', 'Bingöl', 'Bitlis',
  'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 'Denizli', 'Diyarbakır', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir',
  'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari', 'Hatay', 'Isparta', 'Mersin', 'İstanbul', 'İzmir', 'Kars', 'Kastamonu', 'Kayseri',
  'Kırklareli', 'Kırşehir', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Kahramanmaraş', 'Mardin', 'Muğla', 'Muş', 'Nevşehir',
  'Niğde', 'Ordu', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Şanlıurfa', 'Uşak',
  'Van', 'Yozgat', 'Zonguldak', 'Aksaray', 'Bayburt', 'Karaman', 'Kırıkkale', 'Batman', 'Şırnak', 'Bartın', 'Ardahan', 'Iğdır', 'Yalova',
  'Karabük', 'Kilis', 'Osmaniye', 'Düzce',
]

export const popularCities = ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa']
