<script setup lang="ts">
/** İade ve Değişim Koşulları (SSG — build sırasında statik HTML üretilir) */
definePageMeta({ layout: 'static' })
useSeoMeta({
  title: 'İade ve Değişim Koşulları',
  description: 'Hatalı, eksik veya hasarlı teslim edilen siparişler için iade ve değişim koşulları.',
  ogTitle: 'İade ve Değişim Koşulları — Yemeksepeti Klon',
  ogDescription: 'Hatalı, eksik veya hasarlı teslim edilen siparişler için iade ve değişim koşulları.',
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-ink-strong">İade ve Değişim Koşulları</h1>
    <p class="mt-2 text-xs text-ink-muted">Son güncelleme: 21 Aralık 2026 · Bu metin eğitim projesi için hazırlanmış örnek bir metindir, hukuki bağlayıcılığı yoktur.</p>
    <h2 class="mt-8 text-xl font-bold">Yemek siparişleri</h2>
    <p class="mt-2">Yemek siparişleri çabuk bozulabilen ürünler olduğundan cayma hakkı kapsamı dışındadır. Ancak eksik, hatalı veya hasarlı teslimatlarda teslimattan itibaren 24 saat içinde bildirimde bulunmanız halinde ücret iadesi ya da yeniden gönderim yapılır.</p>
    <h2 class="mt-8 text-xl font-bold">Market siparişleri</h2>
    <p class="mt-2">Ambalajı açılmamış, son kullanma tarihi geçmemiş market ürünlerini teslimattan itibaren 14 gün içinde iade edebilirsiniz. Taze ürünler (meyve, sebze, et) iade kapsamı dışındadır.</p>
    <h2 class="mt-8 text-xl font-bold">İade süreci</h2>
    <ol class="mt-2 list-decimal space-y-1 pl-6"><li>Önceki Siparişlerim sayfasından ilgili siparişi açın.</li><li>"Canlı destek" ile talebinizi iletin.</li><li>Onaylanan iadeler 3-7 iş günü içinde ödeme yönteminize yansır.</li></ol>
  </div>
</template>
