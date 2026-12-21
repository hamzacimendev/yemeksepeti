<script setup lang="ts" generic="T extends string">
import type { SelectOption } from '~/types'

/** Molecule: Başlıklı radyo grubu (filtre panelindeki "Sıralama") */
interface Props {
  title?: string
  name: string
  options: SelectOption<T>[]
}

defineProps<Props>()
const model = defineModel<T>({ required: true })
const proxy = computed<string | null>({
  get: () => model.value,
  set: (v) => {
    if (v !== null) model.value = v as T
  },
})
</script>

<template>
  <fieldset class="min-w-0">
    <legend v-if="title" class="mb-3 text-sm font-semibold text-ink-strong">{{ title }}</legend>
    <div class="flex flex-col gap-3">
      <AtomsRadio v-for="opt in options" :key="opt.value" v-model="proxy" :name="name" :value="opt.value" :label="opt.label" />
    </div>
  </fieldset>
</template>
