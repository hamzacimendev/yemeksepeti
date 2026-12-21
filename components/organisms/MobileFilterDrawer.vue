<script setup lang="ts">
/** Organism: Mobil filtre paneli (çekmece) — masaüstündeki FilterSidebar'ı çekmece içinde gösterir */
const props = withDefaults(defineProps<{ variant?: 'delivery' | 'pickup' | 'shop'; resultCount?: number }>(), {
  variant: 'delivery',
  resultCount: undefined,
})
const ui = useUiStore()
const open = computed({
  get: () => ui.activeDrawer === 'filters',
  set: (v: boolean) => (v ? ui.openDrawer('filters') : ui.closeDrawer()),
})
</script>

<template>
  <MoleculesDrawer v-model:open="open" side="left" width="360px">
    <template #header><span /></template>
    <OrganismsFilterSidebar :variant="props.variant" />
    <template #footer>
      <AtomsButton block size="lg" @click="ui.closeDrawer()">
        Sonuçları göster<template v-if="resultCount !== undefined"> ({{ resultCount }})</template>
      </AtomsButton>
    </template>
  </MoleculesDrawer>
</template>
