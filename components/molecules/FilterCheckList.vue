<script setup lang="ts">
import type { SelectOption } from '~/types'

/** Molecule: Aranabilir onay kutusu listesi ("Mutfak arayın" + "Daha fazla göster") */
interface Props {
  title: string
  options: SelectOption[]
  searchable?: boolean
  searchPlaceholder?: string
  initialVisible?: number
}

const props = withDefaults(defineProps<Props>(), { searchable: false, searchPlaceholder: 'Ara', initialVisible: 8 })
const model = defineModel<string[]>({ default: () => [] })

const term = ref('')
const expanded = ref(false)

const filtered = computed(() => {
  const t = term.value.toLocaleLowerCase('tr-TR')
  return t ? props.options.filter((o) => o.label.toLocaleLowerCase('tr-TR').includes(t)) : props.options
})
const visible = computed(() => (expanded.value || term.value ? filtered.value : filtered.value.slice(0, props.initialVisible)))

function toggle(value: string, checked: boolean) {
  model.value = checked ? [...model.value, value] : model.value.filter((v) => v !== value)
}
</script>

<template>
  <fieldset class="min-w-0">
    <legend class="mb-3 text-sm font-semibold text-ink-strong">{{ title }}</legend>
    <MoleculesSearchBar v-if="searchable" v-model="term" size="sm" :placeholder="searchPlaceholder" class="mb-3" />
    <div class="flex flex-col gap-3">
      <AtomsCheckbox
        v-for="opt in visible"
        :key="opt.value"
        :model-value="model.includes(opt.value)"
        :label="opt.label"
        @update:model-value="toggle(opt.value, $event)"
      />
      <p v-if="!visible.length" class="text-xs text-ink-muted">Sonuç bulunamadı</p>
    </div>
    <button
      v-if="!term && filtered.length > initialVisible"
      type="button"
      class="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink"
      @click="expanded = !expanded"
    >
      {{ expanded ? 'Daha az göster' : 'Daha fazla göster' }}
      <AtomsIcon :name="expanded ? 'chevron-up' : 'chevron-down'" :size="16" />
    </button>
  </fieldset>
</template>
