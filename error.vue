<script setup lang="ts">
import type { NuxtError } from '#app'

/**
 * Genel hata sayfası — createError ile fırlatılan ölümcül hatalar ve beklenmeyen istisnalar.
 * 404 için ayrı mesaj, diğer durumlar için "tekrar dene" seçeneği sunar.
 */
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: () => (is404.value ? 'Sayfa bulunamadı' : 'Bir hata oluştu'), robots: 'noindex' })

const handleError = () => clearError({ redirect: '/' })
const retry = () => {
  if (import.meta.client) window.location.reload()
}
</script>

<template>
  <NuxtLayout name="default">
    <div class="container flex flex-col items-center py-16 text-center md:py-24">
      <span class="flex h-24 w-24 items-center justify-center rounded-full bg-brand-100 text-brand">
        <AtomsIcon :name="is404 ? 'search' : 'info'" :size="48" />
      </span>
      <p class="mt-6 text-sm font-semibold text-brand">Hata {{ error.statusCode }}</p>
      <h1 class="mt-2 text-2xl font-bold text-ink-strong">
        {{ is404 ? 'Aradığın sayfayı bulamadık' : 'Üzgünüz, bir şeyler ters gitti' }}
      </h1>
      <p class="mt-2 max-w-md text-sm text-ink">
        {{ error.statusMessage || (is404 ? 'Sayfa taşınmış ya da kaldırılmış olabilir.' : 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.') }}
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <AtomsButton size="lg" @click="handleError">Ana sayfaya dön</AtomsButton>
        <AtomsButton v-if="!is404" size="lg" variant="outline" @click="retry">Tekrar dene</AtomsButton>
      </div>
    </div>
  </NuxtLayout>
</template>
