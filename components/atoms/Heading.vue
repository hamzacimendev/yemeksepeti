<script setup lang="ts">
/** Atom: Başlık — sitedeki ince, büyük bölüm başlıkları ("Kampanyalar", "Tüm Restoranlar") */
withDefaults(defineProps<{ level?: 1 | 2 | 3; variant?: 'display' | 'section' | 'card' }>(), { level: 2, variant: 'section' })
</script>

<template>
  <component
    :is="`h${level}`"
    class="text-ink-strong"
    :class="{
      'text-2xl font-normal md:text-[28px] md:leading-9': variant === 'display',
      'text-xl font-bold': variant === 'section',
      'text-base font-bold': variant === 'card',
    }"
  >
    <slot />
  </component>
</template>
