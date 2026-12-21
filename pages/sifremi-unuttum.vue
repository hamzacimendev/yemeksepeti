<script setup lang="ts">
/** Şifre sıfırlama (CSR, guest middleware) — Firebase sendPasswordResetEmail */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Şifremi Unuttum', description: 'Şifre sıfırlama bağlantısı alın.', robots: 'noindex' })
</script>

<template>
  <div>
    <h1 class="mb-4 text-2xl font-bold text-ink-strong">Şifremi Unuttum</h1>
    <OrganismsForgotPasswordForm @back="navigateTo('/giris')" />
  </div>
</template>
