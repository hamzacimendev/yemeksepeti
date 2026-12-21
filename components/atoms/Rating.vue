<script setup lang="ts">
/** Atom: Puan gösterimi — pembe yıldız, puan ve (yorum sayısı) */
interface Props {
  value: number
  count?: number
  size?: 'sm' | 'md'
  showMax?: boolean
}

const props = withDefaults(defineProps<Props>(), { count: undefined, size: 'sm', showMax: false })

const countText = computed(() => {
  if (props.count === undefined) return ''
  return props.count >= 100 ? `(${Math.floor(props.count / 100) * 100}+)` : `(${props.count})`
})
</script>

<template>
  <span class="inline-flex items-center gap-1 whitespace-nowrap" :class="size === 'sm' ? 'text-xs' : 'text-sm'">
    <AtomsIcon name="star" :size="size === 'sm' ? 14 : 16" filled class="text-brand" :stroke-width="0" />
    <span class="font-semibold text-ink">{{ value.toLocaleString('tr-TR') }}<template v-if="showMax">/5</template></span>
    <span v-if="countText" class="text-ink-muted">{{ countText }}</span>
  </span>
</template>
