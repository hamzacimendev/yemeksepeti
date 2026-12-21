<script setup lang="ts">
import type { BreadcrumbItem, Restaurant } from '~/types'

/** Organism: Restoran sayfası üst bölümü — logo, ad, teslimat bilgisi, puan, hakkında, favori, fırsatlar */
const props = defineProps<{ restaurant: Restaurant; breadcrumb: BreadcrumbItem[] }>()
const emit = defineEmits<{ showReviews: []; showInfo: [] }>()

const favorites = useFavoritesStore()
const { requireLogin } = useAuth()
const toast = useToast()
const r = computed(() => props.restaurant)

async function toggleFavorite() {
  if (!requireLogin()) return
  try {
    const result = await favorites.toggle(r.value)
    toast.success(result === 'added' ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'İşlem başarısız.')
  }
}

function share() {
  if (import.meta.client) {
    void navigator.clipboard?.writeText(window.location.href)
    toast.info('Restoran bağlantısı kopyalandı.')
  }
}
</script>

<template>
  <section class="border-b border-line bg-white">
    <div class="container py-5">
      <MoleculesBreadcrumb :items="breadcrumb" />
      <div class="mt-4 flex flex-col gap-4 md:flex-row md:items-start">
        <AtomsImage :src="r.logo" :alt="`${r.name} logosu`" class="h-24 w-24 shrink-0 md:h-[132px] md:w-[132px]" rounded="lg" eager />
        <div class="min-w-0 flex-1">
          <p class="text-sm text-ink-muted">{{ r.cuisineLabel }} · {{ r.kind === 'shop' ? 'Mağaza' : 'Restoran' }} Teslimatlı</p>
          <h1 class="mt-1 text-2xl font-bold text-ink-strong md:text-[32px] md:leading-10">{{ r.name }}</h1>
          <p class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span class="inline-flex items-center gap-1" :class="r.deliveryFee === 0 ? 'text-brand' : 'text-ink'">
              <AtomsIcon name="scooter" :size="16" />
              {{ r.deliveryFee === 0 ? 'Ücretsiz Teslimat' : `${r.deliveryFee.toLocaleString('tr-TR')} TL teslimat` }}
            </span>
            <span>•</span>
            <span class="inline-flex items-center gap-1 text-ink"><AtomsIcon name="bag" :size="16" /> Min. sepet tutarı {{ r.minBasket }} TL</span>
            <span>•</span>
            <span class="inline-flex items-center gap-1 text-ink"><AtomsIcon name="clock" :size="16" /> {{ r.deliveryTimeMin }}-{{ r.deliveryTimeMax }} dk</span>
          </p>
          <div class="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <button type="button" class="inline-flex items-center gap-2" @click="emit('showReviews')">
              <AtomsRating :value="r.rating" :count="r.ratingCount" show-max />
              <span class="font-semibold text-ink-strong">Yorumları Gör</span>
            </button>
            <button type="button" class="inline-flex items-center gap-1.5 font-semibold text-ink-strong" @click="emit('showInfo')">
              <AtomsIcon name="info" :size="18" /> Hakkında
            </button>
          </div>
        </div>
        <div class="flex gap-2 md:self-end">
          <ClientOnly>
            <AtomsButton variant="outline" @click="toggleFavorite">
              <AtomsIcon name="heart" :size="18" :filled="favorites.isFavorite(r.id)" :class="favorites.isFavorite(r.id) && 'text-brand'" />
              {{ favorites.isFavorite(r.id) ? 'Favorilerde' : 'Favorilere ekle' }}
            </AtomsButton>
          </ClientOnly>
          <AtomsButton variant="outline" @click="share"><AtomsIcon name="user" :size="18" /> Grup siparişi başlat</AtomsButton>
        </div>
      </div>
    </div>
    <div v-if="r.deals.length" class="container pb-6">
      <h2 class="mb-3 text-xl font-normal text-ink-strong md:text-2xl">Mevcut fırsatlar</h2>
      <div class="scrollbar-none flex gap-3 overflow-x-auto">
        <MoleculesDealCard v-for="d in r.deals" :key="d.id" :deal="d" />
      </div>
    </div>
  </section>
</template>
