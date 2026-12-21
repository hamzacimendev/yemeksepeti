<script setup lang="ts">
/**
 * Organism: Header arama kutusu + açılır panel.
 * Boşken hızlı kategoriler ve popüler aramalar; yazınca otomatik tamamlama önerileri gösterir.
 */
const props = withDefaults(defineProps<{ placeholder?: string }>(), { placeholder: 'Yemek, mutfak veya restoran arayın' })

const ui = useUiStore()
const router = useRouter()
const { term, suggestions, loading, discovery, loadDiscovery, linkFor } = useSearch()
const tab = ref('all')
const tabs = [
  { key: 'all', label: 'Hepsi' },
  { key: 'restaurant', label: 'Restoran' },
  { key: 'pickup', label: 'Gel Al' },
  { key: 'shop', label: 'Marketler' },
]

const filteredSuggestions = computed(() =>
  tab.value === 'all' || tab.value === 'pickup' ? suggestions.value : suggestions.value.filter((s) => (tab.value === 'restaurant' ? s.type !== 'product' : true)),
)

function open() {
  ui.searchOpen = true
  void loadDiscovery()
}

function close() {
  ui.searchOpen = false
}

async function submit(q: string) {
  if (q.length < 2) return
  close()
  await router.push({ path: '/arama', query: { q, ...(tab.value === 'pickup' ? { tip: 'gel-al' } : {}) } })
}

function go(to: string) {
  close()
  return router.push(to)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="relative">
    <MoleculesSearchBar
      v-model="term"
      :placeholder="props.placeholder"
      :focused="ui.searchOpen"
      size="md"
      class="relative z-dropdown"
      @focus="open"
      @submit="submit"
    />

    <Teleport to="body">
      <div v-if="ui.searchOpen" class="fixed inset-0 top-0 z-[35] bg-black/40" @click="close" />
    </Teleport>

    <div
      v-if="ui.searchOpen"
      class="absolute right-0 top-[calc(100%+8px)] z-dropdown w-[calc(100vw-32px)] max-w-[910px] animate-pop-in overflow-hidden rounded-xl bg-white shadow-pop md:w-[720px] lg:w-[910px]"
    >
      <MoleculesTabs v-model="tab" :items="tabs" class="border-b border-line px-3" />
      <div class="max-h-[60vh] overflow-y-auto p-4">
        <!-- Öneriler -->
        <template v-if="term.trim().length >= 2">
          <div v-if="loading" class="flex justify-center py-8"><AtomsSpinner /></div>
          <ul v-else-if="filteredSuggestions.length">
            <li v-for="s in filteredSuggestions" :key="`${s.type}-${s.id}`">
              <button type="button" class="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-surface-muted" @click="go(linkFor(s))">
                <AtomsImage :src="s.image" :alt="s.label" class="h-11 w-11 shrink-0" rounded="md" />
                <span class="min-w-0">
                  <span class="block truncate text-sm font-semibold text-ink-strong">{{ s.label }}</span>
                  <span class="block truncate text-xs text-ink-muted">{{ s.type === 'product' ? `Ürün · ${s.sublabel}` : s.sublabel }}</span>
                </span>
              </button>
            </li>
            <li>
              <button type="button" class="mt-1 flex w-full items-center gap-2 rounded-lg p-2 text-sm font-semibold text-brand hover:bg-brand-50" @click="submit(term.trim())">
                <AtomsIcon name="search" :size="18" /> "{{ term.trim() }}" için tüm sonuçları gör
              </button>
            </li>
          </ul>
          <p v-else class="py-8 text-center text-sm text-ink-muted">"{{ term }}" için sonuç bulunamadı.</p>
        </template>

        <!-- Keşif -->
        <template v-else>
          <div class="scrollbar-none flex gap-3 overflow-x-auto pb-2">
            <MoleculesCuisineTile
              v-for="q in discovery?.quickLinks ?? []"
              :key="q.to"
              :label="q.label"
              :image="q.image"
              :to="q.to"
              variant="plain"
              @click="close"
            />
          </div>
          <h3 class="mb-3 mt-4 text-base font-semibold text-ink-strong">Popüler aramalar</h3>
          <div class="flex flex-wrap gap-2">
            <AtomsChip v-for="p in discovery?.popularSearches ?? []" :key="p" size="sm" @click="submit(p)">{{ p }}</AtomsChip>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
