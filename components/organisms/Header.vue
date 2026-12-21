<script setup lang="ts">
/**
 * Organism: Site üst bilgisi.
 * Satır 1: logo · adres seçici · giriş/hesap · dil · favoriler · sepet
 * Satır 2 (showNav): Restoran / Gel Al / Y-Market / Marketler sekmeleri + arama kutusu
 */
interface Props {
  showNav?: boolean
  showSearch?: boolean
  showAddress?: boolean
}

withDefaults(defineProps<Props>(), { showNav: true, showSearch: true, showAddress: true })

const route = useRoute()
const ui = useUiStore()
const auth = useAuthStore()
const cart = useCartStore()
const addresses = useAddressStore()

const tabs = [
  { to: '/', label: 'Restoran', icon: 'scooter' as const, match: (p: string) => p === '/' || p.startsWith('/mutfak') || p.startsWith('/kampanya') },
  { to: '/gel-al', label: 'Gel Al', icon: 'walk' as const, match: (p: string) => p.startsWith('/gel-al') },
  { to: '/market', label: 'Y-Market', icon: 'bag' as const, match: (p: string) => p.startsWith('/market') && !p.startsWith('/marketler') },
  { to: '/marketler', label: 'Marketler', icon: 'store' as const, match: (p: string) => p.startsWith('/marketler') },
]

const addressText = computed(() => {
  const a = auth.isLoggedIn ? addresses.selected : null
  if (a) return `${a.title}, ${a.street} No:${a.buildingNo}, ${a.district} ${a.city}`
  return ui.guestAddress ? `Yeni Adres ${ui.guestAddress}` : 'Yeni Adres Adresinizi seçin'
})

const isPickup = computed(() => route.path.startsWith('/gel-al'))
const searchPlaceholder = computed(() =>
  route.path.startsWith('/marketler') ? 'Mağaza, kategori veya ürün arayın' : 'Yemek, mutfak veya restoran arayın',
)
</script>

<template>
  <header class="sticky top-0 z-header bg-white shadow-header">
    <!-- Satır 1 -->
    <div class="container flex h-16 items-center gap-3 md:gap-6">
      <AtomsIconButton icon="menu" label="Menüyü aç" variant="plain" class="-ml-2 lg:hidden" @click="ui.openDrawer('mobileMenu')" />
      <AtomsLogo />

      <div v-if="showAddress" class="hidden min-w-0 flex-1 items-center justify-center gap-4 md:flex">
        <button
          type="button"
          class="flex min-w-0 items-center gap-2 rounded-pill px-3 py-2 text-sm text-ink hover:bg-surface-muted"
          @click="ui.openModal('address')"
        >
          <AtomsIcon name="pin" :size="20" />
          <span class="truncate">{{ addressText }}</span>
        </button>
        <span v-if="isPickup || ui.guestAddress || auth.isLoggedIn" class="hidden items-center gap-1.5 whitespace-nowrap text-sm text-ink xl:flex">
          <AtomsIcon name="clock" :size="18" /> Zaman {{ isPickup ? 'Hemen' : 'Standart' }}
        </span>
      </div>
      <div v-else class="flex-1" />

      <div class="ml-auto flex items-center gap-2 md:gap-3">
        <ClientOnly>
          <template v-if="auth.isLoggedIn">
            <OrganismsAccountMenu />
          </template>
          <template v-else>
            <AtomsButton variant="outline" size="md" class="hidden sm:inline-flex" @click="ui.openLogin('welcome')">Giriş Yap</AtomsButton>
            <AtomsButton size="md" class="hidden lg:inline-flex" @click="ui.openLogin('register')">Ücretsiz teslimat için kaydolun</AtomsButton>
          </template>
          <template #fallback>
            <AtomsSkeleton width="96px" height="40px" class="hidden sm:block" />
          </template>
        </ClientOnly>

        <button type="button" class="hidden items-center gap-1.5 px-1 text-sm font-semibold text-ink md:flex" aria-label="Dil seçimi">
          <AtomsIcon name="globe" :size="20" /> TR <AtomsIcon name="chevron-down" :size="16" class="text-brand" />
        </button>

        <ClientOnly>
          <NuxtLink
            v-if="auth.isLoggedIn"
            to="/hesap/favoriler"
            class="hidden h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-surface-muted sm:flex"
            aria-label="Favorilerim"
          >
            <AtomsIcon name="heart" :size="22" />
          </NuxtLink>
        </ClientOnly>

        <button
          type="button"
          class="relative flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted text-ink transition hover:bg-surface-dim"
          aria-label="Sepetim"
          @click="ui.openDrawer('miniCart')"
        >
          <AtomsIcon name="basket" :size="22" />
          <ClientOnly><AtomsCountBadge :count="cart.totals.itemCount" /></ClientOnly>
        </button>
      </div>
    </div>

    <!-- Mobil adres satırı -->
    <button
      v-if="showAddress"
      type="button"
      class="container flex w-full items-center gap-2 pb-2 text-left text-sm md:hidden"
      @click="ui.openModal('address')"
    >
      <AtomsIcon name="pin" :size="18" class="text-brand" />
      <span class="truncate">{{ addressText }}</span>
      <AtomsIcon name="chevron-down" :size="16" class="text-brand" />
    </button>

    <!-- Satır 2: sekmeler + arama -->
    <div v-if="showNav || showSearch" class="container flex flex-col-reverse gap-2 pb-2 lg:h-[56px] lg:flex-row lg:items-end lg:pb-0">
      <nav v-if="showNav" class="scrollbar-none -mx-4 flex overflow-x-auto px-4 lg:mx-0 lg:px-0" aria-label="Ana sekmeler">
        <NuxtLink
          v-for="tab in tabs"
          :key="tab.to"
          :to="tab.to"
          class="relative flex shrink-0 items-center gap-2 px-4 pb-3 pt-2 text-sm font-semibold transition"
          :class="tab.match(route.path) ? 'text-ink-strong' : 'text-ink-muted hover:text-ink'"
        >
          <AtomsIcon :name="tab.icon" :size="20" />
          {{ tab.label }}
          <AtomsBadge v-if="tab.label === 'Y-Market' && auth.isLoggedIn" variant="deal">Yeni: Tarifler</AtomsBadge>
          <span v-if="tab.match(route.path)" class="absolute inset-x-0 bottom-0 h-[3px] rounded-t bg-ink-strong" />
        </NuxtLink>
      </nav>
      <div v-if="showSearch" class="lg:ml-auto lg:w-[336px] lg:pb-2">
        <OrganismsSearchPanel :placeholder="searchPlaceholder" />
      </div>
    </div>
  </header>
</template>
