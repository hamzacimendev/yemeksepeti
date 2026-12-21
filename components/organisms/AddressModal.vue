<script setup lang="ts">
import type { Address } from '~/types'

/** Organism: Adres seçim penceresi — adres arama, popüler lokasyonlar, kayıtlı adresler */
const ui = useUiStore()
const auth = useAuthStore()
const addresses = useAddressStore()
const toast = useToast()

const open = computed({
  get: () => ui.activeModal === 'address',
  set: (v: boolean) => (v ? ui.openModal('address') : ui.closeModal()),
})

const query = ref('')
const locating = ref(false)
const popular = ['İstanbul', 'İzmir', 'Ankara', 'Antalya', 'Bursa']

function applyGuest(text: string) {
  if (text.trim().length < 3) {
    toast.warning('Lütfen geçerli bir adres girin.')
    return
  }
  ui.guestAddress = text.trim()
  ui.closeModal()
  toast.success('Teslimat adresi güncellendi.')
}

function choose(a: Address) {
  addresses.select(a.id)
  ui.closeModal()
  toast.success(`Teslimat adresi: ${a.title}`)
}

function locate() {
  if (!navigator.geolocation) {
    toast.error('Tarayıcınız konum özelliğini desteklemiyor.')
    return
  }
  locating.value = true
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      locating.value = false
      query.value = `Konumum (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`
    },
    () => {
      locating.value = false
      toast.error('Konum alınamadı. Adresinizi elle girin.')
    },
    { timeout: 8000 },
  )
}

function addNew() {
  if (!auth.isLoggedIn) {
    ui.openLogin('welcome', '/hesap/adresler')
    return
  }
  addresses.editing = null
  ui.openModal('addressForm')
}
</script>

<template>
  <MoleculesModal v-model:open="open" size="md" body-class="p-4">
    <div class="flex items-stretch gap-2 pr-10">
      <label class="relative flex flex-1 items-center rounded-lg border border-line-strong px-3 focus-within:border-ink">
        <span class="absolute -top-2 left-2 bg-white px-1 text-2xs text-ink-muted">Adresinizi girin</span>
        <input
          v-model="query"
          type="text"
          class="h-12 flex-1 bg-transparent text-sm outline-none"
          placeholder="Örneğin: Esentepe Dede Korkut Sk. No:28/1"
          @keydown.enter="applyGuest(query)"
        >
        <button type="button" class="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold" @click="locate">
          <AtomsSpinner v-if="locating" :size="16" />
          <AtomsIcon v-else name="target" :size="18" />
          <span class="hidden sm:inline">Konumumu bul</span>
        </button>
      </label>
      <button
        type="button"
        class="flex w-12 items-center justify-center rounded-lg bg-brand text-white hover:bg-brand-dark"
        aria-label="Adresi onayla"
        @click="applyGuest(query)"
      >
        <AtomsIcon name="arrow-right" :size="22" />
      </button>
    </div>

    <h3 class="mt-5 text-lg font-bold text-ink-strong">Popüler lokasyonlar</h3>
    <div class="mt-3 flex flex-wrap gap-2">
      <AtomsChip v-for="city in popular" :key="city" size="sm" @click="applyGuest(city)">{{ city }}</AtomsChip>
    </div>

    <div class="mt-5 flex items-center justify-between">
      <h3 class="text-base font-semibold text-ink-strong">Kayıtlı Adresler</h3>
      <button type="button" class="flex items-center gap-1 text-sm font-semibold text-brand" @click="addNew">
        <AtomsIcon name="plus" :size="16" /> Yeni adres ekle
      </button>
    </div>
    <ClientOnly>
      <div v-if="!auth.isLoggedIn" class="mt-3 rounded-lg bg-surface-muted p-4 text-sm">
        Kayıtlı adreslerinizi görmek için
        <button type="button" class="font-semibold underline" @click="ui.openLogin('welcome')">giriş yapın</button>.
      </div>
      <div v-else-if="addresses.loading" class="flex justify-center py-6"><AtomsSpinner /></div>
      <p v-else-if="!addresses.list.length" class="mt-3 text-sm text-ink-muted">Henüz kayıtlı adresiniz yok.</p>
      <div v-else class="mt-2 max-h-64 overflow-y-auto">
        <MoleculesAddressItem
          v-for="a in addresses.list"
          :key="a.id"
          :address="a"
          :selected="addresses.selected?.id === a.id"
          @select="choose"
        />
      </div>
    </ClientOnly>
  </MoleculesModal>
</template>
