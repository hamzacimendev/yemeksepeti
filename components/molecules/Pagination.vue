<script setup lang="ts">
/** Molecule: Sayfalama — önceki / sayfa numaraları / sonraki */
interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()
const emit = defineEmits<{ change: [page: number] }>()

const pages = computed<Array<number | '…'>>(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const set = new Set([1, totalPages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= totalPages))
  const sorted = [...set].sort((a, b) => a - b)
  const out: Array<number | '…'> = []
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1]
    if (i > 0 && prev !== undefined && p - prev > 1) out.push('…')
    out.push(p)
  })
  return out
})
</script>

<template>
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-1.5" aria-label="Sayfalama">
    <AtomsIconButton icon="chevron-left" label="Önceki sayfa" variant="muted" :disabled="page <= 1" @click="emit('change', page - 1)" />
    <template v-for="(p, i) in pages" :key="`${p}-${i}`">
      <span v-if="p === '…'" class="px-1 text-ink-muted">…</span>
      <button
        v-else
        type="button"
        class="h-9 min-w-[36px] rounded-full px-2 text-sm font-semibold transition"
        :class="p === page ? 'bg-ink-strong text-white' : 'text-ink hover:bg-surface-muted'"
        :aria-current="p === page ? 'page' : undefined"
        @click="emit('change', p)"
      >
        {{ p }}
      </button>
    </template>
    <AtomsIconButton icon="chevron-right" label="Sonraki sayfa" variant="muted" :disabled="page >= totalPages" @click="emit('change', page + 1)" />
  </nav>
</template>
