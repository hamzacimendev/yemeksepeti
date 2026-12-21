<script setup lang="ts">
/** Organism: Mini sepet çekmecesi ("Tüm sepetler") */
const ui = useUiStore()
const cart = useCartStore()

const open = computed({
  get: () => ui.activeDrawer === 'miniCart',
  set: (v: boolean) => (v ? ui.openDrawer('miniCart') : ui.closeDrawer()),
})

async function clearCart() {
  const ok = await ui.confirm({ title: 'Sepet silinsin mi?', message: 'Sepetinizdeki tüm ürünler kaldırılacak.', confirmText: 'Sepeti sil', danger: true })
  if (ok) cart.clear()
}
</script>

<template>
  <MoleculesDrawer v-model:open="open" title="Tüm sepetler" width="440px">
    <MoleculesEmptyState
      v-if="cart.isEmpty"
      title="Sepetiniz boş"
      description="Sepetinize ürün ekleyerek siparişinizi oluşturun."
      icon="basket"
      action-text="Restoranları keşfet"
      action-to="/"
    />
    <div v-else class="rounded-lg border border-line p-4">
      <div class="flex items-start gap-3">
        <AtomsImage :src="cart.cart.restaurantLogo ?? undefined" :alt="cart.cart.restaurantName ?? ''" class="h-14 w-14 shrink-0" rounded="md" />
        <div class="min-w-0 flex-1">
          <NuxtLink :to="`/restoran/${cart.cart.restaurantSlug}`" class="block truncate text-lg font-semibold text-ink-strong hover:underline">
            {{ cart.cart.restaurantName }}
          </NuxtLink>
          <p class="flex items-center gap-1 text-sm text-ink-muted">
            {{ cart.cart.deliveryTime }} dakika ·
            <AtomsIcon name="scooter" :size="15" class="text-brand" />
            <span class="text-brand">{{ cart.totals.deliveryFee === 0 ? 'Ücretsiz' : `${cart.totals.deliveryFee} TL` }}</span>
          </p>
        </div>
        <AtomsIconButton icon="trash" label="Sepeti sil" variant="muted" size="sm" @click="clearCart" />
      </div>
      <div class="mt-3 flex items-center gap-2">
        <AtomsImage v-for="item in cart.items.slice(0, 4)" :key="item.key" :src="item.image" :alt="item.name" class="h-14 w-14" rounded="md" />
        <NuxtLink
          :to="`/restoran/${cart.cart.restaurantSlug}`"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink hover:bg-surface-muted"
          aria-label="Daha fazla ürün ekle"
        >
          <AtomsIcon name="plus" :size="20" />
        </NuxtLink>
      </div>
      <div class="divide-y divide-line">
        <MoleculesCartLine
          v-for="item in cart.items"
          :key="item.key"
          :item="item"
          @update-quantity="cart.updateQuantity"
          @remove="cart.removeItem"
        />
      </div>
      <div class="mt-3 flex items-center justify-between text-base font-semibold">
        <span>Ara Toplam</span>
        <AtomsPrice :value="cart.totals.subtotal" decimals />
      </div>
      <p v-if="!cart.meetsMinBasket" class="mt-2 rounded bg-surface-muted p-2 text-xs text-ink">
        Minimum sepet tutarına ulaşmak için <strong>{{ cart.totals.remainingToMinBasket.toLocaleString('tr-TR') }} TL</strong> daha ekleyin.
      </p>
      <AtomsButton class="mt-4" block size="lg" variant="outline" to="/sepet">Ödemeye geçin</AtomsButton>
    </div>
  </MoleculesDrawer>
</template>
