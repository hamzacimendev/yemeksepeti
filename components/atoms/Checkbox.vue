<script setup lang="ts">
/** Atom: Onay kutusu (kare, siyah işaretli — sitedeki filtre listesindeki gibi) */
interface Props {
  label?: string
  disabled?: boolean
  value?: string
}

withDefaults(defineProps<Props>(), { label: undefined, disabled: false, value: undefined })
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="group flex cursor-pointer items-start gap-3 text-sm text-ink" :class="disabled && 'cursor-not-allowed opacity-50'">
    <input v-model="model" type="checkbox" class="peer sr-only" :disabled="disabled" :value="value">
    <span
      class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2 border-ink-muted transition peer-checked:border-ink-strong peer-checked:bg-ink-strong peer-focus-visible:ring-2 peer-focus-visible:ring-brand"
    >
      <AtomsIcon v-if="model" name="check" :size="14" :stroke-width="3" class="text-white" />
    </span>
    <span v-if="label || $slots.default" class="leading-6"><slot>{{ label }}</slot></span>
  </label>
</template>
