<script setup lang="ts">
import type { Product } from '~/types'

/** Molecule: Market ürün kutucuğu — kare görsel, sağ altta "+", indirimli fiyat ve % rozeti */
interface Props {
  product: Product
  quantity?: number
}

const props = withDefaults(defineProps<Props>(), { quantity: 0 })
const emit = defineEmits<{ add: [Product]; open: [Product] }>()

const discount = computed(() =>
  props.product.oldPrice ? Math.round((1 - props.product.price / props.product.oldPrice) * 100) : 0,
)
</script>

<template>
  <article class="w-[120px] shrink-0 md:w-[136px]">
    <div class="relative">
      <button type="button" class="block w-full" :aria-label="product.name" @click="emit('open', product)">
        <AtomsImage :src="product.image" :alt="product.name" aspect="1 / 1" rounded="md" />
      </button>
      <button
        type="button"
        class="absolute bottom-2 right-2 flex h-8 min-w-8 items-center justify-center gap-1 rounded-full bg-white px-2 text-sm font-semibold text-ink shadow-card hover:bg-surface-muted"
        :aria-label="`${product.name} sepete ekle`"
        @click="emit('add', product)"
      >
        <span v-if="quantity">{{ quantity }}</span>
        <AtomsIcon name="plus" :size="18" />
      </button>
    </div>
    <AtomsPrice class="mt-2" :value="product.price" :old-value="product.oldPrice" size="sm" decimals />
    <AtomsBadge v-if="discount" variant="deal" class="mt-1">%{{ discount }} İndirim</AtomsBadge>
    <p class="mt-1 line-clamp-2 text-xs text-ink-muted">{{ product.name }}</p>
  </article>
</template>
