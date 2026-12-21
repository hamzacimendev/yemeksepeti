<script setup lang="ts">
/** Atom: Seçilebilir hap (pill) — "Express teslimat", popüler aramalar, fiyat aralığı */
interface Props {
  active?: boolean
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), { active: false, size: 'md' })
defineEmits<{ click: [MouseEvent] }>()
</script>

<template>
  <button
    type="button"
    :aria-pressed="active"
    class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border font-semibold transition"
    :class="[
      active ? 'border-ink-strong bg-ink-strong text-white' : 'border-line-strong bg-white text-ink hover:border-ink',
      size === 'sm' ? 'h-8 px-3 text-xs' : 'h-9 px-4 text-sm',
    ]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>
