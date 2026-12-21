<script setup lang="ts">
/** Molecule: Alt çizgili yatay sekmeler (header'daki Restoran / Gel Al / Y-Market, arama sekmeleri, menü bölümleri) */
interface TabItem {
  key: string
  label: string
  count?: number
}

interface Props {
  items: TabItem[]
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), { size: 'md' })
const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="scrollbar-none flex overflow-x-auto" role="tablist">
    <button
      v-for="t in items"
      :key="t.key"
      type="button"
      role="tab"
      :aria-selected="model === t.key"
      class="relative shrink-0 whitespace-nowrap px-4 font-semibold transition"
      :class="[
        size === 'sm' ? 'py-2 text-sm' : 'py-3 text-sm',
        model === t.key ? 'text-ink-strong' : 'text-ink-muted hover:text-ink',
      ]"
      @click="model = t.key"
    >
      {{ t.label }}<template v-if="t.count !== undefined"> ({{ t.count }})</template>
      <span v-if="model === t.key" class="absolute inset-x-2 bottom-0 h-[3px] rounded-t bg-ink-strong" />
    </button>
  </div>
</template>
