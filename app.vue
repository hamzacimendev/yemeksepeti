<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'tr' },
  titleTemplate: (title) => (title ? `${title} | Yemeksepeti Klon` : 'Yemeksepeti Klon'),
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
