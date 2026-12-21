import { defineStore } from 'pinia'
import type { Address, AddressInput } from '~/types'

/** Kayıtlı adresler ve seçili teslimat adresi — Firestore users/{uid}/addresses */
export const useAddressStore = defineStore('address', () => {
  const list = ref<Address[]>([])
  const selectedId = ref<string | null>(null)
  const loading = ref(false)
  const loadedFor = ref<string | null>(null)
  /** Düzenleme için açılan adres (adres formu modalı) */
  const editing = ref<Address | null>(null)

  const selected = computed(() => list.value.find((a) => a.id === selectedId.value) ?? list.value.find((a) => a.isDefault) ?? list.value[0] ?? null)

  function uid() {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Adres işlemleri için giriş yapmalısınız.')
    return auth.user.uid
  }

  async function load(userId: string | null, force = false) {
    if (!userId) {
      list.value = []
      loadedFor.value = null
      return
    }
    if (loadedFor.value === userId && !force) return
    loading.value = true
    try {
      list.value = await useBackend().listAddresses(userId)
      loadedFor.value = userId
    } finally {
      loading.value = false
    }
  }

  /** Varsayılan yapılan adres dışındakilerin isDefault bayrağı kaldırılır */
  async function clearOtherDefaults(keepId: string) {
    const others = list.value.filter((a) => a.isDefault && a.id !== keepId)
    for (const a of others) {
      const { id: _id, createdAt: _c, ...rest } = a
      await useBackend().updateAddress(uid(), a.id, { ...rest, isDefault: false })
      a.isDefault = false
    }
  }

  async function add(input: AddressInput) {
    const isFirst = list.value.length === 0
    const created = await useBackend().addAddress(uid(), { ...input, isDefault: input.isDefault || isFirst })
    list.value = [created, ...list.value]
    if (created.isDefault) await clearOtherDefaults(created.id)
    selectedId.value = created.id
    return created
  }

  async function update(id: string, input: AddressInput) {
    const updated = await useBackend().updateAddress(uid(), id, input)
    list.value = list.value.map((a) => (a.id === id ? updated : a))
    if (updated.isDefault) await clearOtherDefaults(id)
    return updated
  }

  async function remove(id: string) {
    await useBackend().removeAddress(uid(), id)
    list.value = list.value.filter((a) => a.id !== id)
    if (selectedId.value === id) selectedId.value = null
  }

  function select(id: string) {
    selectedId.value = id
  }

  return { list, selectedId, selected, loading, editing, load, add, update, remove, select }
})
