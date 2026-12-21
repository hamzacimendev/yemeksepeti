<script setup lang="ts">
/** 404 — eşleşmeyen tüm rotalar (catch-all) */
const route = useRoute()
useSeoMeta({ title: 'Sayfa bulunamadı', description: 'Aradığınız sayfa bulunamadı.', robots: 'noindex' })
if (import.meta.server) setResponseStatus(useRequestEvent()!, 404, 'Not Found')
</script>

<template>
  <div class="container flex flex-col items-center py-16 text-center md:py-24">
    <p class="text-[96px] font-bold leading-none text-brand md:text-[140px]">404</p>
    <h1 class="mt-4 text-2xl font-bold text-ink-strong">Aradığın sayfayı bulamadık</h1>
    <p class="mt-2 max-w-md text-sm text-ink">
      <code class="rounded bg-surface-muted px-1.5 py-0.5">{{ route.path }}</code> adresinde bir sayfa yok. Taşınmış ya da hiç var olmamış olabilir.
    </p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <AtomsButton to="/" size="lg">Ana sayfaya dön</AtomsButton>
      <AtomsButton to="/kampanyalar" variant="outline" size="lg">Kampanyalara göz at</AtomsButton>
    </div>
  </div>
</template>
