<script setup lang="ts">
/** Template: Hesap alanı — header + solda (mobilde üstte) yan menü + sağda alt sayfa içeriği */
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface-muted">
    <OrganismsHeader :show-nav="false" :show-search="false" />
    <main class="container flex-1 py-6 md:py-10">
      <div class="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div class="lg:sticky lg:top-24 lg:self-start">
          <OrganismsAccountSidebar />
        </div>
        <div class="min-w-0">
          <slot />
        </div>
      </div>
    </main>
    <OrganismsFooter compact />
    <OrganismsGlobalOverlays />
  </div>
</template>
