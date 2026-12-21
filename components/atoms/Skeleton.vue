<script setup lang="ts">
/** Atom: İskelet (skeleton) yükleme bloğu */
withDefaults(defineProps<{ width?: string; height?: string; rounded?: 'sm' | 'md' | 'lg' | 'full' }>(), {
  width: '100%',
  height: '16px',
  rounded: 'md',
})
</script>

<template>
  <span
    class="ys-skeleton block"
    :class="{ 'rounded-sm': rounded === 'sm', 'rounded-md': rounded === 'md', 'rounded-lg': rounded === 'lg', 'rounded-full': rounded === 'full' }"
    :style="{ width, height }"
    aria-hidden="true"
  />
</template>
