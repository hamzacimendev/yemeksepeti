<script setup lang="ts">
/** Değerlendirmelerim (CSR) — kullanıcının yaptığı yorumlar + değerlendirme bekleyen siparişler */
import { simulatedStatus } from '~/utils/order'

useSeoMeta({ title: 'Değerlendirmelerim', robots: 'noindex' })

const orders = useOrdersStore()
const ui = useUiStore()
const toast = useToast()
const reviewOrderId = ref<string | null>(null)
const reviewOpen = ref(false)

onMounted(() => void orders.load(true))

const pending = computed(() => orders.list.filter((o) => !o.reviewed && simulatedStatus(o) === 'delivered'))
const reviewOrder = computed(() => orders.list.find((o) => o.id === reviewOrderId.value) ?? null)

function openReview(id: string) {
  reviewOrderId.value = id
  reviewOpen.value = true
}

async function remove(id: string) {
  const ok = await ui.confirm({ title: 'Yorum silinsin mi?', message: 'Bu değerlendirme kalıcı olarak silinecek.', confirmText: 'Sil', danger: true })
  if (!ok) return
  await orders.deleteReview(id)
  toast.info('Değerlendirme silindi.')
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <section v-if="pending.length" class="rounded-lg bg-white p-6 shadow-card">
      <h2 class="text-lg font-bold">Değerlendirme bekleyen siparişler</h2>
      <ul class="mt-3 divide-y divide-line">
        <li v-for="o in pending" :key="o.id" class="flex items-center gap-3 py-3">
          <AtomsImage :src="o.restaurantLogo" :alt="o.restaurantName" class="h-12 w-12 shrink-0" rounded="md" />
          <div class="min-w-0 flex-1">
            <p class="truncate font-semibold">{{ o.restaurantName }}</p>
            <p class="text-xs text-ink-muted">{{ new Date(o.createdAt).toLocaleDateString('tr-TR') }} · #{{ o.code }}</p>
          </div>
          <AtomsButton size="sm" @click="openReview(o.id)">Değerlendir</AtomsButton>
        </li>
      </ul>
    </section>

    <section class="rounded-lg bg-white p-6 shadow-card">
      <h1 class="text-2xl font-bold text-ink-strong">Değerlendirmelerim</h1>
      <div v-if="orders.loading" class="mt-4 grid gap-3"><AtomsSkeleton v-for="n in 2" :key="n" height="90px" /></div>
      <MoleculesEmptyState v-else-if="!orders.reviews.length" title="Henüz değerlendirme yapmadın" description="Teslim edilen siparişlerini puanlayarak diğer kullanıcılara yardımcı olabilirsin." icon="star" />
      <div v-else class="mt-2">
        <MoleculesReviewItem
          v-for="r in orders.reviews"
          :key="r.id"
          :title="r.restaurantName"
          :user-name="r.userName"
          :rating="r.rating"
          :comment="r.comment || 'Yorum yazılmadı.'"
          :created-at="r.createdAt"
        >
          <div class="mt-2 flex items-center gap-4 text-xs text-ink-muted">
            <span>Lezzet {{ r.taste }}/5</span><span>Servis {{ r.service }}/5</span><span>Teslimat {{ r.delivery }}/5</span>
            <button type="button" class="ml-auto font-semibold text-danger" @click="remove(r.id)">Sil</button>
          </div>
        </MoleculesReviewItem>
      </div>
    </section>
    <ClientOnly><OrganismsReviewModal v-model:open="reviewOpen" :order="reviewOrder" /></ClientOnly>
  </div>
</template>
