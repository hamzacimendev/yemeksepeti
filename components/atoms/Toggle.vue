<script setup lang="ts">
/** Atom: Aç/kapa anahtarı (Temassız teslimat, Çatal & bıçak seçimi) */
interface Props {
  label?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), { label: undefined, disabled: false })
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="inline-flex cursor-pointer items-center gap-3 text-sm" :class="disabled && 'opacity-50'">
    <span v-if="label">{{ label }}</span>
    <button
      type="button"
      role="switch"
      :aria-checked="model"
      :aria-label="label"
      :disabled="disabled"
      class="relative h-6 w-11 rounded-pill transition-colors"
      :class="model ? 'bg-brand' : 'bg-ink-muted'"
      @click="model = !model"
    >
      <span
        class="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform"
        :class="model ? 'translate-x-5' : 'translate-x-0'"
      />
    </button>
  </label>
</template>
