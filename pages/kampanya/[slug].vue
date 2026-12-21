<script setup lang="ts">
import type { ApiResponse, Campaign, Restaurant } from '~/types'

/** Kampanya detay (SSR, dinamik rota) — kampanya bilgisi, koşullar ve katılımcı restoranlar */
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const toast = useToast()

const { data, error, pending, refresh } = await useAsyncData(`campaign:${slug.value}`, async () =>
  (await apiFetch<ApiResponse<{ campaign: Campaign; restaurants: Restaurant[] }>>(`/campaigns/${slug.value}`)).data,
)
if (error.value && apiErrorInfo(error.value).status === 404) throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı', fatal: true })

const campaign = computed(() => data.value?.campaign)
const result = computed(() =>
  data.value
    ? { success: true as const, data: data.value.restaurants, meta: { page: 1, limit: 50, total: data.value.restaurants.length, totalPages: 1, hasNext: false, hasPrev: false } }
    : null,
)

useSeoMeta({
  title: () => campaign.value?.title ?? 'Kampanya',
  description: () => campaign.value?.description ?? '',
  ogTitle: () => campaign.value?.title ?? '',
  ogDescription: () => campaign.value?.subtitle ?? '',
  ogImage: () => campaign.value?.image,
})

function copyCode(code: string) {
  void navigator.clipboard?.writeText(code)
  toast.success(`${code} kodu kopyalandı.`)
}
</script>

<template>
  <div class="container py-6">
    <MoleculesErrorState v-if="error && !campaign" :message="apiErrorInfo(error).message" @retry="refresh" />
    <template v-else-if="campaign">
      <MoleculesBreadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Kampanyalar', to: '/kampanyalar' }, { label: campaign.title }]" />
      <section class="mt-4 grid gap-6 overflow-hidden rounded-xl border border-line md:grid-cols-[1.2fr_1fr]">
        <AtomsImage :src="campaign.image" :alt="campaign.title" aspect="490 / 196" rounded="none" eager />
        <div class="flex flex-col justify-center gap-3 p-6">
          <h1 class="text-2xl font-bold text-ink-strong">{{ campaign.title }}</h1>
          <p class="text-sm text-ink">{{ campaign.description }}</p>
          <div v-if="campaign.code" class="flex items-center gap-3">
            <span class="rounded-lg border-2 border-dashed border-brand px-4 py-2 font-mono text-lg font-bold text-brand">{{ campaign.code }}</span>
            <AtomsButton variant="outline" size="sm" @click="copyCode(campaign.code)">Kodu kopyala</AtomsButton>
          </div>
          <p class="text-xs text-ink-muted">Son geçerlilik: {{ new Date(campaign.validUntil).toLocaleDateString('tr-TR') }}</p>
        </div>
      </section>
      <section class="mt-6 rounded-lg bg-surface-muted p-5">
        <h2 class="text-base font-bold">Kampanya koşulları</h2>
        <ul class="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li v-for="t in campaign.terms" :key="t">{{ t }}</li>
        </ul>
      </section>
      <OrganismsRestaurantGrid
        class="mt-10"
        title="Kampanyaya katılan restoranlar"
        :result="result"
        :pending="pending"
        :error="error"
        :columns="4"
        empty-title="Bu kampanyaya şu an katılan restoran yok"
        @retry="refresh"
        @reset="navigateTo('/')"
      />
    </template>
  </div>
</template>
