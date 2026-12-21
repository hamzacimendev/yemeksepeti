<script setup lang="ts">
/** Atom: Radyo düğmesi (seçiliyken kalın siyah halka — sitedeki "Sıralama" gibi) */
interface Props {
  value: string
  name: string
  label?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), { label: undefined, disabled: false })
const model = defineModel<string | null>({ default: null })
const checked = computed(() => model.value === props.value)
</script>

<template>
  <label class="flex cursor-pointer items-center gap-3 text-sm text-ink" :class="disabled && 'cursor-not-allowed opacity-50'">
    <input v-model="model" type="radio" class="peer sr-only" :name="name" :value="value" :disabled="disabled">
    <span
      class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-brand"
      :class="checked ? 'border-ink-strong' : 'border-ink-muted'"
    >
      <span v-if="checked" class="h-2.5 w-2.5 rounded-full bg-ink-strong" />
    </span>
    <span v-if="label || $slots.default" class="flex-1"><slot>{{ label }}</slot></span>
  </label>
</template>
