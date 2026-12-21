<script setup lang="ts">
import type { Order } from '~/types'
import { formatPrice } from '~/utils/format'

/** Sipariş onayı (CSR, dinamik rota, auth middleware) */
definePageMeta({ middleware: 'auth', headerNav: false, mutedBackground: true })
useSeoMeta({ title: 'Siparişiniz alındı', robots: 'noindex' })

const route = useRoute()
const orders = useOrdersStore()
const order = ref<Order | null>(null)
const loading = ref(true)

onMounted(async () => {
  order.value = orders.lastOrder?.id === route.params.id ? orders.lastOrder : await orders.get(String(route.params.id)).catch(() => null)
  loading.value = false
})
</script>

<template>
  <div class="container max-w-2xl py-10">
    <div v-if="loading" class="flex justify-center py-20"><AtomsSpinner :size="40" /></div>
    <MoleculesEmptyState v-else-if="!order" title="Sipariş bulunamadı" icon="receipt" action-text="Siparişlerime git" action-to="/hesap/siparisler" />
    <div v-else class="rounded-xl bg-white p-6 text-center shadow-card md:p-10">
      <span class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success text-white"><AtomsIcon name="check" :size="44" :stroke-width="3" /></span>
      <h1 class="mt-6 text-2xl font-bold text-ink-strong">Siparişin alındı!</h1>
      <p class="mt-2 text-sm text-ink">
        <strong>{{ order.restaurantName }}</strong> siparişini hazırlamaya başladı.
        {{ order.mode === 'pickup' ? 'Hazır olduğunda restorandan teslim alabilirsin.' : `Tahmini teslimat: ${order.deliveryOption === 'scheduled' ? new Date(order.scheduledAt ?? '').toLocaleString('tr-TR') : '30-45 dakika'}.` }}
      </p>
      <p class="mt-1 text-xs text-ink-muted">Sipariş #{{ order.code }}</p>

      <div class="mt-8 rounded-lg bg-surface-muted p-4 text-left">
        <div v-for="item in order.items" :key="item.key" class="flex justify-between py-1 text-sm">
          <span>{{ item.quantity }}x {{ item.name }}</span>
          <span>{{ formatPrice(item.unitPrice * item.quantity) }}</span>
        </div>
        <div class="mt-3 flex justify-between border-t border-line pt-3 font-bold">
          <span>Toplam</span><span>{{ formatPrice(order.total, { decimals: true }) }}</span>
        </div>
      </div>

      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <AtomsButton size="lg" :to="`/hesap/siparisler/${order.id}`">Siparişi takip et</AtomsButton>
        <AtomsButton size="lg" variant="outline" to="/">Alışverişe devam et</AtomsButton>
      </div>
    </div>
  </div>
</template>
