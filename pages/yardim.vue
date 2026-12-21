<script setup lang="ts">
/** S.S.S. ve Yardım Merkezi (SSG) — aranabilir, kategorili akordeon */
definePageMeta({ layout: 'static' })
useSeoMeta({
  title: 'Sıkça Sorulan Sorular ve Yardım',
  description: 'Sipariş, ödeme, teslimat, hesap ve kampanyalarla ilgili sıkça sorulan sorular.',
  ogTitle: 'S.S.S. — Yemeksepeti Klon',
  ogDescription: 'Siparişinizle ilgili merak ettikleriniz.',
})

interface Faq {
  q: string
  a: string
}
const groups: Array<{ title: string; items: Faq[] }> = [
  {
    title: 'Sipariş',
    items: [
      { q: 'Nasıl sipariş verebilirim?', a: 'Adresinizi seçin, restoran listesinden bir restoran açın, ürünleri sepetinize ekleyin ve "Sepeti Onayla" butonuyla ödeme adımlarına geçin. Adres, teslimat ve ödeme adımlarını tamamladığınızda siparişiniz oluşturulur.' },
      { q: 'Verdiğim bir siparişin detaylarını nasıl görebilirim?', a: 'Sağ üstteki hesap menüsünden "Önceki Siparişlerim" sayfasına gidin ve detayını görmek istediğiniz siparişe tıklayın.' },
      { q: 'Önceki siparişlerimi nasıl kolayca tekrarlayabilirim?', a: 'Önceki Siparişlerim sayfasında ilgili siparişin altındaki "Siparişi Tekrarla" butonuna basmanız yeterlidir; ürünler aynı seçeneklerle sepetinize eklenir.' },
      { q: 'Sepetimden ürün silmek istiyorum.', a: 'Sepetteki ürünün yanındaki adet seçicide "−" butonuna basın. Adet 1 iken çöp kutusu ikonuna basarsanız ürün sepetten kaldırılır.' },
      { q: 'Farklı restoranlardan aynı sepete ürün ekleyebilir miyim?', a: 'Hayır. Sepetiniz tek bir restorana bağlıdır. Başka bir restorandan ürün eklemek istediğinizde mevcut sepetinizin temizlenmesi için onayınız istenir.' },
    ],
  },
  {
    title: 'Ödeme',
    items: [
      { q: 'Hangi ödeme yöntemlerini kullanabilirim?', a: 'Online kredi / banka kartı, kapıda kredi kartı, kapıda nakit ve yemek kartı seçenekleri bulunur. Bu projede ödeme simüle edilir; gerçek bir tahsilat yapılmaz.' },
      { q: 'Kupon kodunu nasıl kullanırım?', a: 'Ödeme sayfasındaki "Kullanabileceğiniz Kuponlar" alanından kuponunuzu seçip "Uygula" butonuna basın. Kuponun minimum sepet tutarı karşılanmalıdır.' },
      { q: 'Kart bilgilerim saklanıyor mu?', a: 'Hayır. Kart numarasının yalnızca son 4 hanesi sipariş kaydında görüntüleme amacıyla tutulur.' },
    ],
  },
  {
    title: 'Teslimat',
    items: [
      { q: 'Minimum sepet tutarı nedir?', a: 'Her restoranın minimum sepet tutarı restoran sayfasında ve kartında gösterilir. Sepetiniz bu tutarın altındaysa ne kadar eklemeniz gerektiği sepette yazar.' },
      { q: 'Gel Al nedir?', a: 'Gel Al seçeneğinde siparişinizi kuryeyle beklemek yerine restorandan kendiniz teslim alırsınız. Gel Al siparişlerine özel indirimler bulunur.' },
      { q: 'Siparişim ulaşmazsa ne yapmalıyım?', a: '"Önceki Siparişlerim" bölümünden siparişinizi açın ve "Canlı destek" butonuyla bize ulaşın.' },
    ],
  },
  {
    title: 'Hesap',
    items: [
      { q: 'Şifremi unuttum, ne yapmalıyım?', a: 'Giriş ekranındaki "Şifremi unuttum" bağlantısına tıklayın ve e-posta adresinizi girin. Şifre sıfırlama bağlantısı e-posta adresinize gönderilir.' },
      { q: 'Farklı bir şehir için adres ekleyebilir miyim?', a: 'Evet. "Adreslerim" sayfasından ya da adres seçim penceresindeki "Yeni adres ekle" bağlantısından istediğiniz kadar adres kaydedebilirsiniz.' },
      { q: 'Favori restoranlarımı nasıl görürüm?', a: 'Restoran kartındaki kalp ikonuna basarak favorilerinize ekleyebilir, "Favorilerim" sayfasından hepsini görebilirsiniz.' },
    ],
  },
]

const search = ref('')
const openKey = ref<string | null>('0-0')
const filtered = computed(() => {
  const q = search.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return groups
  return groups
    .map((g) => ({ ...g, items: g.items.filter((i) => `${i.q} ${i.a}`.toLocaleLowerCase('tr-TR').includes(q)) }))
    .filter((g) => g.items.length)
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-ink-strong">Sıkça Sorulan Sorular</h1>
    <p class="mt-2 text-ink-muted">Aradığınız cevabı bulamazsanız <NuxtLink to="/iletisim" class="text-brand underline">bize yazın</NuxtLink>.</p>
    <MoleculesSearchBar v-model="search" class="mt-6" placeholder="Soru ara (ör. kupon, şifre, teslimat)" />
    <MoleculesEmptyState v-if="!filtered.length" title="Sonuç bulunamadı" :description="`'${search}' ile ilgili soru yok.`" icon="help" />
    <section v-for="(g, gi) in filtered" :key="g.title" class="mt-8">
      <h2 class="mb-3 text-lg font-bold text-ink-strong">{{ g.title }}</h2>
      <div class="divide-y divide-line rounded-lg border border-line">
        <div v-for="(item, ii) in g.items" :key="item.q">
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-bold text-ink-strong"
            :aria-expanded="openKey === `${gi}-${ii}`"
            @click="openKey = openKey === `${gi}-${ii}` ? null : `${gi}-${ii}`"
          >
            {{ item.q }}
            <AtomsIcon :name="openKey === `${gi}-${ii}` ? 'chevron-up' : 'chevron-down'" :size="18" />
          </button>
          <p v-show="openKey === `${gi}-${ii}` || search" class="px-4 pb-4 text-sm">{{ item.a }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
