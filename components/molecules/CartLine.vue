<script setup lang="ts">
import type { CartItem } from '~/types'
import { formatPrice } from '~/utils/format'

/** Molecule: Sepet satırı — adet, ürün adı, seçimler, fiyat ve adet seçici */
interface Props {
  item: CartItem
  editable?: boolean
}

const props = withDefaults(defineProps<Props>(), { editable: true })
const emit = defineEmits<{ updateQuantity: [key: string, quantity: number]; remove: [key: string] }>()

const quantity = computed({
  get: () => props.item.quantity,
  set: (q: number) => emit('updateQuantity', props.item.key, q),
})
const lineTotal = computed(() => props.item.unitPrice * props.item.quantity)
</script>

<template>
  <div class="flex gap-3 py-3">
    <div class="min-w-0 flex-1">
      <p class="text-sm text-ink-strong">
        <span class="font-semibold">{{ item.quantity }} x</span> {{ item.name }}
      </p>
      <ul v-if="item.selectedOptions.length" class="mt-1 space-y-0.5 text-xs text-ink-muted">
        <li v-for="opt in item.selectedOptions" :key="opt.option.id">+ {{ opt.option.name }}</li>
      </ul>
      <p v-if="item.note" class="mt-1 text-xs italic text-ink-muted">Not: {{ item.note }}</p>
      <MoleculesQuantitySelector
        v-if="editable"
        v-model="quantity"
        class="mt-2"
        size="sm"
        removable
        @remove="emit('remove', item.key)"
      />
    </div>
    <span class="whitespace-nowrap text-sm font-semibold text-ink">{{ formatPrice(lineTotal) }}</span>
  </div>
</template>
