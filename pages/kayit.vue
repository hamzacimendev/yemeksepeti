<script setup lang="ts">
/** Kayıt (CSR, guest middleware) */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Kayıt Ol', description: 'Ücretsiz hesap oluşturun, ilk siparişinizde ücretsiz teslimat kazanın.', robots: 'noindex' })

const route = useRoute()
const redirect = computed(() => (typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/'))
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-ink-strong">Kayıt Ol</h1>
    <p class="mb-6 mt-1 text-sm text-ink">İlk siparişinde ücretsiz teslimat için hemen hesap oluştur.</p>
    <OrganismsRegisterForm :redirect="redirect" @login="navigateTo({ path: '/giris', query: route.query })" />
  </div>
</template>
