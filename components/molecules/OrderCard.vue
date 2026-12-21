<script setup lang="ts">
import type { Order } from '~/types'
import { formatOrderDate, formatPrice } from '~/utils/format'

/** Molecule: "Önceki Siparişlerim" listesindeki sipariş kartı */
const props = defineProps<{ order: Order }>()
const emit = defineEmits<{ reorder: [Order] }>()

const statusText: Record<Order['status'], string> = {
  received: 'Sipariş alındı',
  preparing: 'Hazırlanıyor',
  on_the_way: 'Yolda',
  delivered: 'teslim edildi',
  cancelled: 'İptal edildi',
}

const dateLine = computed(() =>
  props.order.status === 'delivered'
    ? `${formatOrderDate(props.order.deliveredAt ?? props.order.createdAt)} tarihinde teslim edildi`
    : `${formatOrderDate(props.order.createdAt)} · ${statusText[props.order.status]}`,
)
</script>

<template>
  <article class="rounded-lg bg-white p-4 shadow-card">
    <NuxtLink :to="`/hesap/siparisler/${order.id}`" class="flex gap-4">
      <AtomsImage :src="order.restaurantLogo" :alt="order.restaurantName" class="h-[68px] w-[68px] shrink-0" rounded="md" />
      <div class="min-w-0 flex-1">
        <div class="flex items-start justify-between gap-3">
          <h3 class="truncate text-base font-bold text-ink-strong">{{ order.restaurantName }}</h3>
          <span class="whitespace-nowrap text-base font-bold text-ink-strong">{{ formatPrice(order.total, { decimals: true }) }}</span>
        </div>
        <p class="mt-1 text-xs font-semibold text-ink-muted">{{ dateLine }}</p>
        <p class="text-xs font-semibold text-ink-muted">Sipariş #{{ order.code }}</p>
        <ul class="mt-2 text-sm text-ink">
          <li v-for="(item, i) in order.items" :key="item.key">
            {{ item.quantity }}x {{ item.name }}{{ i < order.items.length - 1 ? ',' : '' }}
          </li>
        </ul>
      </div>
    </NuxtLink>
    <div class="mt-3 flex justify-end">
      <AtomsButton size="sm" @click="emit('reorder', order)">Siparişi Tekrarla</AtomsButton>
    </div>
  </article>
</template>
