<script setup lang="ts">
/** Sepet (CSR) — ürünler, adet düzenleme, minimum sepet uyarısı, tutar özeti */
definePageMeta({ headerNav: false, mutedBackground: true })
useSeoMeta({ title: 'Sepetim', robots: 'noindex' })

const cart = useCartStore()
const ui = useUiStore()
const auth = useAuthStore()

async function clearCart() {
  const ok = await ui.confirm({ title: 'Sepet boşaltılsın mı?', message: 'Sepetinizdeki tüm ürünler kaldırılacak.', confirmText: 'Sepeti boşalt', danger: true })
  if (ok) cart.clear()
}

function checkout() {
  if (!auth.isLoggedIn) {
    ui.openLogin('welcome', '/odeme')
    return
  }
  void navigateTo('/odeme')
}
</script>

<template>
  <div class="container py-6 md:py-10">
    <h1 class="text-[28px] font-normal leading-9 text-ink-strong">Sepetim</h1>

    <MoleculesEmptyState
      v-if="cart.isEmpty"
      class="mt-6 rounded-lg bg-white"
      title="Sepetiniz boş"
      description="Restoranlara göz atın, beğendiğiniz ürünleri sepetinize ekleyin."
      icon="basket"
      action-text="Restoranları keşfet"
      action-to="/"
    />

    <div v-else class="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
      <section class="rounded-lg bg-white p-5 shadow-card">
        <div class="flex items-center gap-3 border-b border-line pb-4">
          <AtomsImage :src="cart.cart.restaurantLogo ?? undefined" :alt="cart.cart.restaurantName ?? ''" class="h-14 w-14" rounded="md" />
          <div class="min-w-0 flex-1">
            <NuxtLink :to="`/restoran/${cart.cart.restaurantSlug}`" class="text-lg font-semibold text-ink-strong hover:underline">{{ cart.cart.restaurantName }}</NuxtLink>
            <p class="text-sm text-ink-muted">{{ cart.cart.deliveryTime }} dakika · Min. sepet {{ cart.cart.minBasket }} TL</p>
          </div>
          <AtomsButton variant="ghost" size="sm" @click="clearCart"><AtomsIcon name="trash" :size="16" /> Boşalt</AtomsButton>
        </div>
        <div class="divide-y divide-line">
          <div v-for="item in cart.items" :key="item.key" class="flex gap-3">
            <AtomsImage :src="item.image" :alt="item.name" class="mt-3 h-16 w-16 shrink-0" rounded="md" />
            <MoleculesCartLine class="flex-1" :item="item" @update-quantity="cart.updateQuantity" @remove="cart.removeItem" />
          </div>
        </div>
        <NuxtLink :to="`/restoran/${cart.cart.restaurantSlug}`" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
          <AtomsIcon name="plus" :size="18" /> Daha fazla ürün ekle
        </NuxtLink>
      </section>

      <aside class="h-fit rounded-lg bg-white p-5 shadow-card lg:sticky lg:top-24">
        <h2 class="text-lg font-bold">Sipariş özeti</h2>
        <div class="mt-4 space-y-2">
          <MoleculesSummaryRow label="Ara Toplam" :value="cart.totals.subtotal" />
          <MoleculesSummaryRow label="Teslimat Ücreti" :value="cart.totals.deliveryFee" />
          <MoleculesSummaryRow v-if="cart.totals.discount" label="İndirim" :value="cart.totals.discount" variant="discount" />
        </div>
        <div class="mt-4 flex items-baseline justify-between border-t border-line pt-4">
          <span class="font-semibold">Toplam <span class="text-xs font-normal text-ink-muted">(ücretler ve vergi dahil)</span></span>
          <span class="text-xl font-bold text-brand">{{ cart.totals.total.toLocaleString('tr-TR') }} TL</span>
        </div>
        <div v-if="!cart.meetsMinBasket" class="mt-4 rounded-lg bg-brand-50 p-3 text-sm">
          Minimum sepet tutarı <strong>{{ cart.cart.minBasket }} TL</strong>. Siparişi tamamlamak için
          <strong>{{ cart.totals.remainingToMinBasket.toLocaleString('tr-TR') }} TL</strong> daha ürün ekleyin.
          <div class="mt-2 h-2 overflow-hidden rounded-full bg-white">
            <div class="h-full bg-brand" :style="{ width: `${Math.min(100, (cart.totals.subtotal / cart.cart.minBasket) * 100)}%` }" />
          </div>
        </div>
        <AtomsButton class="mt-4" block size="lg" :disabled="!cart.meetsMinBasket" @click="checkout">Sepeti Onayla</AtomsButton>
      </aside>
    </div>
  </div>
</template>
