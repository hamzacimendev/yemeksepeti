<script setup lang="ts">
import type { Campaign } from '~/types'

/** Molecule: Kampanya kartı (yatay kaydırılan kampanya şeridi) */
defineProps<{ campaign: Campaign; wide?: boolean }>()
</script>

<template>
  <NuxtLink
    :to="`/kampanya/${campaign.slug}`"
    class="block shrink-0 overflow-hidden rounded-xl transition hover:-translate-y-0.5 hover:shadow-card"
    :class="wide ? 'w-full' : 'w-[236px] md:w-[245px]'"
    :aria-label="`${campaign.title} — ${campaign.subtitle}`"
  >
    <AtomsImage :src="campaign.image" :alt="campaign.title" aspect="490 / 196" rounded="lg" />
  </NuxtLink>
</template>
