<script setup lang="ts">
import type { Order } from '~/types'
import { simulatedStatus } from '~/utils/order'

/** Önceki Siparişlerim (CSR, /hesap/siparisler) */
useSeoMeta({ title: 'Önceki Siparişlerim', robots: 'noindex' })

const orders = useOrdersStore()
const { reorder } = useCart()
const error = ref<string | null>(null)
const now = ref(Date.now())
let timer: ReturnType<typeof setInterval> | undefined

async function load(force = false) {
  error.value = null
  try {
    await orders.load(force)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Siparişler yüklenemedi.'
  }
}

onMounted(() => {
  void load(true)
  timer = setInterval(() => (now.value = Date.now()), 30000)
})
onBeforeUnmount(() => clearInterval(timer))

const statusOf = (o: Order) => simulatedStatus(o, now.value)
const active = computed(() => orders.list.filter((o) => statusOf(o) !== 'delivered' && statusOf(o) !== 'cancelled'))
const past = computed(() => orders.list.filter((o) => statusOf(o) === 'delivered' || statusOf(o) === 'cancelled'))
</script>

<template>
  <div>
    <h1 class="mb-4 text-2xl font-bold text-ink-strong">Önceki Siparişlerim</h1>
    <div v-if="orders.loading && !orders.list.length" class="flex flex-col gap-4">
      <AtomsSkeleton v-for="n in 3" :key="n" height="150px" rounded="lg" />
    </div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="load(true)" />
    <MoleculesEmptyState
      v-else-if="!orders.list.length"
      class="rounded-lg bg-white"
      title="Henüz siparişin yok"
      description="İlk siparişini ver, burada görünsün."
      icon="receipt"
      action-text="Restoranları keşfet"
      action-to="/"
    />
    <template v-else>
      <section v-if="active.length" class="mb-8">
        <h2 class="mb-3 text-lg font-bold">Aktif siparişler</h2>
        <div class="flex flex-col gap-4">
          <MoleculesOrderCard v-for="o in active" :key="o.id" :order="o" :status="statusOf(o)" @reorder="reorder" />
        </div>
      </section>
      <section v-if="past.length">
        <h2 v-if="active.length" class="mb-3 text-lg font-bold">Geçmiş siparişler</h2>
        <div class="flex flex-col gap-4">
          <MoleculesOrderCard v-for="o in past" :key="o.id" :order="o" :status="statusOf(o)" @reorder="reorder" />
        </div>
      </section>
    </template>
  </div>
</template>
