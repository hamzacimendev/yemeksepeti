<script setup lang="ts">
import type { Product } from '~/types'

/** Molecule: Restoran menüsündeki ürün kartı — başlık, fiyat, açıklama, sağda görsel ve "+" */
interface Props {
  product: Product
  quantityInCart?: number
}

withDefaults(defineProps<Props>(), { quantityInCart: 0 })
const emit = defineEmits<{ select: [Product] }>()
</script>

<template>
  <button
    type="button"
    class="flex h-full w-full items-stretch gap-3 rounded-lg border bg-white p-3 text-left transition hover:shadow-card md:p-4"
    :class="quantityInCart > 0 ? 'border-ink-strong' : 'border-line'"
    @click="emit('select', product)"
  >
    <div class="flex min-w-0 flex-1 flex-col">
      <h4 class="line-clamp-1 text-sm font-semibold text-ink-strong">
        <span v-if="quantityInCart" class="mr-1 text-brand">{{ quantityInCart }}x</span>{{ product.name }}
      </h4>
      <AtomsPrice class="mt-1" :value="product.price" :old-value="product.oldPrice" />
      <p class="mt-2 line-clamp-2 text-sm text-ink-muted">{{ product.description }}</p>
      <AtomsBadge v-if="product.isPopular" variant="deal" class="mt-auto w-fit">Popüler</AtomsBadge>
    </div>
    <div class="relative h-[88px] w-[88px] shrink-0 md:h-24 md:w-24">
      <AtomsImage :src="product.image" :alt="product.name" class="h-full w-full" rounded="md" />
      <span class="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink shadow-card">
        <AtomsIcon name="plus" :size="18" />
      </span>
    </div>
  </button>
</template>
