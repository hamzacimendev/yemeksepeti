<script setup lang="ts">
/** Molecule: Çok adımlı ödeme göstergesi (Adres → Teslimat → Ödeme) */
interface Props {
  steps: string[]
  current: number
}

defineProps<Props>()
const emit = defineEmits<{ go: [index: number] }>()
</script>

<template>
  <ol class="flex items-center gap-2" aria-label="Ödeme adımları">
    <li v-for="(step, i) in steps" :key="step" class="flex flex-1 items-center gap-2 last:flex-none">
      <button
        type="button"
        class="flex items-center gap-2 text-sm font-semibold"
        :class="i <= current ? 'text-ink-strong' : 'text-ink-soft'"
        :disabled="i > current"
        :aria-current="i === current ? 'step' : undefined"
        @click="emit('go', i)"
      >
        <span
          class="flex h-7 w-7 items-center justify-center rounded-full text-xs"
          :class="i < current ? 'bg-ink-strong text-white' : i === current ? 'bg-brand text-white' : 'bg-surface-dim text-ink-muted'"
        >
          <AtomsIcon v-if="i < current" name="check" :size="14" :stroke-width="3" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <span class="hidden sm:inline">{{ step }}</span>
      </button>
      <span v-if="i < steps.length - 1" class="h-0.5 flex-1 rounded" :class="i < current ? 'bg-ink-strong' : 'bg-line'" />
    </li>
  </ol>
</template>
