<script setup lang="ts">
/** Organism: Giriş yapmış kullanıcının açılır hesap menüsü ("Hamza ⌃") */
const auth = useAuthStore()
const { logout } = useAuth()
const open = ref(false)
const root = ref<HTMLElement | null>(null)

const items = [
  { to: '/hesap/kuponlar', label: 'Cüzdan & Kuponlarım', icon: 'wallet' as const },
  { to: '/hesap/siparisler', label: 'Önceki Siparişlerim', icon: 'receipt' as const },
  { to: '/hesap', label: 'Hesabım', icon: 'user' as const },
  { to: '/hesap/adresler', label: 'Adreslerim', icon: 'pin' as const },
  { to: '/hesap/degerlendirmeler', label: 'Değerlendirmelerim', icon: 'star' as const },
]

function onDocClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

async function onLogout() {
  open.value = false
  await logout()
}
</script>

<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="flex items-center gap-1.5 rounded-pill px-2 py-2 text-sm font-semibold text-ink hover:bg-surface-muted"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="open = !open"
    >
      <AtomsIcon name="user" :size="20" />
      <span class="hidden max-w-[120px] truncate sm:inline">{{ auth.firstName }}</span>
      <AtomsIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="16" class="text-brand" />
    </button>
    <div
      v-if="open"
      role="menu"
      class="absolute right-0 top-[calc(100%+8px)] z-dropdown w-60 animate-pop-in rounded-xl bg-white p-2 shadow-pop"
    >
      <NuxtLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        role="menuitem"
        class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink hover:bg-surface-muted"
        @click="open = false"
      >
        <AtomsIcon :name="item.icon" :size="20" /> {{ item.label }}
      </NuxtLink>
      <div class="my-1 h-px bg-line" />
      <NuxtLink to="/yardim" role="menuitem" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink hover:bg-surface-muted" @click="open = false">
        <AtomsIcon name="help" :size="20" /> Yardım Merkezi
      </NuxtLink>
      <button type="button" role="menuitem" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink hover:bg-surface-muted" @click="onLogout">
        <AtomsIcon name="logout" :size="20" /> Çıkış yap
      </button>
    </div>
  </div>
</template>
