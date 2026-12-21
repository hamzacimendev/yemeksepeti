<script setup lang="ts">
import type { PriceLevel, RestaurantSort, SelectOption } from '~/types'

/**
 * Organism: "Filtrele" paneli — Sıralama, Hızlı filtreler, Mutfak, Fiyat aralığı / Mağaza türleri.
 * Durum URL'de tutulur (useRestaurantFilters); masaüstünde yan panel, mobilde çekmece içinde kullanılır.
 */
const props = withDefaults(defineProps<{ variant?: 'delivery' | 'pickup' | 'shop'; showCuisines?: boolean }>(), {
  variant: 'delivery',
  showCuisines: true,
})

const catalog = useCatalogStore()
const { state, update, reset, activeCount } = useRestaurantFilters()

const sortOptions: SelectOption<RestaurantSort>[] = [
  { label: 'Önerilen (Varsayılan)', value: 'recommended' },
  { label: 'Teslimat Süresi', value: 'delivery_time' },
  { label: 'Mesafe', value: 'distance' },
  { label: 'Restoran Puanı', value: 'rating' },
]

const cuisineOptions = computed<SelectOption[]>(() =>
  [...catalog.cuisines].sort((a, b) => a.name.localeCompare(b.name, 'tr')).map((c) => ({ label: c.name, value: c.slug })),
)
const shopOptions = computed<SelectOption[]>(() => catalog.shopCategories.map((c) => ({ label: c.name, value: c.slug })))

const sort = computed({ get: () => state.value.sort, set: (v: RestaurantSort) => update({ sort: v }) })
const cuisines = computed({ get: () => state.value.cuisines, set: (v: string[]) => update({ cuisines: v }) })
const shopCategories = computed({ get: () => state.value.shopCategories, set: (v: string[]) => update({ shopCategories: v }) })

function togglePrice(level: PriceLevel) {
  const list = state.value.priceLevels
  update({ priceLevels: list.includes(level) ? list.filter((l) => l !== level) : [...list, level] })
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold text-ink-strong">Filtrele</h2>
      <button v-if="activeCount" type="button" class="text-sm font-semibold text-brand" @click="reset">Temizle ({{ activeCount }})</button>
    </div>

    <MoleculesRadioGroup v-if="props.variant !== 'shop'" v-model="sort" title="Sıralama" name="sort" :options="sortOptions" />

    <fieldset>
      <legend class="mb-3 text-sm font-semibold text-ink-strong">Hızlı filtreler</legend>
      <div class="flex flex-wrap gap-2">
        <template v-if="props.variant === 'delivery'">
          <AtomsChip :active="state.express" size="sm" @click="update({ express: !state.express })">
            <AtomsIcon name="bolt" :size="14" /> Express teslimat
          </AtomsChip>
          <AtomsChip :active="state.freeDelivery" size="sm" @click="update({ freeDelivery: !state.freeDelivery })">
            <AtomsIcon name="scooter" :size="14" /> Ücretsiz teslimat
          </AtomsChip>
        </template>
        <AtomsCheckbox
          v-else
          :model-value="state.acceptsCoupon"
          label="Kupon kabul ediyor"
          @update:model-value="update({ acceptsCoupon: $event })"
        />
      </div>
    </fieldset>

    <MoleculesFilterCheckList
      v-if="props.variant === 'shop'"
      v-model="shopCategories"
      title="Mağaza türleri"
      :options="shopOptions"
      :initial-visible="12"
    />
    <MoleculesFilterCheckList
      v-else-if="showCuisines"
      v-model="cuisines"
      title="Mutfak"
      :options="cuisineOptions"
      searchable
      search-placeholder="Mutfak arayın"
      :initial-visible="9"
    />

    <fieldset v-if="props.variant !== 'shop'">
      <legend class="mb-3 text-sm font-semibold text-ink-strong">Fiyat Aralığı</legend>
      <div class="flex gap-2">
        <AtomsChip
          v-for="level in ([1, 2, 3] as const)"
          :key="level"
          size="sm"
          :active="state.priceLevels.includes(level)"
          :aria-label="`Fiyat seviyesi ${level}`"
          @click="togglePrice(level)"
        >
          {{ '₺'.repeat(level) }}
        </AtomsChip>
      </div>
    </fieldset>
  </div>
</template>
