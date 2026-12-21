<script setup lang="ts">
/** Atom: Sayı rozeti (sepet ikonundaki kırmızı sayı) */
defineProps<{ count: number }>()
</script>

<template>
  <span
    v-if="count > 0"
    class="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold leading-none text-white"
  >
    {{ count > 99 ? '99+' : count }}
  </span>
</template>
