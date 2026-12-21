<script setup lang="ts">
/** Gizlilik Politikası (SSG — build sırasında statik HTML üretilir) */
definePageMeta({ layout: 'static' })
useSeoMeta({
  title: 'Gizlilik Politikası',
  description: 'Kişisel verilerin korunması, işlenmesi ve gizlilik politikası.',
  ogTitle: 'Gizlilik Politikası — Yemeksepeti Klon',
  ogDescription: 'Kişisel verilerin korunması, işlenmesi ve gizlilik politikası.',
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-ink-strong">Gizlilik Politikası</h1>
    <p class="mt-2 text-xs text-ink-muted">Son güncelleme: 21 Aralık 2026 · Bu metin eğitim projesi için hazırlanmış örnek bir metindir, hukuki bağlayıcılığı yoktur.</p>
    <h2 class="mt-8 text-xl font-bold">1. Toplanan veriler</h2>
    <p class="mt-2">Hesap oluştururken ad, soyad, e-posta ve telefon bilgileriniz; sipariş verirken teslimat adresiniz ve sipariş içeriğiniz kaydedilir. Kart bilgilerinizin yalnızca son 4 hanesi saklanır.</p>
    <h2 class="mt-8 text-xl font-bold">2. Verilerin işlenme amacı</h2>
    <ul class="mt-2 list-disc space-y-1 pl-6"><li>Siparişlerinizin oluşturulması ve teslim edilmesi</li><li>Hesabınızın yönetilmesi ve güvenliği</li><li>İzin vermeniz halinde kampanya bildirimleri</li></ul>
    <h2 class="mt-8 text-xl font-bold">3. Verilerin saklanması</h2>
    <p class="mt-2">Kullanıcıya özel veriler Firebase Firestore üzerinde, yalnızca sahibinin erişebileceği güvenlik kurallarıyla saklanır. Firebase yapılandırılmadığında veriler yalnızca tarayıcınızın yerel depolama alanında tutulur.</p>
    <h2 class="mt-8 text-xl font-bold">4. Haklarınız</h2>
    <p class="mt-2">Verilerinize erişme, düzeltme ve silinmesini talep etme hakkına sahipsiniz. Taleplerinizi İletişim sayfası üzerinden iletebilirsiniz.</p>
  </div>
</template>
