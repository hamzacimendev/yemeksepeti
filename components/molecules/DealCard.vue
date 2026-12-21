<script setup lang="ts">
import type { RestaurantDeal } from '~/types'

/** Molecule: Restoran sayfasındaki "Mevcut fırsatlar" kartı (koyu / açık varyant) */
defineProps<{ deal: RestaurantDeal }>()
</script>

<template>
  <div
    class="relative w-[236px] shrink-0 overflow-hidden rounded-lg border p-3"
    :class="deal.variant === 'dark' ? 'border-ink-strong bg-ink text-white' : 'border-line bg-white text-ink'"
  >
    <p class="flex items-center gap-1.5 text-sm font-semibold" :class="deal.variant === 'light' && 'text-brand'">
      <AtomsIcon name="percent" :size="16" class="rounded-full bg-brand p-0.5 text-white" />
      <span class="truncate">{{ deal.title }}</span>
    </p>
    <p class="mt-1 line-clamp-2 text-xs" :class="deal.variant === 'dark' ? 'text-white/80' : 'text-ink-muted'">
      {{ deal.description }}
    </p>
    <AtomsIcon
      v-if="deal.variant === 'dark'"
      name="percent"
      :size="44"
      class="absolute -bottom-2 -right-1 rotate-12 rounded-full bg-white/10 p-2 text-white/40"
    />
  </div>
</template>
