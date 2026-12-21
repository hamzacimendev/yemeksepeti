<script setup lang="ts">
import type { BreadcrumbItem } from '~/types'

/** Molecule: Sayfa yolu — "Anasayfa › İstanbul › Burgerium" */
defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav aria-label="Sayfa yolu">
    <ol class="flex flex-wrap items-center gap-1.5 text-sm">
      <li v-for="(item, i) in items" :key="`${item.label}-${i}`" class="flex items-center gap-1.5">
        <NuxtLink v-if="item.to && i < items.length - 1" :to="item.to" class="text-ink underline underline-offset-4 hover:text-brand">
          {{ item.label }}
        </NuxtLink>
        <span v-else class="text-ink" aria-current="page">{{ item.label }}</span>
        <AtomsIcon v-if="i < items.length - 1" name="chevron-right" :size="14" class="text-ink-muted" />
      </li>
    </ol>
  </nav>
</template>
