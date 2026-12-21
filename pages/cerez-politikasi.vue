<script setup lang="ts">
/** Çerez Politikası (SSG — build sırasında statik HTML üretilir) */
definePageMeta({ layout: 'static' })
useSeoMeta({
  title: 'Çerez Politikası',
  description: 'Uygulamada kullanılan çerezler ve yerel depolama hakkında bilgilendirme.',
  ogTitle: 'Çerez Politikası — Yemeksepeti Klon',
  ogDescription: 'Uygulamada kullanılan çerezler ve yerel depolama hakkında bilgilendirme.',
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-ink-strong">Çerez Politikası</h1>
    <p class="mt-2 text-xs text-ink-muted">Son güncelleme: 21 Aralık 2026 · Bu metin eğitim projesi için hazırlanmış örnek bir metindir, hukuki bağlayıcılığı yoktur.</p>
    <h2 class="mt-8 text-xl font-bold">Hangi verileri tarayıcınızda saklıyoruz?</h2>
    <ul class="mt-2 list-disc space-y-1 pl-6"><li><strong>Sepet:</strong> Giriş yapmadan eklediğiniz ürünler (localStorage).</li><li><strong>Oturum:</strong> Firebase Authentication oturum bilgisi (IndexedDB).</li><li><strong>Demo modu:</strong> Firebase yapılandırılmadığında hesap ve sipariş verileri (localStorage).</li></ul>
    <h2 class="mt-8 text-xl font-bold">Üçüncü taraf çerezler</h2>
    <p class="mt-2">Uygulamada reklam veya izleme çerezi kullanılmaz. Yalnızca yazı tipi için Google Fonts kullanılır.</p>
    <h2 class="mt-8 text-xl font-bold">Çerezleri nasıl silebilirim?</h2>
    <p class="mt-2">Tarayıcı ayarlarınızdan site verilerini temizleyebilirsiniz. Bu işlem sepetinizi ve oturumunuzu sıfırlar.</p>
  </div>
</template>
