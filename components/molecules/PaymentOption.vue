<script setup lang="ts">
import type { IconName } from '~/utils/icons'

/** Molecule: Ödeme yöntemi satırı (radyo + ikon + etiket + "Tercih edilen") */
interface Props {
  label: string
  description?: string
  icon: IconName
  selected?: boolean
  preferred?: boolean
}

withDefaults(defineProps<Props>(), { description: undefined, selected: false, preferred: false })
defineEmits<{ select: [] }>()
</script>

<template>
  <button
    type="button"
    role="radio"
    :aria-checked="selected"
    class="flex w-full items-center gap-3 rounded-lg border bg-white px-4 py-3.5 text-left transition"
    :class="selected ? 'border-ink-strong' : 'border-line hover:border-line-strong'"
    @click="$emit('select')"
  >
    <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2" :class="selected ? 'border-ink-strong' : 'border-ink-muted'">
      <span v-if="selected" class="h-2.5 w-2.5 rounded-full bg-ink-strong" />
    </span>
    <span class="flex h-7 w-9 items-center justify-center rounded bg-surface-muted text-ink"><AtomsIcon :name="icon" :size="18" /></span>
    <span class="flex-1">
      <span class="block text-sm font-semibold text-ink">{{ label }}</span>
      <span v-if="description" class="block text-xs text-ink-muted">{{ description }}</span>
    </span>
    <AtomsBadge v-if="preferred" variant="neutral">Tercih edilen</AtomsBadge>
  </button>
</template>
