<script setup lang="ts">
/**
 * Organism: Site alt bilgisi — şehir × mutfak bağlantıları, tüm şehirler,
 * kurumsal bağlantılar ve sosyal medya.
 */
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })

const catalog = useCatalogStore()
await useAsyncData('footer-catalog', () => catalog.load().then(() => true))

const featuredCities = computed(() => catalog.popularCities.slice(0, 4))
const cityCuisines = computed(() => catalog.cuisines.slice(0, 8))

const links = [
  { to: '/yardim', label: 'Yardım Merkezi' },
  { to: '/kullanim-kosullari', label: 'Kullanım Koşulları' },
  { to: '/yardim', label: 'S.S.S. ve İşlem Rehberi' },
  { to: '/cerez-politikasi', label: 'Çerez Politikası' },
  { to: '/iletisim', label: 'İletişim' },
  { to: '/iletisim', label: 'İş Ortağımız Olun' },
  { to: '/hakkimizda', label: 'Kurumsal Site' },
  { to: '/gizlilik-politikasi', label: 'Aydınlatma Metni' },
  { to: '/gizlilik-politikasi', label: 'Kişisel Verilerin Korunması ve Gizlilik Politikası' },
  { to: '/iade-ve-degisim', label: 'İade ve Değişim Koşulları' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/sehir/istanbul', label: "Türkiye'deki tüm şehirler" },
]
const socials = [
  { icon: 'linkedin' as const, label: 'LinkedIn' },
  { icon: 'instagram' as const, label: 'Instagram' },
  { icon: 'facebook' as const, label: 'Facebook' },
  { icon: 'x' as const, label: 'X' },
]
</script>

<template>
  <footer class="mt-16 border-t border-line bg-white">
    <div class="container">
      <template v-if="!compact">
        <section class="border-b border-line py-10">
          <h2 class="mb-6 text-lg font-bold text-ink-strong">Mutfaklar</h2>
          <div class="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            <div v-for="city in featuredCities" :key="city.slug" class="flex flex-col gap-2.5">
              <NuxtLink :to="`/sehir/${city.slug}`" class="ys-link text-sm font-semibold">{{ city.name }}</NuxtLink>
              <NuxtLink v-for="c in cityCuisines" :key="`${city.slug}-${c.slug}`" :to="`/mutfak/${c.slug}`" class="ys-link w-fit text-sm">
                {{ c.name }}
              </NuxtLink>
            </div>
          </div>
        </section>
        <section class="border-b border-line py-10">
          <h2 class="mb-6 text-lg font-bold text-ink-strong">Diğer Şehirler</h2>
          <div class="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 md:grid-cols-4">
            <NuxtLink v-for="city in catalog.cities" :key="city.slug" :to="`/sehir/${city.slug}`" class="ys-link w-fit text-sm">
              {{ city.name }}
            </NuxtLink>
          </div>
        </section>
      </template>

      <section class="grid gap-6 py-10 md:grid-cols-4">
        <p class="text-sm text-ink-muted">© Yemeksepeti Klon<br><span class="text-xs">Eğitim amaçlı proje — ticari değildir.</span></p>
        <nav class="grid gap-x-6 gap-y-4 sm:grid-cols-2 md:col-span-3 md:grid-cols-3" aria-label="Kurumsal bağlantılar">
          <NuxtLink v-for="(l, i) in links" :key="`${l.label}-${i}`" :to="l.to" class="ys-link w-fit text-sm font-semibold">{{ l.label }}</NuxtLink>
        </nav>
      </section>

      <div class="flex items-center justify-between border-t border-line py-6">
        <div class="flex items-center gap-4">
          <AtomsLogo size="sm" />
          <span class="h-8 w-px bg-line" />
          <span class="text-sm font-bold italic text-brand">Web Programlama</span>
        </div>
        <div class="flex gap-2">
          <a
            v-for="s in socials"
            :key="s.label"
            href="#"
            :aria-label="s.label"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-surface-muted"
            @click.prevent
          >
            <AtomsIcon :name="s.icon" :size="18" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
