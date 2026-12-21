<script setup lang="ts">
/** Template: Ödeme iskeleti — sade header, adım göstergesi için slot, gri zemin, kısa footer */
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface-muted">
    <OrganismsHeader :show-nav="false" :show-search="false" :show-address="false" />
    <div class="border-b border-line bg-white">
      <div class="container py-4">
        <slot name="steps" />
      </div>
    </div>
    <main class="container flex-1 py-6 md:py-8">
      <slot />
    </main>
    <OrganismsFooter compact />
    <OrganismsGlobalOverlays />
  </div>
</template>
