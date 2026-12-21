<script setup lang="ts">
import type { Order } from '~/types'
import { formatOrderDate, formatPrice } from '~/utils/format'
import { orderStatusLabels, orderSteps, simulatedStatus } from '~/utils/order'

/** Sipariş detayı (CSR, iç içe dinamik rota: /hesap/siparisler/:id) */
useSeoMeta({ title: 'Sipariş Detayları', robots: 'noindex' })

const route = useRoute()
const orders = useOrdersStore()
const { reorder } = useCart()
const toast = useToast()
const order = ref<Order | null>(null)
const loading = ref(true)
const reviewOpen = ref(false)
const now = ref(Date.now())

let timer: ReturnType<typeof setInterval> | undefined
onMounted(async () => {
  timer = setInterval(() => (now.value = Date.now()), 20000)
  order.value = await orders.get(String(route.params.id)).catch(() => null)
  loading.value = false
})
onBeforeUnmount(() => clearInterval(timer))

// Değerlendirme yapıldıktan sonra store'daki güncel sipariş yansısın
watch(
  () => orders.list.find((o) => o.id === order.value?.id),
  (o) => {
    if (o) order.value = o
  },
)

const status = computed(() => (order.value ? simulatedStatus(order.value, now.value) : 'received'))
const stepIndex = computed(() => orderSteps.indexOf(status.value))
const vatIncluded = computed(() => (order.value ? Math.round((order.value.total / 1.1) * 0.1 * 100) / 100 : 0))
const paymentLabel = computed(() => {
  const p = order.value?.payment
  if (!p) return ''
  if (p.method === 'online_card') return `Online Ödeme (${p.cardBrand ?? 'kart'} •••• ${p.cardLast4})`
  return { card_on_delivery: 'Kapıda Kredi Kartı', cash_on_delivery: 'Kapıda Nakit', meal_card: 'Yemek Kartı', online_card: '' }[p.method]
})
</script>

