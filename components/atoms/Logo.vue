<script setup lang="ts">
/**
 * Atom: Site logosu. Hedef sitenin logo dosyası kullanılmaz;
 * italik kalın yazı + "klon" etiketiyle özgün bir kelime işareti çizilir.
 */
withDefaults(defineProps<{ size?: 'sm' | 'md'; to?: string }>(), { size: 'md', to: '/' })
</script>

<template>
  <NuxtLink :to="to" class="inline-flex items-start gap-0.5 font-bold italic tracking-tight text-brand" aria-label="Yemeksepeti Klon ana sayfa">
    <span :class="size === 'md' ? 'text-[22px] leading-7' : 'text-lg leading-6'">Yemeksepeti</span>
    <span class="rounded bg-brand px-1 text-[9px] font-semibold not-italic leading-[14px] text-white">klon</span>
  </NuxtLink>
</template>
