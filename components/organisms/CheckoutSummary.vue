<script setup lang="ts">
import type { Coupon } from '~/types'

/**
 * Organism: Ödeme sayfasındaki "Siparişiniz" özeti — ürünler, kuponlar, tutarlar ve onay butonu.
 */
const props = withDefaults(defineProps<{ submitText?: string; submitting?: boolean; showCoupons?: boolean; canSubmit?: boolean }>(), {
  submitText: 'Siparişi Tamamla',
  submitting: false,
  showCoupons: true,
  canSubmit: true,
})
const emit = defineEmits<{ submit: [] }>()

const cart = useCartStore()
const toast = useToast()
const { data: coupons } = useAsyncData('coupons', async () => (await apiFetch<{ data: Coupon[] }>('/coupons')).data, { server: false, lazy: true })

function apply(c: Coupon) {
  const err = cart.applyCoupon(c)
  if (err) toast.warning(err)
  else toast.success(`${c.code} kuponu uygulandı.`)
}

const cutlery = computed({ get: () => cart.cart.cutleryWanted, set: (v: boolean) => cart.setCutlery(v) })
</script>

<template>
  <aside class="rounded-lg bg-white p-5 shadow-card">
    <h2 class="text-2xl font-bold text-ink-strong">Siparişiniz</h2>
    <p class="text-sm font-semibold text-ink">{{ cart.cart.restaurantName }}</p>

    <ul class="mt-4 space-y-3">
      <li v-for="item in cart.items" :key="item.key" class="flex gap-3 text-sm">
        <span class="shrink-0">{{ item.quantity }} x</span>
        <div class="min-w-0 flex-1">
          <p class="text-ink">{{ item.name }}</p>
          <p v-for="o in item.selectedOptions" :key="o.option.id" class="text-ink-muted">+ {{ o.option.name }}</p>
        </div>
        <span class="whitespace-nowrap">{{ (item.unitPrice * item.quantity).toLocaleString('tr-TR') }} TL</span>
      </li>
    </ul>
    <NuxtLink :to="`/restoran/${cart.cart.restaurantSlug}`" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
      <AtomsIcon name="plus" :size="18" /> Daha fazla ürün ekle
    </NuxtLink>

    <div v-if="showCoupons" class="mt-5 border-t border-line pt-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-semibold">Kullanabileceğiniz Kuponlar</h3>
      </div>
      <div class="scrollbar-none mt-3 flex gap-3 overflow-x-auto pb-1">
        <MoleculesCouponCard
          v-for="c in coupons ?? []"
          :key="c.id"
          :coupon="c"
          :applied="cart.coupon?.id === c.id"
          :disabled="cart.totals.subtotal < c.minBasket"
          @apply="apply"
          @remove="cart.removeCoupon()"
        />
      </div>
    </div>

    <div class="mt-5 space-y-2 border-t border-line pt-4">
      <MoleculesSummaryRow label="Ara Toplam" :value="cart.totals.subtotal" />
      <MoleculesSummaryRow label="Standart Teslimat" :value="cart.totals.deliveryFee" />
      <MoleculesSummaryRow v-if="cart.totals.discount" label="İndirim" :hint="cart.coupon ? `(${cart.coupon.code})` : undefined" :value="cart.totals.discount" variant="discount" />
    </div>

    <div class="mt-4 flex items-start gap-3 border-t border-line pt-4">
      <AtomsIcon name="cutlery" :size="22" class="mt-0.5" />
      <div class="flex-1">
        <p class="text-sm font-semibold">Çatal & Bıçak Seçimi</p>
        <p class="text-xs text-ink-muted">Doğamız sizi seviyor! Çevre duyarlılığınız için teşekkürler.</p>
      </div>
      <AtomsToggle v-model="cutlery" label="" />
    </div>

    <div class="mt-4 flex items-baseline justify-between border-t border-line pt-4">
      <span class="text-lg font-semibold">Toplam <span class="text-xs font-normal text-ink-muted">(ücretler ve vergi dahil)</span></span>
      <span class="text-right">
        <span class="block text-xl font-bold text-brand">{{ cart.totals.total.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) }} TL</span>
        <s v-if="cart.totals.discount" class="text-xs text-ink-muted">{{ (cart.totals.subtotal + cart.totals.deliveryFee).toLocaleString('tr-TR') }} TL</s>
      </span>
    </div>
    <AtomsButton class="mt-4" block size="lg" :loading="props.submitting" :disabled="!props.canSubmit" @click="emit('submit')">{{ submitText }}</AtomsButton>
  </aside>
</template>
