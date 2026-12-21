<script setup lang="ts">
/** Kullanım Koşulları (SSG — build sırasında statik HTML üretilir) */
definePageMeta({ layout: 'static' })
useSeoMeta({
  title: 'Kullanım Koşulları',
  description: 'Yemeksepeti Klon kullanım koşulları ve üyelik sözleşmesi.',
  ogTitle: 'Kullanım Koşulları — Yemeksepeti Klon',
  ogDescription: 'Yemeksepeti Klon kullanım koşulları ve üyelik sözleşmesi.',
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-ink-strong">Kullanım Koşulları</h1>
    <p class="mt-2 text-xs text-ink-muted">Son güncelleme: 21 Aralık 2026 · Bu metin eğitim projesi için hazırlanmış örnek bir metindir, hukuki bağlayıcılığı yoktur.</p>
    <h2 class="mt-8 text-xl font-bold">1. Taraflar ve kapsam</h2>
    <p class="mt-2">Bu koşullar, Yemeksepeti Klon eğitim uygulamasını kullanan tüm ziyaretçi ve üyeler için geçerlidir. Uygulama ticari değildir ve gerçek sipariş kabul etmez.</p>
    <h2 class="mt-8 text-xl font-bold">2. Üyelik</h2>
    <p class="mt-2">Üyelik için verdiğiniz bilgilerin doğru olması gerekir. Hesabınızın güvenliğinden siz sorumlusunuz.</p>
    <h2 class="mt-8 text-xl font-bold">3. Siparişler ve fiyatlar</h2>
    <p class="mt-2">Gösterilen restoran, ürün ve fiyatlar örnek verilerdir. Ödeme, teslimat ve stok işlemleri simüle edilir.</p>
    <h2 class="mt-8 text-xl font-bold">4. Fikri mülkiyet</h2>
    <p class="mt-2">Uygulamadaki kod ve tasarım öğeleri eğitim amacıyla hazırlanmıştır. Hedef sitenin marka ve görselleri kullanılmamıştır.</p>
  </div>
</template>
