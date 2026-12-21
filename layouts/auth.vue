<script setup lang="ts">
/** Template: Sade kimlik doğrulama iskeleti — yalnızca logo, ortalanmış kart ve kısa footer */
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface-muted">
    <header class="bg-white shadow-header">
      <div class="container flex h-16 items-center justify-between">
        <AtomsLogo />
        <NuxtLink to="/" class="text-sm font-semibold text-ink hover:text-brand">Ana sayfaya dön</NuxtLink>
      </div>
    </header>
    <main class="flex flex-1 items-start justify-center px-4 py-10 md:py-16">
      <div class="w-full max-w-[460px] rounded-xl bg-white p-6 shadow-card md:p-8">
        <slot />
      </div>
    </main>
    <footer class="py-6 text-center text-xs text-ink-muted">
      © Yemeksepeti Klon ·
      <NuxtLink to="/kullanim-kosullari" class="underline">Kullanım Koşulları</NuxtLink> ·
      <NuxtLink to="/gizlilik-politikasi" class="underline">Gizlilik</NuxtLink>
    </footer>
    <OrganismsGlobalOverlays />
  </div>
</template>
