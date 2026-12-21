<script setup lang="ts">
/**
 * Hesap alanı üst rotası (CSR) — iç içe (nested) rotaların kabuğu.
 * Alt sayfalar <NuxtPage /> içinde render edilir; layout ve auth middleware tüm alt rotalara uygulanır.
 */
definePageMeta({ layout: 'account', middleware: 'auth' })
</script>

<template>
  <NuxtPage />
</template>
