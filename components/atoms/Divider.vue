<script setup lang="ts">
/** Atom: Ayraç — düz çizgi ya da ortasında yazı ("ya da") */
withDefaults(defineProps<{ label?: string; spacing?: 'sm' | 'md' | 'lg' }>(), { label: undefined, spacing: 'md' })
</script>

<template>
  <div
    class="flex items-center gap-3 text-xs text-ink-muted"
    :class="{ 'my-2': spacing === 'sm', 'my-4': spacing === 'md', 'my-8': spacing === 'lg' }"
    role="separator"
  >
    <span class="h-px flex-1 bg-line" />
    <template v-if="label">
      <span>{{ label }}</span>
      <span class="h-px flex-1 bg-line" />
    </template>
  </div>
</template>
