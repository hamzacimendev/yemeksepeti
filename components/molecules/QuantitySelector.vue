<script setup lang="ts">
/** Molecule: Adet seçici ( − 1 + ). min'e inince "çöp kutusu" gösterilebilir. */
interface Props {
  min?: number
  max?: number
  size?: 'sm' | 'md'
  removable?: boolean
}

const props = withDefaults(defineProps<Props>(), { min: 1, max: 20, size: 'md', removable: false })
const model = defineModel<number>({ default: 1 })
const emit = defineEmits<{ remove: [] }>()

function dec() {
  if (model.value <= props.min) {
    if (props.removable) emit('remove')
    return
  }
  model.value -= 1
}
function inc() {
  if (model.value < props.max) model.value += 1
}
</script>

<template>
  <div class="inline-flex items-center gap-2" role="group" aria-label="Adet">
    <button
      type="button"
      class="flex items-center justify-center rounded-full border border-line-strong text-ink transition hover:bg-surface-muted disabled:opacity-40"
      :class="size === 'sm' ? 'h-7 w-7' : 'h-8 w-8'"
      :disabled="!removable && model <= min"
      :aria-label="removable && model <= min ? 'Ürünü kaldır' : 'Azalt'"
      @click="dec"
    >
      <AtomsIcon :name="removable && model <= min ? 'trash' : 'minus'" :size="size === 'sm' ? 14 : 16" />
    </button>
    <span class="min-w-[20px] text-center text-sm font-semibold" aria-live="polite">{{ model }}</span>
    <button
      type="button"
      class="flex items-center justify-center rounded-full border border-line-strong text-ink transition hover:bg-surface-muted disabled:opacity-40"
      :class="size === 'sm' ? 'h-7 w-7' : 'h-8 w-8'"
      :disabled="model >= max"
      aria-label="Arttır"
      @click="inc"
    >
      <AtomsIcon name="plus" :size="size === 'sm' ? 14 : 16" />
    </button>
  </div>
</template>
