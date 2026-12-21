<script setup lang="ts">
import type { IconName } from '~/utils/icons'

/** Atom: Yuvarlak ikon buton (kaydırma okları, sepete ekle "+", kapat "x") */
interface Props {
  icon: IconName
  label: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'white' | 'muted' | 'brand' | 'plain'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), { size: 'md', variant: 'white', disabled: false })

const sizeClass = { sm: 'h-7 w-7', md: 'h-9 w-9', lg: 'h-11 w-11' }
const iconSize = { sm: 16, md: 20, lg: 22 }
const variantClass = {
  white: 'bg-white text-ink shadow-card hover:bg-surface-muted',
  muted: 'bg-surface-muted text-ink hover:bg-surface-dim',
  brand: 'bg-brand text-white hover:bg-brand-dark',
  plain: 'text-ink hover:bg-surface-muted',
}
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    :disabled="props.disabled"
    class="inline-flex items-center justify-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-40"
    :class="[sizeClass[props.size], variantClass[props.variant]]"
  >
    <AtomsIcon :name="icon" :size="iconSize[props.size]" />
  </button>
</template>
