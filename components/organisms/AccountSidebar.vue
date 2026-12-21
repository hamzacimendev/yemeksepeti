<script setup lang="ts">
/** Organism: Hesap alanının yan menüsü (account layout) */
const auth = useAuthStore()
const { logout } = useAuth()
const route = useRoute()

const items = [
  { to: '/hesap', label: 'Profilim', icon: 'user' as const, exact: true },
  { to: '/hesap/siparisler', label: 'Önceki Siparişlerim', icon: 'receipt' as const },
  { to: '/hesap/adresler', label: 'Adreslerim', icon: 'pin' as const },
  { to: '/hesap/favoriler', label: 'Favorilerim', icon: 'heart' as const },
  { to: '/hesap/degerlendirmeler', label: 'Değerlendirmelerim', icon: 'star' as const },
  { to: '/hesap/kuponlar', label: 'Cüzdan & Kuponlarım', icon: 'wallet' as const },
]

const isActive = (to: string, exact?: boolean) => (exact ? route.path === to : route.path.startsWith(to))
</script>

<template>
  <nav class="rounded-lg bg-white p-3 shadow-card" aria-label="Hesap menüsü">
    <div class="border-b border-line px-3 pb-4 pt-2">
      <p class="text-xs text-ink-muted">Hesabım</p>
      <p class="truncate text-lg font-bold text-ink-strong">{{ auth.fullName || auth.firstName }}</p>
      <p class="truncate text-xs text-ink-muted">{{ auth.user?.email }}</p>
    </div>
    <ul class="scrollbar-none mt-2 flex gap-1 overflow-x-auto lg:flex-col">
      <li v-for="item in items" :key="item.to" class="shrink-0">
        <NuxtLink
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition"
          :class="isActive(item.to, item.exact) ? 'bg-brand-light font-semibold text-brand' : 'text-ink hover:bg-surface-muted'"
        >
          <AtomsIcon :name="item.icon" :size="20" /> {{ item.label }}
        </NuxtLink>
      </li>
      <li class="shrink-0 lg:mt-2 lg:border-t lg:border-line lg:pt-2">
        <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink hover:bg-surface-muted" @click="logout">
          <AtomsIcon name="logout" :size="20" /> Çıkış yap
        </button>
      </li>
    </ul>
  </nav>
</template>
