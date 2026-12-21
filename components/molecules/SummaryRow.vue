<script setup lang="ts">
import { formatPrice } from '~/utils/format'

/** Molecule: Tutar satırı — "Ara Toplam 800 TL", "İndirim -225 TL", "Teslimat Ücretsiz" */
interface Props {
  label: string
  value: number
  variant?: 'default' | 'discount' | 'total' | 'free'
  hint?: string
}

const props = withDefaults(defineProps<Props>(), { variant: 'default', hint: undefined })
const text = computed(() => {
  if (props.variant === 'free' || (props.variant === 'default' && props.value === 0 && props.label.includes('Teslimat'))) return 'Ücretsiz'
  if (props.variant === 'discount') return `- ${formatPrice(props.value)}`
  return formatPrice(props.value)
})
</script>

<template>
  <div class="flex items-baseline justify-between gap-3" :class="variant === 'total' ? 'text-base font-bold text-ink-strong' : 'text-sm text-ink'">
    <span>
      {{ label }}
      <span v-if="hint" class="text-xs font-normal text-ink-muted">{{ hint }}</span>
    </span>
    <span :class="{ 'text-brand': variant === 'discount' || text === 'Ücretsiz' }">{{ text }}</span>
  </div>
</template>
