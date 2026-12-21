<script setup lang="ts">
import type { PaginatedResponse, Restaurant } from '~/types'

/**
 * Organism: Restoran ızgarası — yükleme (skeleton), hata, boş durum ve sayfalama dahil.
 * Favori butonunu favorites store'una bağlar.
 */
interface Props {
  result: PaginatedResponse<Restaurant> | null | undefined
  pending: boolean
  error: unknown
  mode?: 'delivery' | 'pickup'
  title?: string
  emptyTitle?: string
  columns?: 2 | 3 | 4
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'delivery',
  title: undefined,
  emptyTitle: 'Aradığınız kriterlere uygun restoran bulunamadı',
  columns: 3,
})
const emit = defineEmits<{ retry: []; page: [number]; reset: [] }>()

const favorites = useFavoritesStore()
const auth = useAuthStore()
const { requireLogin } = useAuth()
const toast = useToast()

async function toggleFavorite(r: Restaurant) {
  if (!requireLogin()) return
  try {
    const result = await favorites.toggle(r)
    toast.success(result === 'added' ? `${r.name} favorilere eklendi.` : `${r.name} favorilerden çıkarıldı.`)
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'İşlem başarısız.')
  }
}

const gridClass = computed(() =>
  props.columns === 4 ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : props.columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3',
)
const errorInfo = computed(() => (props.error ? apiErrorInfo(props.error) : null))
</script>

<template>
  <section>
    <div v-if="title" class="mb-4 flex items-end justify-between gap-3">
      <AtomsHeading variant="display">{{ title }}</AtomsHeading>
      <span v-if="result && !pending" class="text-sm text-ink-muted">{{ result.meta.total }} sonuç</span>
    </div>

    <div v-if="pending" class="grid gap-x-4 gap-y-8" :class="gridClass">
      <MoleculesRestaurantCardSkeleton v-for="n in 6" :key="n" />
    </div>

    <MoleculesErrorState v-else-if="errorInfo" :message="errorInfo.message" @retry="emit('retry')" />

    <MoleculesEmptyState
      v-else-if="!result || result.data.length === 0"
      :title="emptyTitle"
      description="Filtreleri değiştirerek tekrar deneyebilirsiniz."
      icon="search"
      action-text="Filtreleri temizle"
      @action="emit('reset')"
    />

    <template v-else>
      <div class="grid gap-x-4 gap-y-8" :class="gridClass">
        <MoleculesRestaurantCard
          v-for="r in result.data"
          :key="r.id"
          :restaurant="r"
          :mode="mode"
          :show-favorite="auth.isLoggedIn"
          :favorite="favorites.isFavorite(r.id)"
          @toggle-favorite="toggleFavorite"
        />
      </div>
      <MoleculesPagination class="mt-10" :page="result.meta.page" :total-pages="result.meta.totalPages" @change="emit('page', $event)" />
    </template>
  </section>
</template>