<template>
  <div>
    <MoleculesBreadcrumb :items="[{ label: 'Önceki Siparişlerim', to: '/hesap/siparisler' }, { label: 'Sipariş Detayları' }]" />
    <div v-if="loading" class="mt-4 grid gap-4"><AtomsSkeleton height="200px" rounded="lg" /><AtomsSkeleton height="260px" rounded="lg" /></div>
    <MoleculesEmptyState v-else-if="!order" title="Sipariş bulunamadı" icon="receipt" action-text="Siparişlerime dön" action-to="/hesap/siparisler" />
    <div v-else class="mt-4 grid gap-5 xl:grid-cols-[1fr_300px]">
      <div class="flex flex-col gap-5">
        <section class="rounded-lg bg-white p-5 shadow-card">
          <div class="flex gap-4">
            <AtomsImage :src="order.restaurantLogo" :alt="order.restaurantName" class="h-16 w-16 shrink-0" rounded="md" />
            <div>
              <NuxtLink :to="`/restoran/${order.restaurantSlug}`" class="text-lg font-bold text-ink-strong hover:underline">{{ order.restaurantName }}</NuxtLink>
              <p class="text-sm text-ink-muted">
                {{ formatOrderDate(order.createdAt) }} {{ status === 'delivered' ? 'tarihinde teslim edildi' : `· ${orderStatusLabels[status]}` }}
              </p>
              <p class="text-sm text-ink-muted">Sipariş #{{ order.code }}</p>
            </div>
          </div>

          <ol v-if="status !== 'cancelled'" class="mt-6 grid grid-cols-4 gap-2" aria-label="Sipariş durumu">
            <li v-for="(s, i) in orderSteps" :key="s" class="flex flex-col items-center gap-2 text-center">
              <span class="h-1.5 w-full rounded-full" :class="i <= stepIndex ? 'bg-brand' : 'bg-line'" />
              <span class="text-xs" :class="i === stepIndex ? 'font-bold text-brand' : 'text-ink-muted'">{{ orderStatusLabels[s] }}</span>
            </li>
          </ol>

          <div class="mt-6 flex flex-col gap-4 text-sm">
            <div class="flex gap-3">
              <AtomsIcon name="store" :size="20" class="text-ink-muted" />
              <div><p class="text-ink-muted">Siparişin verildiği yer:</p><p class="font-semibold">{{ order.restaurantName }}</p></div>
            </div>
            <div v-if="order.address" class="flex gap-3">
              <AtomsIcon name="pin" :size="20" class="text-ink-muted" />
              <div>
                <p class="text-ink-muted">{{ status === 'delivered' ? 'Teslim edildiği yer:' : 'Teslimat adresi:' }}</p>
                <p class="font-semibold">{{ order.address.neighborhood }}, {{ order.address.street }}, {{ order.address.buildingNo }}, {{ order.address.district }} {{ order.address.city }}</p>
              </div>
            </div>
            <p v-else class="flex gap-3"><AtomsIcon name="walk" :size="20" class="text-ink-muted" /> Gel Al siparişi</p>
            <p v-if="order.courierNote" class="flex gap-3"><AtomsIcon name="chat" :size="20" class="text-ink-muted" /> {{ order.courierNote }}</p>
          </div>
        </section>

        <section class="rounded-lg bg-white p-5 shadow-card">
          <h2 class="text-lg font-bold text-ink-strong">Sipariş özeti</h2>
          <div v-for="item in order.items" :key="item.key" class="mt-3 flex justify-between gap-3 text-sm">
            <div>
              <p><span class="font-semibold">{{ item.quantity }}x</span> {{ item.name }}</p>
              <p v-if="item.selectedOptions.length" class="text-xs text-ink-muted">{{ item.selectedOptions.map((o) => o.option.name).join(', ') }}</p>
            </div>
            <span class="whitespace-nowrap">{{ formatPrice(item.unitPrice * item.quantity, { decimals: true }) }}</span>
          </div>
          <div class="mt-4 space-y-1.5 border-t border-line pt-4">
            <MoleculesSummaryRow label="Ara Toplam" :value="order.subtotal" />
            <MoleculesSummaryRow label="KDV dahil" :value="vatIncluded" />
            <MoleculesSummaryRow v-if="order.deliveryFee" label="Teslimat" :value="order.deliveryFee" />
            <MoleculesSummaryRow v-if="order.discount" label="Kupon" :value="order.discount" variant="discount" />
            <MoleculesSummaryRow label="Toplam (KDV Dahil)" :value="order.total" variant="total" />
          </div>
          <div class="mt-4 border-t border-line pt-4 text-sm">
            <p class="font-semibold">Ödeme şekli:</p>
            <p class="mt-1 flex justify-between"><span>{{ paymentLabel }}</span><span>{{ formatPrice(order.total, { decimals: true }) }}</span></p>
          </div>
        </section>
      </div>

      <aside class="flex flex-col gap-4">
        <section class="rounded-lg bg-white p-4 shadow-card">
          <h2 class="font-semibold">Bu siparişi tekrarla</h2>
          <AtomsButton class="mt-3" block size="lg" @click="reorder(order)">Siparişi Tekrarla</AtomsButton>
          <div class="mt-4 border-t border-line pt-4">
            <p v-if="order.reviewed" class="flex items-center gap-2 text-sm text-success"><AtomsIcon name="check" /> Değerlendirdiniz, teşekkürler!</p>
            <template v-else>
              <p class="text-sm">Siparişini değerlendir</p>
              <button type="button" class="mt-2 flex gap-1.5 text-brand" :disabled="status !== 'delivered'" @click="reviewOpen = true">
                <AtomsIcon v-for="n in 5" :key="n" name="star" :size="28" />
              </button>
              <p v-if="status !== 'delivered'" class="mt-1 text-xs text-ink-muted">Teslim edildikten sonra değerlendirebilirsiniz.</p>
            </template>
          </div>
        </section>
        <section class="flex gap-3 rounded-lg bg-white p-4 shadow-card">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand"><AtomsIcon name="chat" /></span>
          <div>
            <p class="text-sm font-semibold">Siparişinizle ilgili yardıma mı ihtiyacınız var?</p>
            <AtomsButton class="mt-2" variant="outline" size="sm" @click="toast.info('Canlı destek bu demo projede simüle edilmektedir.')">Canlı destek</AtomsButton>
          </div>
        </section>
        <section class="flex gap-3 rounded-lg bg-white p-4 shadow-card">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand"><AtomsIcon name="document" /></span>
          <div>
            <p class="text-sm font-semibold">Faturaya mı ihtiyacınız var?</p>
            <AtomsButton class="mt-2" variant="soft" size="sm" disabled>Faturayı indir</AtomsButton>
          </div>
        </section>
      </aside>
    </div>
    <ClientOnly><OrganismsReviewModal v-model:open="reviewOpen" :order="order" /></ClientOnly>
  </div>
</template>
