<script setup lang="ts">
/** Giriş (CSR, guest middleware) */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Giriş Yap', description: 'Hesabınıza giriş yapın.', robots: 'noindex' })

const route = useRoute()
const auth = useAuthStore()
const redirect = computed(() => (typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/'))
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-ink-strong">Giriş Yap</h1>
    <p class="mb-6 mt-1 text-sm text-ink">Siparişlerini takip etmek ve adreslerini kaydetmek için giriş yap.</p>
    <p v-if="auth.backendKind === 'local'" class="mb-4 rounded-lg bg-surface-muted p-3 text-xs text-ink">
      <strong>Demo modu:</strong> test@ys-klon.dev / Test1234 ile giriş yapabilirsiniz.
    </p>
    <OrganismsLoginForm :redirect="redirect" @forgot="navigateTo('/sifremi-unuttum')" @register="navigateTo({ path: '/kayit', query: route.query })" />
  </div>
</template>
