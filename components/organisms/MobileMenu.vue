<script setup lang="ts">
/** Organism: Mobil menü çekmecesi (soldan açılır) */
const ui = useUiStore()
const auth = useAuthStore()
const { logout } = useAuth()

const open = computed({
  get: () => ui.activeDrawer === 'mobileMenu',
  set: (v: boolean) => (v ? ui.openDrawer('mobileMenu') : ui.closeDrawer()),
})

const mainLinks = [
  { to: '/', label: 'Restoran', icon: 'scooter' as const },
  { to: '/gel-al', label: 'Gel Al', icon: 'walk' as const },
  { to: '/market', label: 'Y-Market', icon: 'bag' as const },
  { to: '/marketler', label: 'Marketler', icon: 'store' as const },
  { to: '/kampanyalar', label: 'Kampanyalar', icon: 'percent' as const },
]
const accountLinks = [
  { to: '/hesap', label: 'Hesabım', icon: 'user' as const },
  { to: '/hesap/siparisler', label: 'Önceki Siparişlerim', icon: 'receipt' as const },
  { to: '/hesap/adresler', label: 'Adreslerim', icon: 'pin' as const },
  { to: '/hesap/favoriler', label: 'Favorilerim', icon: 'heart' as const },
  { to: '/hesap/degerlendirmeler', label: 'Değerlendirmelerim', icon: 'star' as const },
  { to: '/hesap/kuponlar', label: 'Kuponlarım', icon: 'ticket' as const },
]

function login(view: 'login' | 'register') {
  ui.closeDrawer()
  ui.openLogin(view)
}
</script>

<template>
  <MoleculesDrawer v-model:open="open" side="left" width="340px">
    <template #header>
      <AtomsLogo />
    </template>
    <div v-if="auth.isLoggedIn" class="mb-4 rounded-lg bg-brand-light p-4">
      <p class="text-sm text-ink-muted">Merhaba,</p>
      <p class="text-lg font-bold text-ink-strong">{{ auth.fullName || auth.firstName }}</p>
    </div>
    <div v-else class="mb-4 flex flex-col gap-2">
      <AtomsButton block size="lg" @click="login('register')">Kayıt Ol</AtomsButton>
      <AtomsButton block size="lg" variant="outline" @click="login('login')">Giriş Yap</AtomsButton>
    </div>
    <nav class="flex flex-col" aria-label="Mobil menü">
      <NuxtLink v-for="l in mainLinks" :key="l.to" :to="l.to" class="flex items-center gap-3 border-b border-line py-3.5 text-sm font-semibold text-ink">
        <AtomsIcon :name="l.icon" :size="20" /> {{ l.label }}
      </NuxtLink>
      <template v-if="auth.isLoggedIn">
        <p class="mt-5 text-xs font-semibold uppercase tracking-wide text-ink-muted">Hesabım</p>
        <NuxtLink v-for="l in accountLinks" :key="l.to" :to="l.to" class="flex items-center gap-3 border-b border-line py-3.5 text-sm text-ink">
          <AtomsIcon :name="l.icon" :size="20" /> {{ l.label }}
        </NuxtLink>
      </template>
      <NuxtLink to="/yardim" class="flex items-center gap-3 border-b border-line py-3.5 text-sm text-ink">
        <AtomsIcon name="help" :size="20" /> Yardım Merkezi
      </NuxtLink>
      <button v-if="auth.isLoggedIn" type="button" class="flex items-center gap-3 py-3.5 text-left text-sm text-ink" @click="logout">
        <AtomsIcon name="logout" :size="20" /> Çıkış yap
      </button>
    </nav>
  </MoleculesDrawer>
</template>
