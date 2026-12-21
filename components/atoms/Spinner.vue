<script setup lang="ts">
/** Atom: Yükleniyor göstergesi */
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 28, label: 'Yükleniyor' })
</script>

<template>
  <span role="status" class="inline-flex items-center justify-center">
    <span
      class="animate-spin rounded-full border-[3px] border-brand-200 border-t-brand"
      :style="{ width: `${size}px`, height: `${size}px` }"
    />
    <span class="sr-only">{{ label }}</span>
  </span>
</template>
