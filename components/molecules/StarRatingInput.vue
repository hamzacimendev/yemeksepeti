<script setup lang="ts">
/** Molecule: Tıklanabilir yıldız puanlama (sipariş değerlendirme) */
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 28, label: 'Puan' })
const model = defineModel<number>({ default: 0 })
const hover = ref(0)
</script>

<template>
  <div class="inline-flex items-center gap-1.5" role="radiogroup" :aria-label="label" @mouseleave="hover = 0">
    <button
      v-for="n in 5"
      :key="n"
      type="button"
      role="radio"
      :aria-checked="model === n"
      :aria-label="`${n} yıldız`"
      class="text-brand transition hover:scale-110"
      @mouseenter="hover = n"
      @click="model = n"
    >
      <AtomsIcon name="star" :size="size" :filled="(hover || model) >= n" :stroke-width="1.6" />
    </button>
  </div>
</template>
