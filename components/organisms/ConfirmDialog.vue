<script setup lang="ts">
/** Organism: Promise tabanlı onay penceresi (ui.confirm) */
const ui = useUiStore()
const open = computed({
  get: () => ui.activeModal === 'confirm',
  set: (v: boolean) => {
    if (!v) ui.resolveConfirm(false)
  },
})
</script>

<template>
  <MoleculesModal v-model:open="open" size="sm">
    <div v-if="ui.confirmOptions" class="pt-4">
      <h2 class="text-lg font-bold text-ink-strong">{{ ui.confirmOptions.title }}</h2>
      <p class="mt-2 text-sm text-ink">{{ ui.confirmOptions.message }}</p>
      <div class="mt-6 flex flex-col gap-2">
        <AtomsButton block size="lg" @click="ui.resolveConfirm(true)">{{ ui.confirmOptions.confirmText ?? 'Onayla' }}</AtomsButton>
        <AtomsButton block size="lg" variant="outline" @click="ui.resolveConfirm(false)">{{ ui.confirmOptions.cancelText ?? 'Vazgeç' }}</AtomsButton>
      </div>
    </div>
  </MoleculesModal>
</template>
