import type { ApiResponse, SearchDiscovery, SearchSuggestion } from '~/types'

/** Header arama kutusu: gecikmeli (debounce) otomatik tamamlama ve keşif verisi */
export function useSearch() {
  const term = ref('')
  const debounced = useDebounce(term, 250)
  const suggestions = ref<SearchSuggestion[]>([])
  const loading = ref(false)
  const discovery = ref<SearchDiscovery | null>(null)

  watch(debounced, async (q) => {
    const value = q.trim()
    if (value.length < 2) {
      suggestions.value = []
      return
    }
    loading.value = true
    try {
      suggestions.value = (await apiFetch<ApiResponse<SearchSuggestion[]>>('/search/suggestions', { q: value, limit: 8 })).data
    } catch {
      suggestions.value = []
    } finally {
      loading.value = false
    }
  })

  async function loadDiscovery() {
    if (discovery.value) return
    try {
      discovery.value = (await apiFetch<ApiResponse<SearchDiscovery>>('/search/discovery')).data
    } catch {
      discovery.value = { quickLinks: [], popularSearches: [] }
    }
  }

  function linkFor(s: SearchSuggestion): string {
    if (s.type === 'restaurant') return `/restoran/${s.slug}`
    if (s.type === 'cuisine') return `/mutfak/${s.slug}`
    return `/urun/${s.slug}`
  }

  return { term, suggestions, loading, discovery, loadDiscovery, linkFor }
}
