<script setup lang="ts">
import type { ApiResponse, Coupon } from '~/types'

/** Cüzdan & Kuponlarım (CSR) */
useSeoMeta({ title: 'Kuponlarım', robots: 'noindex' })
const toast = useToast()
const { data, pending, error, refresh } = await useAsyncData('my-coupons', async () => (await apiFetch<ApiResponse<Coupon[]>>('/coupons')).data, { server: false })

function copy(code: string) {
  void navigator.clipboard?.writeText(code)
  toast.success(`${code} kopyalandı.`)
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <section class="flex items-center gap-4 rounded-lg bg-brand p-6 text-white shadow-card">
      <AtomsIcon name="wallet" :size="40" />
      <div>
        <p class="text-sm opacity-90">Cüzdan bakiyesi</p>
        <p class="text-3xl font-bold">0,00 TL</p>
      </div>
      <AtomsButton variant="outline" class="ml-auto border-white bg-transparent text-white hover:bg-white/10" @click="toast.info('Bakiye yükleme bu demo projede simüle edilmektedir.')">Bakiye yükle</AtomsButton>
    </section>
    <section class="rounded-lg bg-white p-6 shadow-card">
      <h1 class="text-2xl font-bold text-ink-strong">Kuponlarım</h1>
      <div v-if="pending" class="mt-4 flex gap-3"><AtomsSkeleton v-for="n in 3" :key="n" width="260px" height="110px" /></div>
      <MoleculesErrorState v-else-if="error" class="mt-4" :message="apiErrorInfo(error).message" @retry="refresh" />
      <MoleculesEmptyState v-else-if="!data?.length" title="Kuponun yok" icon="ticket" />
      <div v-else class="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div v-for="c in data" :key="c.id" class="flex flex-col">
          <MoleculesCouponCard :coupon="c" class="!w-full" @apply="copy(c.code)" />
          <p class="mt-1 text-xs text-ink-muted">Son kullanım: {{ new Date(c.validUntil).toLocaleDateString('tr-TR') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
