<script setup lang="ts">
/** Organism: Ürün seçenek modalı / hızlı ürün önizleme */
const ui = useUiStore()

const open = computed({
  get: () => ui.activeModal === 'productPreview',
  set: (v: boolean) => {
    if (!v) ui.closeModal()
  },
})
const product = computed(() => ui.previewProduct)
const restaurant = computed(() => ui.previewRestaurant)
</script>

<template>
  <MoleculesModal v-model:open="open" :title="product?.name" size="md" body-class="px-5">
    <template v-if="product && restaurant">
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
      <OrganismsProductConfigurator :product="product" :restaurant="restaurant" @added="ui.closeModal()" />
    </template>
  </MoleculesModal>
</template>
