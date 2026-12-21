<script setup lang="ts">
import type { Restaurant } from '~/types'

/** Organism: Restoran / market sayfasının sağındaki sepet kutusu ("Sepetiniz") */
const props = withDefaults(defineProps<{ restaurant?: Restaurant | null; showModeSwitch?: boolean; checkoutText?: string }>(), {
  restaurant: null,
  showModeSwitch: true,
  checkoutText: 'Sepeti Onayla',
})

const cart = useCartStore()
const ui = useUiStore()

const isThisRestaurant = computed(() => !props.restaurant || cart.cart.restaurantId === props.restaurant.id)
const showItems = computed(() => !cart.isEmpty && isThisRestaurant.value)
</script>

<template>
  <aside class="flex flex-col rounded-lg border border-line bg-white" aria-label="Sepetiniz">
    <div v-if="showModeSwitch" class="m-4 grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1">
      <button
        type="button"
        class="rounded-md py-2.5 text-sm font-semibold transition"
        :class="ui.orderMode === 'delivery' ? 'bg-white shadow-card' : 'text-ink-muted'"
        @click="ui.orderMode = 'delivery'"
      >
        Restoran
      </button>
      <button
        type="button"
        class="rounded-md py-1.5 text-sm font-semibold transition disabled:cursor-not-allowed"
        :class="ui.orderMode === 'pickup' ? 'bg-white shadow-card' : 'text-ink-muted'"
        :disabled="restaurant ? !restaurant.supportsPickup : false"
        @click="ui.orderMode = 'pickup'"
      >
        Gel Al
        <span v-if="restaurant && !restaurant.supportsPickup" class="block text-2xs font-normal">Mevcut değil</span>
      </button>
    </div>
    <h2 v-else class="px-4 pt-6 text-center text-base font-semibold">Sepetiniz</h2>

    <ClientOnly>
      <div v-if="showItems" class="max-h-[45vh] overflow-y-auto px-4">
        <p class="pb-1 text-sm font-semibold text-ink-strong">{{ cart.cart.restaurantName }}</p>
        <div class="divide-y divide-line">
          <MoleculesCartLine v-for="item in cart.items" :key="item.key" :item="item" @update-quantity="cart.updateQuantity" @remove="cart.removeItem" />
        </div>
      </div>
      <div v-else class="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <span class="flex h-16 w-16 items-center justify-center rounded-lg bg-brand-100 text-brand"><AtomsIcon name="percent" :size="32" /></span>
        <p class="mt-4 text-lg font-bold text-ink-strong">İlk siparişte ücretsiz teslimat</p>
        <p class="mt-1 text-sm text-ink">Ücretsiz teslimat için sepetinize ürün ekleyin.</p>
        <p v-if="!cart.isEmpty && !isThisRestaurant" class="mt-3 text-xs text-ink-muted">
          Sepetinizde {{ cart.cart.restaurantName }} ürünleri var.
        </p>
      </div>

      <div class="mt-auto border-t border-line p-4">
        <template v-if="showItems">
          <MoleculesSummaryRow label="Ara Toplam" :value="cart.totals.subtotal" />
          <MoleculesSummaryRow class="mt-1" label="Teslimat Ücreti" :value="cart.totals.deliveryFee" />
          <p v-if="!cart.meetsMinBasket" class="mt-2 rounded bg-surface-muted p-2 text-xs">
            Minimum sepet tutarı {{ cart.cart.minBasket }} TL. <strong>{{ cart.totals.remainingToMinBasket.toLocaleString('tr-TR') }} TL</strong> daha ekleyin.
          </p>
        </template>
        <div class="mt-2 flex items-baseline justify-between">
          <span class="text-base font-semibold text-ink-strong">Toplam <span class="text-xs font-normal text-ink-muted">(ücretler ve vergi dahil)</span></span>
          <span class="text-base font-semibold">{{ showItems ? cart.totals.total.toLocaleString('tr-TR') : 0 }} TL</span>
        </div>
        <NuxtLink to="/sepet" class="text-sm font-semibold underline underline-offset-4">Detaylar</NuxtLink>
        <AtomsButton class="mt-3 !h-auto min-h-12 whitespace-normal py-2 text-center" block size="lg" to="/sepet" :disabled="!showItems || !cart.meetsMinBasket">
          {{ showItems ? checkoutText : 'Ödeme ve adres bilgilerini kontrol edin.' }}
        </AtomsButton>
      </div>
    </ClientOnly>
  </aside>
</template>
