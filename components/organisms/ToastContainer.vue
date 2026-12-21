<script setup lang="ts">
/** Organism: Toast bildirim yığını (sağ alt köşe, mobilde alt orta) */
const ui = useUiStore()
const icons = { success: 'check', error: 'info', info: 'info', warning: 'info' } as const
const colors = { success: 'bg-ink-strong', error: 'bg-danger', info: 'bg-ink-strong', warning: 'bg-warning' }
</script>

<template>
  <div class="pointer-events-none fixed inset-x-4 bottom-4 z-toast flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end" aria-live="polite">
    <TransitionGroup name="toast">
      <div
        v-for="t in ui.toasts"
        :key="t.id"
        role="status"
        class="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg px-4 py-3 text-sm text-white shadow-pop"
        :class="colors[t.type]"
      >
        <AtomsIcon :name="icons[t.type]" :size="18" class="mt-0.5" />
        <span class="flex-1">{{ t.message }}</span>
        <button type="button" class="opacity-70 hover:opacity-100" aria-label="Bildirimi kapat" @click="ui.dismissToast(t.id)">
          <AtomsIcon name="close" :size="16" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
