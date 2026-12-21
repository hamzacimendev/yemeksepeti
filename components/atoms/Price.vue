<script setup lang="ts">
/** Atom: Fiyat — "1.220 TL" biçimi; isteğe bağlı üstü çizili eski fiyat */
interface Props {
  value: number
  oldValue?: number
  size?: 'sm' | 'md' | 'lg'
  highlight?: boolean
  decimals?: boolean
}

const props = withDefaults(defineProps<Props>(), { oldValue: undefined, size: 'md', highlight: false, decimals: false })

const fmt = (n: number) =>
  `${n.toLocaleString('tr-TR', {
    minimumFractionDigits: props.decimals || !Number.isInteger(n) ? 2 : 0,
    maximumFractionDigits: 2,
  })} TL`

const sizeClass = { sm: 'text-xs', md: 'text-sm', lg: 'text-xl' }
</script>

<template>
  <span class="inline-flex flex-wrap items-baseline gap-x-1.5" :class="sizeClass[size]">
    <span class="font-semibold" :class="highlight || oldValue ? 'text-brand' : 'text-ink'">{{ fmt(value) }}</span>
    <s v-if="oldValue && oldValue > value" class="text-ink-soft" :class="size === 'lg' ? 'text-sm' : 'text-xs'">{{ fmt(oldValue) }}</s>
  </span>
</template>
