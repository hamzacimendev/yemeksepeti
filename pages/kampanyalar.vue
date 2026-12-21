<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types'

/** Kampanyalar (SSR) — tüm aktif kampanyaların listesi */
useSeoMeta({
  title: 'Kampanyalar ve İndirimler',
  description: 'Restoran ve market siparişlerinde geçerli güncel kampanyalar, kupon kodları ve indirimler.',
  ogTitle: 'Kampanyalar — Yemeksepeti Klon',
  ogDescription: 'Güncel yemek siparişi kampanyaları ve indirim kuponları.',
})

const filter = ref<'all' | 'delivery' | 'pickup'>('all')
const { data, pending, error, refresh } = await useAsyncData('campaigns', async () => (await apiFetch<ApiResponse<Campaign[]>>('/campaigns')).data)
const list = computed(() => (data.value ?? []).filter((c) => filter.value === 'all' || c.mode === 'all' || c.mode === filter.value))
</script>

<template>
  <div class="container py-6">
    <MoleculesBreadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Kampanyalar' }]" />
    <h1 class="mt-4 text-[28px] font-normal leading-9 text-ink-strong">Kampanyalar</h1>
    <div class="mt-4 flex gap-2">
      <AtomsChip :active="filter === 'all'" size="sm" @click="filter = 'all'">Tümü</AtomsChip>
      <AtomsChip :active="filter === 'delivery'" size="sm" @click="filter = 'delivery'">Restoran</AtomsChip>
      <AtomsChip :active="filter === 'pickup'" size="sm" @click="filter = 'pickup'">Gel Al</AtomsChip>
    </div>
    <div v-if="pending" class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AtomsSkeleton v-for="n in 6" :key="n" height="220px" rounded="lg" />
    </div>
    <MoleculesErrorState v-else-if="error" class="mt-6" :message="apiErrorInfo(error).message" @retry="refresh" />
    <MoleculesEmptyState v-else-if="!list.length" title="Bu kategoride aktif kampanya yok" icon="percent" />
    <div v-else class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="c in list" :key="c.id" class="overflow-hidden rounded-lg border border-line bg-white transition hover:shadow-card">
        <NuxtLink :to="`/kampanya/${c.slug}`">
          <AtomsImage :src="c.image" :alt="c.title" aspect="490 / 196" rounded="none" />
          <div class="p-4">
            <h2 class="text-base font-bold text-ink-strong">{{ c.title }}</h2>
            <p class="mt-1 text-sm text-ink-muted">{{ c.subtitle }}</p>
            <div class="mt-3 flex items-center justify-between text-xs">
              <AtomsBadge v-if="c.code" variant="deal">Kod: {{ c.code }}</AtomsBadge>
              <span class="ml-auto text-ink-muted">Son gün: {{ new Date(c.validUntil).toLocaleDateString('tr-TR') }}</span>
            </div>
          </div>
        </NuxtLink>
      </article>
    </div>
  </div>
</template>
