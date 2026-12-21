<script setup lang="ts">
import type { ProductOption, ProductOptionGroup } from '~/types'

/**
 * Molecule: Ürün seçenek grubu (ürün modalındaki "Lavaş Seçimi — Zorunlu").
 * Tekli grupta radyo, çoklu grupta onay kutusu; seçimler option id dizisi olarak v-model'e yazılır.
 */
interface Props {
  group: ProductOptionGroup
  invalid?: boolean
}

const props = withDefaults(defineProps<Props>(), { invalid: false })
const model = defineModel<string[]>({ default: () => [] })

const expanded = ref(false)
const visibleOptions = computed(() => (expanded.value ? props.group.options : props.group.options.slice(0, 4)))
const hiddenCount = computed(() => props.group.options.length - 4)

function isSelected(o: ProductOption) {
  return model.value.includes(o.id)
}

function choose(o: ProductOption) {
  if (props.group.type === 'single') {
    model.value = isSelected(o) && !props.group.required ? [] : [o.id]
    return
  }
  if (isSelected(o)) {
    model.value = model.value.filter((id) => id !== o.id)
  } else if (model.value.length < (props.group.max ?? Infinity)) {
    model.value = [...model.value, o.id]
  }
}

const priceText = (p: number) => (p === 0 ? 'Ücretsiz' : `+ ${p.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} TL`)
</script>

<template>
  <section class="border-b border-line py-4 last:border-b-0" :aria-invalid="invalid">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-base font-bold text-ink-strong">{{ group.title }}</h3>
        <p class="text-xs" :class="invalid ? 'text-danger' : 'text-ink-muted'">{{ group.description }}</p>
      </div>
      <AtomsBadge :variant="invalid ? 'brand' : 'neutral'">{{ group.required ? 'Zorunlu' : 'İsteğe bağlı' }}</AtomsBadge>
    </div>
    <ul class="mt-2">
      <li v-for="o in visibleOptions" :key="o.id">
        <button
          type="button"
          class="flex w-full items-center gap-3 rounded-md px-2 py-3 text-left text-sm hover:bg-surface-muted"
          :aria-pressed="isSelected(o)"
          @click="choose(o)"
        >
          <span class="flex-1 text-ink">{{ o.name }}</span>
          <span class="text-ink">{{ priceText(o.price) }}</span>
          <span
            class="flex h-5 w-5 shrink-0 items-center justify-center border-2 transition"
            :class="[
              group.type === 'single' ? 'rounded-full' : 'rounded-sm',
              isSelected(o) ? 'border-ink-strong' : 'border-ink-muted',
              isSelected(o) && group.type === 'multiple' ? 'bg-ink-strong' : '',
            ]"
          >
            <span v-if="isSelected(o) && group.type === 'single'" class="h-2.5 w-2.5 rounded-full bg-ink-strong" />
            <AtomsIcon v-if="isSelected(o) && group.type === 'multiple'" name="check" :size="13" :stroke-width="3" class="text-white" />
          </span>
        </button>
      </li>
    </ul>
    <button
      v-if="hiddenCount > 0"
      type="button"
      class="mt-1 inline-flex items-center gap-1 px-2 text-sm font-semibold text-ink"
      @click="expanded = !expanded"
    >
      <AtomsIcon :name="expanded ? 'chevron-up' : 'chevron-down'" :size="16" />
      {{ expanded ? 'Daha az göster' : `${hiddenCount} seçeneği gör` }}
    </button>
  </section>
</template>
