<script setup lang="ts">
/**
 * Molecule: Modal pencere kabuğu. Body'ye teleport edilir; ESC ve arka plana tıklama ile kapanır.
 * İçerik slot'larla verilir; durum v-model:open ile dışarıdan yönetilir.
 */
interface Props {
  title?: string
  size?: 'sm' | 'md' | 'lg'
  showBack?: boolean
  bodyClass?: string
}

const props = withDefaults(defineProps<Props>(), { title: undefined, size: 'md', showBack: false, bodyClass: '' })
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ back: []; close: [] }>()

function close() {
  open.value = false
  emit('close')
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}

watch(open, (value) => {
  if (import.meta.client) document.body.style.overflow = value ? 'hidden' : ''
})
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})

const widths = { sm: 'max-w-[340px]', md: 'max-w-[540px]', lg: 'max-w-[720px]' }
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-modal flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
        @mousedown.self="close"
      >
        <div
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          class="flex max-h-[92vh] w-full animate-pop-in flex-col overflow-hidden rounded-t-xl bg-white shadow-pop sm:rounded-xl"
          :class="widths[props.size]"
        >
          <header
            v-if="title || showBack || $slots.header"
            class="flex items-center gap-3 border-b border-line px-5 py-4"
          >
            <AtomsIconButton v-if="showBack" icon="arrow-left" label="Geri" variant="plain" size="sm" @click="emit('back')" />
            <slot name="header">
              <h2 class="flex-1 truncate text-lg font-semibold text-ink-strong">{{ title }}</h2>
            </slot>
            <AtomsIconButton icon="close" label="Kapat" size="md" class="ml-auto" @click="close" />
          </header>
          <AtomsIconButton
            v-else
            icon="close"
            label="Kapat"
            class="absolute right-4 top-4 z-10"
            @click="close"
          />
          <div class="relative flex-1 overflow-y-auto" :class="bodyClass || 'p-6'">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="border-t border-line px-5 py-4">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
