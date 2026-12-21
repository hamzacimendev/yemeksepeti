<script setup lang="ts">
import type { Address } from '~/types'

/** Adreslerim (CSR) — listele, ekle, düzenle, sil, varsayılan yap */
useSeoMeta({ title: 'Adreslerim', robots: 'noindex' })

const addresses = useAddressStore()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()

onMounted(() => {
  if (auth.user) void addresses.load(auth.user.uid, true)
})

function add() {
  addresses.editing = null
  ui.openModal('addressForm')
}
function edit(a: Address) {
  addresses.editing = a
  ui.openModal('addressForm')
}
async function remove(a: Address) {
  const ok = await ui.confirm({ title: 'Adres silinsin mi?', message: `"${a.title}" adresi kalıcı olarak silinecek.`, confirmText: 'Sil', danger: true })
  if (!ok) return
  try {
    await addresses.remove(a.id)
    toast.success('Adres silindi.')
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Adres silinemedi.')
  }
}
async function makeDefault(a: Address) {
  const { id: _id, createdAt: _c, ...input } = a
  await addresses.update(a.id, { ...input, isDefault: true })
  toast.success(`${a.title} varsayılan adres yapıldı.`)
}
</script>

<template>
  <section class="rounded-lg bg-white p-6 shadow-card">
    <div class="flex items-center justify-between gap-3">
      <h1 class="text-2xl font-bold text-ink-strong">Adreslerim</h1>
      <AtomsButton @click="add"><AtomsIcon name="plus" :size="18" /> Yeni adres ekle</AtomsButton>
    </div>
    <div v-if="addresses.loading" class="mt-6 grid gap-3"><AtomsSkeleton v-for="n in 2" :key="n" height="72px" rounded="lg" /></div>
    <MoleculesEmptyState v-else-if="!addresses.list.length" title="Kayıtlı adresin yok" description="Siparişlerini hızlıca verebilmek için adres ekle." icon="pin" action-text="Adres ekle" @action="add" />
    <ul v-else class="mt-6 divide-y divide-line">
      <li v-for="a in addresses.list" :key="a.id" class="py-1">
        <MoleculesAddressItem :address="a" editable @edit="edit" @remove="remove" @select="addresses.select(a.id)" />
        <button v-if="!a.isDefault" type="button" class="ml-11 text-xs font-semibold text-brand" @click="makeDefault(a)">Varsayılan yap</button>
      </li>
    </ul>
  </section>
</template>
