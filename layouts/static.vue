<script setup lang="ts">
/** Template: Bilgilendirme sayfaları — header (sekmesiz) + dar metin sütunu + yan gezinti + footer */
const links = [
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/yardim', label: 'S.S.S. ve Yardım' },
  { to: '/iletisim', label: 'İletişim' },
  { to: '/gizlilik-politikasi', label: 'Gizlilik Politikası' },
  { to: '/iade-ve-degisim', label: 'İade ve Değişim Koşulları' },
  { to: '/kullanim-kosullari', label: 'Kullanım Koşulları' },
  { to: '/cerez-politikasi', label: 'Çerez Politikası' },
]
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white">
    <OrganismsHeader :show-nav="false" :show-search="false" :show-address="false" />
    <main class="container flex-1 py-8 md:py-12">
      <div class="grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav class="hidden lg:block" aria-label="Bilgilendirme sayfaları">
          <ul class="sticky top-24 flex flex-col gap-1">
            <li v-for="l in links" :key="l.to">
              <NuxtLink :to="l.to" class="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-surface-muted" active-class="bg-brand-light font-semibold text-brand">
                {{ l.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <article class="mx-auto w-full max-w-[760px] text-justify text-sm leading-6 text-ink">
          <slot />
        </article>
      </div>
    </main>
    <OrganismsFooter compact />
    <OrganismsGlobalOverlays />
  </div>
</template>
