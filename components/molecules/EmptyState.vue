<script setup lang="ts">
import type { IconName } from '~/utils/icons'

/** Molecule: Boş durum ekranı — "Favori mağazanız yok" */
interface Props {
  title: string
  description?: string
  icon?: IconName
  actionText?: string
  actionTo?: string
}

withDefaults(defineProps<Props>(), { description: undefined, icon: 'bag', actionText: undefined, actionTo: undefined })
defineEmits<{ action: [] }>()
</script>

<template>
  <div class="flex flex-col items-center px-4 py-12 text-center">
    <div class="flex h-24 w-24 rotate-3 items-center justify-center rounded-lg bg-surface-dim shadow-card">
      <span class="flex h-14 w-12 -rotate-3 items-center justify-center rounded bg-brand text-white">
        <AtomsIcon :name="icon" :size="28" :stroke-width="2.2" />
      </span>
    </div>
    <h3 class="mt-6 text-base font-bold text-ink-strong">{{ title }}</h3>
    <p v-if="description" class="mt-1 max-w-sm text-sm text-ink">{{ description }}</p>
    <slot />
    <AtomsButton v-if="actionText" class="mt-6" variant="outline" :to="actionTo" @click="$emit('action')">
      {{ actionText }}
    </AtomsButton>
  </div>
</template>
