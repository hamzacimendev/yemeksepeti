<script setup lang="ts">
/** Molecule: Arama kutusu (header'daki gri, yuvarlak arama alanı ve "Menüde Ara") */
interface Props {
  placeholder?: string
  size?: 'sm' | 'md' | 'lg'
  focused?: boolean
}

withDefaults(defineProps<Props>(), { placeholder: 'Ara', size: 'md', focused: false })
const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ submit: [string]; focus: []; clear: [] }>()

function clear() {
  model.value = ''
  emit('clear')
}
</script>

<template>
  <form
    role="search"
    class="flex items-center gap-2 rounded-pill bg-surface-muted px-4 transition"
    :class="[
      { 'h-9': size === 'sm', 'h-11': size === 'md', 'h-12': size === 'lg' },
      focused ? 'bg-white ring-2 ring-ink-strong' : '',
    ]"
    @submit.prevent="emit('submit', model.trim())"
  >
    <AtomsIcon name="search" :size="size === 'sm' ? 16 : 20" class="text-ink-muted" />
    <input
      v-model="model"
      type="search"
      :placeholder="placeholder"
      :aria-label="placeholder"
      class="h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted focus-visible:ring-0 focus-visible:ring-offset-0 [&::-webkit-search-cancel-button]:hidden"
      @focus="emit('focus')"
    >
    <button v-if="model" type="button" aria-label="Temizle" class="text-ink-muted hover:text-ink" @click="clear">
      <AtomsIcon name="close" :size="16" />
    </button>
  </form>
</template>
