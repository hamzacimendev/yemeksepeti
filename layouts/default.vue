<script setup lang="ts">
/**
 * Template: Varsayılan iskelet — header (sekmeli) + içerik + footer.
 * Sayfa, header ayarlarını definePageMeta({ header: { nav: false } }) ile değiştirebilir.
 */
const route = useRoute()
const headerNav = computed(() => route.meta.headerNav !== false)
const headerSearch = computed(() => route.meta.headerSearch !== false)
const muted = computed(() => route.meta.mutedBackground === true)
</script>

<template>
  <div class="flex min-h-screen flex-col" :class="muted ? 'bg-surface-muted' : 'bg-white'">
    <OrganismsHeader :show-nav="headerNav" :show-search="headerSearch" />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <OrganismsFooter />
    <OrganismsGlobalOverlays />
  </div>
</template>
