<script setup lang="ts">
import type { SelectOption } from '~/types'

/** Atom: Yerel select kutusu (şehir seçimi, "Bu ürün mevcut değilse") */
interface Props {
  options: SelectOption[]
  placeholder?: string
  invalid?: boolean
  id?: string
}

withDefaults(defineProps<Props>(), { placeholder: undefined, invalid: false, id: undefined })
const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="relative">
    <select
      :id="id"
      v-model="model"
      class="h-12 w-full appearance-none rounded-lg border bg-white pl-4 pr-10 text-sm outline-none focus:border-ink"
      :class="invalid ? 'border-danger' : 'border-line-strong'"
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </select>
    <AtomsIcon name="chevron-down" :size="18" class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted" />
  </div>
</template>
