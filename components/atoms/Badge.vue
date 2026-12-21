<script setup lang="ts">
/** Atom: Küçük rozet — kartlardaki pembe kampanya etiketi, "Zorunlu", "Yeni", "Öne Çıkan" */
interface Props {
  variant?: 'deal' | 'neutral' | 'dark' | 'brand' | 'success' | 'white'
  size?: 'xs' | 'sm'
}

withDefaults(defineProps<Props>(), { variant: 'neutral', size: 'xs' })

const variants = {
  deal: 'bg-brand-100 text-brand',
  neutral: 'bg-surface-dim text-ink',
  dark: 'bg-ink-strong/80 text-white',
  brand: 'bg-brand text-white',
  success: 'bg-success/10 text-success',
  white: 'bg-white text-ink shadow-card',
}
</script>

<template>
  <span
    class="inline-flex items-center gap-1 whitespace-nowrap rounded-pill font-semibold"
    :class="[variants[variant], size === 'xs' ? 'px-2 py-0.5 text-2xs' : 'px-2.5 py-1 text-xs']"
  >
    <slot />
  </span>
</template>
