<script setup lang="ts">
/** Molecule: Yandan açılan çekmece (mini sepet, mobil menü, mobil filtre paneli) */
interface Props {
  title?: string
  side?: 'left' | 'right'
  width?: string
}

const props = withDefaults(defineProps<Props>(), { title: undefined, side: 'right', width: '420px' })
const open = defineModel<boolean>('open', { default: false })

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
watch(open, (value) => {
  if (import.meta.client) document.body.style.overflow = value ? 'hidden' : ''
})
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-overlay animate-fade-in bg-black/40" @click="open = false" />
    <aside
      v-if="open"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      class="fixed top-0 z-modal flex h-full w-full flex-col bg-white shadow-drawer"
      :class="props.side === 'right' ? 'right-0 animate-slide-in-right' : 'left-0 animate-slide-in-left'"
      :style="{ maxWidth: props.width }"
    >
      <header class="flex items-center justify-between px-5 pb-3 pt-5">
        <slot name="header">
          <h2 class="text-xl font-bold text-ink-strong">{{ title }}</h2>
        </slot>
        <AtomsIconButton icon="close" label="Kapat" @click="open = false" />
      </header>
      <div class="flex-1 overflow-y-auto px-5 pb-5">
        <slot />
      </div>
      <footer v-if="$slots.footer" class="border-t border-line p-5">
        <slot name="footer" />
      </footer>
    </aside>
  </Teleport>
</template>
