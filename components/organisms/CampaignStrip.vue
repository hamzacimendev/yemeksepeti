<script setup lang="ts">
import type { Campaign } from '~/types'

/** Organism: Yatay kaydırılan "Kampanyalar" şeridi (ok butonlu) */
withDefaults(defineProps<{ campaigns: Campaign[]; title?: string; loading?: boolean }>(), { title: 'Kampanyalar', loading: false })
const { el, canPrev, canNext, next, prev } = useHorizontalScroll()
</script>

<template>
  <section class="relative">
    <MoleculesSectionHeader :title="title" to="/kampanyalar" link-text="Tümünü gör" />
    <div ref="el" class="scrollbar-none -mx-4 flex gap-4 overflow-x-auto scroll-smooth px-4 pb-2 lg:mx-0 lg:px-0">
      <template v-if="loading">
        <AtomsSkeleton v-for="n in 4" :key="n" width="245px" height="98px" rounded="lg" class="shrink-0" />
      </template>
      <MoleculesCampaignCard v-for="c in campaigns" v-else :key="c.id" :campaign="c" />
    </div>
    <AtomsIconButton v-if="canPrev" icon="arrow-left" label="Önceki kampanyalar" size="lg" class="absolute -left-5 top-[60%] hidden -translate-y-1/2 lg:flex" @click="prev" />
    <AtomsIconButton v-if="canNext" icon="arrow-right" label="Sonraki kampanyalar" size="lg" class="absolute -right-5 top-[60%] hidden -translate-y-1/2 lg:flex" @click="next" />
  </section>
</template>
