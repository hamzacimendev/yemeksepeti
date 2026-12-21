<script setup lang="ts">
import { formatDate } from '~/utils/format'

/** Molecule: Tek bir yorum — kullanıcı adı, yıldız, tarih, yorum metni */
interface Props {
  userName: string
  rating: number
  comment: string
  createdAt: string
  title?: string
}

withDefaults(defineProps<Props>(), { title: undefined })
</script>

<template>
  <article class="border-b border-line py-4 last:border-b-0">
    <div class="flex items-center justify-between gap-3">
      <p class="text-sm font-semibold text-ink-strong">{{ title ?? userName }}</p>
      <time class="text-xs text-ink-muted" :datetime="createdAt">{{ formatDate(createdAt) }}</time>
    </div>
    <div class="mt-1 flex gap-0.5" :aria-label="`${rating} / 5 yıldız`">
      <AtomsIcon v-for="n in 5" :key="n" name="star" :size="14" :filled="n <= rating" class="text-brand" />
    </div>
    <p class="mt-2 text-sm text-ink">{{ comment }}</p>
    <slot />
  </article>
</template>
