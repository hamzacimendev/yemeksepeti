<script setup lang="ts">
import type { Product, ProductOptionGroup, Restaurant, SelectedOption } from '~/types'
import { formatPrice } from '~/utils/format'

/**
 * Organism: Ürün yapılandırıcı — seçenek grupları (zorunlu doğrulamalı), ürün notu,
 * "ürün mevcut değilse" tercihi, adet ve "Sepete Ekle". Ürün modalı ve ürün detay sayfası ortak kullanır.
 */
const props = defineProps<{ product: Product; restaurant: Restaurant }>()
const emit = defineEmits<{ added: [] }>()

const { add } = useCart()
const selections = ref<Record<string, string[]>>({})
const note = ref('')
const quantity = ref(1)
const unavailable = ref('remove')
const showErrors = ref(false)
const adding = ref(false)

watch(
  () => props.product.id,
  () => {
    selections.value = {}
    note.value = ''
    quantity.value = 1
    showErrors.value = false
  },
)

const missingGroups = computed(() => props.product.optionGroups.filter((g) => g.required && !selections.value[g.id]?.length))

const selectedOptions = computed<SelectedOption[]>(() =>
  props.product.optionGroups.flatMap((g: ProductOptionGroup) =>
    (selections.value[g.id] ?? [])
      .map((id) => g.options.find((o) => o.id === id))
      .filter((o): o is NonNullable<typeof o> => o !== undefined)
      .map((option) => ({ groupId: g.id, groupTitle: g.title, option })),
  ),
)

const total = computed(() => (props.product.price + selectedOptions.value.reduce((s, o) => s + o.option.price, 0)) * quantity.value)

async function submit() {
  if (missingGroups.value.length) {
    showErrors.value = true
    document.getElementById(`og-${missingGroups.value[0]?.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  adding.value = true
  const ok = await add(props.product, props.restaurant, selectedOptions.value, quantity.value, note.value)
  adding.value = false
  if (ok) emit('added')
}
</script>

<template>
  <div>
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

    <div class="sticky bottom-0 -mx-5 border-t border-line bg-white px-5 py-4">
      <div class="flex items-center gap-4">
        <MoleculesQuantitySelector v-model="quantity" />
        <AtomsButton block size="lg" :loading="adding" @click="submit">Sepete Ekle · {{ formatPrice(total) }}</AtomsButton>
      </div>
      <p v-if="showErrors && missingGroups.length" class="mt-2 text-xs text-danger" role="alert">
        Lütfen zorunlu seçimleri yapın: {{ missingGroups.map((g) => g.title).join(', ') }}
      </p>
    </div>
  </div>
</template>
