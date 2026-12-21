<script setup lang="ts">
import type { Restaurant } from '~/types'
import { formatDistance, priceLevelText } from '~/utils/format'

/** Molecule: Restoran kartı (liste ızgarasındaki kart). Favori durumu prop ile gelir. */
interface Props {
  restaurant: Restaurant
  mode?: 'delivery' | 'pickup'
  favorite?: boolean
  showFavorite?: boolean
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), { mode: 'delivery', favorite: false, showFavorite: false, compact: false })
const emit = defineEmits<{ toggleFavorite: [Restaurant] }>()

const r = computed(() => props.restaurant)
const link = computed(() => `/restoran/${r.value.slug}${props.mode === 'pickup' ? '?tip=gel-al' : ''}`)
</script>

<template>
  <article class="group relative">
    <NuxtLink :to="link" class="block" :aria-label="r.name">
      <div class="relative overflow-hidden rounded-lg">
        <AtomsImage :src="r.image" :alt="r.name" aspect="16 / 9" rounded="lg" class="transition-transform duration-300 group-hover:scale-[1.03]" />
        <div class="absolute bottom-2 right-2 flex gap-1">
          <AtomsBadge v-if="r.isNew" variant="white">Yeni</AtomsBadge>
          <AtomsBadge v-else-if="r.isFeatured" variant="dark">Öne Çıkan</AtomsBadge>
        </div>
        <div v-if="r.isExpress" class="absolute bottom-2 left-2">
          <AtomsBadge variant="white"><AtomsIcon name="bolt" :size="12" class="text-brand" /> Express</AtomsBadge>
        </div>
      </div>
      <div class="mt-2 flex items-start justify-between gap-2">
        <h3 class="flex min-w-0 items-center gap-1.5 text-base font-semibold text-ink-strong">
          <AtomsIcon v-if="r.badges.length" name="percent" :size="16" class="shrink-0 rounded-full bg-brand p-0.5 text-white" />
          <span class="truncate">{{ r.name }}</span>
        </h3>
        <AtomsRating :value="r.rating" :count="r.ratingCount" />
      </div>
      <p class="mt-0.5 flex flex-wrap items-center gap-x-1 text-xs text-ink-muted">
        <template v-if="mode === 'pickup'">
          <span>{{ priceLevelText(r.priceLevel) }}</span><span>·</span><span>{{ r.cuisineLabel }}</span>
          <template v-if="r.isExpress"><span>·</span><span>Express Teslimat</span></template>
        </template>
        <template v-else>
          <span>{{ r.deliveryTimeMin }}-{{ r.deliveryTimeMax }} min</span><span>·</span>
          <span>{{ priceLevelText(r.priceLevel) }}</span><span>·</span>
          <span>Min. sepet tutarı {{ r.minBasket }}TL</span><span>·</span>
          <span class="truncate">{{ r.cuisineLabel }}</span>
        </template>
      </p>
      <p v-if="mode === 'pickup'" class="mt-0.5 flex items-center gap-2 text-xs text-ink-muted">
        <span class="inline-flex items-center gap-1"><AtomsIcon name="clock" :size="13" /> {{ r.deliveryTimeMin - 5 }} dk.</span>
        <span class="inline-flex items-center gap-1"><AtomsIcon name="walk" :size="13" /> {{ formatDistance(r.distanceMeters) }}</span>
      </p>
      <p v-else class="mt-0.5 flex items-center gap-1 text-xs">
        <AtomsIcon name="scooter" :size="14" class="text-ink-muted" />
        <template v-if="r.deliveryFee === 0"><span class="text-brand">Ücretsiz</span></template>
        <template v-else>
          <s class="text-ink-muted">{{ r.deliveryFee.toLocaleString('tr-TR') }}TL</s>
          <span v-if="r.firstOrderFreeDelivery" class="text-brand">İlk siparişte ücretsiz teslimat</span>
        </template>
      </p>
      <div v-if="!compact && r.badges.length" class="mt-1 flex flex-wrap gap-1">
        <AtomsBadge v-for="b in r.badges" :key="b" variant="deal">
          <AtomsIcon name="percent" :size="11" class="rounded-full bg-brand text-white" /> {{ b }}
        </AtomsBadge>
      </div>
    </NuxtLink>
    <button
      v-if="showFavorite"
      type="button"
      class="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-card transition hover:scale-105"
      :aria-label="favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
      :aria-pressed="favorite"
      @click="emit('toggleFavorite', r)"
    >
      <AtomsIcon name="heart" :size="18" :filled="favorite" :class="favorite ? 'text-brand' : 'text-ink'" />
    </button>
  </article>
</template>
