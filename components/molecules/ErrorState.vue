<script setup lang="ts">
/** Molecule: Hata durumu — veri çekilemediğinde "Tekrar dene" */
withDefaults(defineProps<{ title?: string; message?: string }>(), {
  title: 'Bir şeyler ters gitti',
  message: 'Veriler yüklenirken bir hata oluştu. Lütfen biraz sonra tekrar deneyin.',
})
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="flex flex-col items-center rounded-lg border border-line bg-white px-4 py-10 text-center" role="alert">
    <span class="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand">
      <AtomsIcon name="info" :size="28" />
    </span>
    <h3 class="mt-4 text-base font-bold text-ink-strong">{{ title }}</h3>
    <p class="mt-1 max-w-md text-sm text-ink-muted">{{ message }}</p>
    <AtomsButton class="mt-5" variant="outline" @click="$emit('retry')">
      <AtomsIcon name="refresh" :size="16" /> Tekrar dene
    </AtomsButton>
  </div>
</template>
