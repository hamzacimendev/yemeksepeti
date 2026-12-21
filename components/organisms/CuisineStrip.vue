<script setup lang="ts">
import type { Cuisine } from '~/types'

/** Organism: "Mutfaklar" şeridi — yatay kaydırılan mutfak kutucukları */
withDefaults(defineProps<{ cuisines: Cuisine[]; active?: string; title?: string }>(), { active: undefined, title: 'Mutfaklar' })
const { el, canPrev, canNext, next, prev } = useHorizontalScroll()
</script>

<template>
  <section class="relative">
    <AtomsHeading variant="display" class="mb-4">{{ title }}</AtomsHeading>
    <div ref="el" class="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:px-0">
      <MoleculesCuisineTile v-for="c in cuisines" :key="c.slug" :label="c.name" :image="c.image" :to="`/mutfak/${c.slug}`" :active="active === c.slug" />
    </div>
    <AtomsIconButton v-if="canPrev" icon="arrow-left" label="Önceki" class="absolute -left-4 top-[55%] hidden lg:flex" @click="prev" />
    <AtomsIconButton v-if="canNext" icon="arrow-right" label="Sonraki" class="absolute -right-4 top-[55%] hidden lg:flex" @click="next" />
  </section>
</template>
