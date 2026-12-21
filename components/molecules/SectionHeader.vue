<script setup lang="ts">
/** Molecule: Bölüm başlığı + "Tümünü Gör" bağlantısı */
withDefaults(defineProps<{ title: string; linkText?: string; to?: string; variant?: 'display' | 'section' }>(), {
  linkText: 'Tümünü Gör',
  to: undefined,
  variant: 'display',
})
</script>

<template>
  <div class="mb-4 flex items-end justify-between gap-4">
    <AtomsHeading :variant="variant">{{ title }}</AtomsHeading>
    <NuxtLink v-if="to" :to="to" class="whitespace-nowrap text-sm font-semibold text-ink hover:text-brand">{{ linkText }}</NuxtLink>
    <slot name="actions" />
  </div>
</template>
