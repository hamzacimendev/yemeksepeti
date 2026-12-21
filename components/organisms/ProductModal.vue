<script setup lang="ts">
import type { ProductOptionGroup, SelectedOption } from '~/types'
import { formatPrice } from '~/utils/format'

/**
 * Organism: Ürün seçenek modalı / hızlı önizleme.
 * Zorunlu grupları doğrular, ek ücretleri fiyata yansıtır, ürün notu ve adet alır.
 */
const ui = useUiStore()
const { add } = useCart()

const open = computed({
  get: () => ui.activeModal === 'productPreview',
  set: (v: boolean) => {
    if (!v) ui.closeModal()
  },
})

const product = computed(() => ui.previewProduct)
const restaurant = computed(() => ui.previewRestaurant)

const selections = ref<Record<string, string[]>>({})
const note = ref('')
const quantity = ref(1)
const unavailable = ref('remove')
const showErrors = ref(false)
const adding = ref(false)

/** Zorunlu tekli gruplarda ilk ücretsiz seçenek varsayılan olarak seçilir (sitedeki gibi değil; kullanıcı seçmeli) */
watch(product, () => {
  selections.value = {}
  note.value = ''
  quantity.value = 1
  showErrors.value = false
})

const missingGroups = computed(() =>
  (product.value?.optionGroups ?? []).filter((g) => g.required && !(selections.value[g.id]?.length)),
)

const selectedOptions = computed<SelectedOption[]>(() =>
  (product.value?.optionGroups ?? []).flatMap((g: ProductOptionGroup) =>
    (selections.value[g.id] ?? [])
      .map((id) => g.options.find((o) => o.id === id))
      .filter((o): o is NonNullable<typeof o> => o !== undefined)
      .map((option) => ({ groupId: g.id, groupTitle: g.title, option })),
  ),
)

const unitPrice = computed(() => (product.value?.price ?? 0) + selectedOptions.value.reduce((s, o) => s + o.option.price, 0))
const total = computed(() => unitPrice.value * quantity.value)

async function submit() {
  if (!product.value || !restaurant.value) return
  if (missingGroups.value.length) {
    showErrors.value = true
    document.getElementById(`og-${missingGroups.value[0]?.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  adding.value = true
  const ok = await add(product.value, restaurant.value, selectedOptions.value, quantity.value, note.value)
  adding.value = false
  if (ok) ui.closeModal()
}
</script>

<template>
  <MoleculesModal v-model:open="open" :title="product?.name" size="md" body-class="px-5">
    <template v-if="product">
      <div class="flex gap-4 border-b border-line py-4">
        <AtomsImage :src="product.image" :alt="product.name" class="h-24 w-24 shrink-0" rounded="lg" />
        <div class="min-w-0">
          <p class="text-sm text-ink">{{ product.description }}</p>
          <AtomsPrice class="mt-2" :value="product.price" :old-value="product.oldPrice" />
          <NuxtLink :to="`/urun/${product.slug}`" class="mt-2 block text-xs font-semibold underline underline-offset-4" @click="ui.closeModal()">
            Ürün detayına git
          </NuxtLink>
        </div>
      </div>

      <MoleculesOptionGroup
        v-for="g in product.optionGroups"
        :id="`og-${g.id}`"
        :key="g.id"
        v-model="selections[g.id]"
        :group="g"
        :invalid="showErrors && missingGroups.some((m) => m.id === g.id)"
      />

      <section class="py-4">
        <h3 class="text-base font-bold text-ink-strong">Ürün Notu</h3>
        <p class="mb-2 text-xs text-ink-muted">Özel tercihleriniz var mı? Restorana iletin.</p>
        <AtomsTextarea v-model="note" placeholder="Ürünle ilgili notunuzu yazabilirsiniz" :maxlength="200" />
        <h3 class="mt-4 text-base font-bold text-ink-strong">Bu ürün mevcut değilse</h3>
        <AtomsSelect
          v-model="unavailable"
          class="mt-2"
          :options="[
            { label: 'Ürünü siparişimden kaldır', value: 'remove' },
            { label: 'Restoran beni arasın', value: 'call' },
            { label: 'Siparişin tamamını iptal et', value: 'cancel' },
          ]"
        />
      </section>
    </template>

    <template #footer>
      <div class="flex items-center gap-4">
        <MoleculesQuantitySelector v-model="quantity" />
        <AtomsButton block size="lg" :loading="adding" @click="submit">
          Sepete Ekle<template v-if="product"> · {{ formatPrice(total) }}</template>
        </AtomsButton>
      </div>
      <p v-if="showErrors && missingGroups.length" class="mt-2 text-xs text-danger" role="alert">
        Lütfen zorunlu seçimleri yapın: {{ missingGroups.map((g) => g.title).join(', ') }}
      </p>
    </template>
  </MoleculesModal>
</template>
