<script setup lang="ts">
import type { Coupon } from '~/types'
import { formatPrice } from '~/utils/format'

/** Molecule: Kupon kartı ("Kullanabileceğiniz Kuponlar") */
interface Props {
  coupon: Coupon
  applied?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), { applied: false, disabled: false })
const emit = defineEmits<{ apply: [Coupon]; remove: [] }>()
</script>

<template>
  <div class="w-[260px] shrink-0 rounded-lg border bg-white p-3 shadow-card" :class="applied ? 'border-brand' : 'border-line'">
    <div class="flex gap-2">
      <AtomsIcon name="ticket" :size="26" class="shrink-0 text-brand" />
      <div class="min-w-0">
        <p class="line-clamp-1 text-sm font-semibold text-ink-strong">{{ coupon.title }}</p>
        <p class="mt-0.5 flex items-center gap-2 text-sm">
          <span class="font-bold">{{ formatPrice(coupon.amount, { decimals: true }) }}</span>
          <AtomsBadge variant="neutral">{{ coupon.code }}</AtomsBadge>
        </p>
      </div>
    </div>
    <div class="mt-2 flex items-center justify-between gap-2">
      <span class="rounded-pill border border-line px-2 py-0.5 text-2xs text-ink-muted">Min. sepet {{ formatPrice(coupon.minBasket) }}</span>
      <button
        v-if="!applied"
        type="button"
        class="text-sm font-bold text-ink disabled:text-ink-soft"
        :disabled="disabled"
        @click="emit('apply', coupon)"
      >
        Uygula
      </button>
      <button v-else type="button" class="text-sm font-bold text-brand" @click="emit('remove')">Kaldır</button>
    </div>
  </div>
</template>
