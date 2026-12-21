<script setup lang="ts">
import type { AddressInput, AddressLabel } from '~/types'
import { rules } from '~/utils/validators'

/** Organism: Adres ekle / düzenle penceresi (doğrulamalı form) */
const ui = useUiStore()
const addresses = useAddressStore()
const toast = useToast()

const open = computed({
  get: () => ui.activeModal === 'addressForm',
  set: (v: boolean) => (v ? ui.openModal('addressForm') : ui.closeModal()),
})
const isEdit = computed(() => addresses.editing !== null)

const label = ref<AddressLabel>('Ev')
const isDefault = ref(false)
const saving = ref(false)

const cityOptions = ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa', 'Yalova', 'Kocaeli', 'Mersin'].map((c) => ({ label: c, value: c }))

const { values, errors, touch, validateAll, reset } = useFormValidation(
  { title: '', city: '', district: '', neighborhood: '', street: '', buildingNo: '', floor: '', apartmentNo: '', directions: '', phone: '' },
  {
    title: [rules.required('Adres başlığı girin.'), rules.maxLength(30)],
    city: [rules.required('İl seçin.')],
    district: [rules.required('İlçe girin.')],
    neighborhood: [rules.required('Mahalle girin.')],
    street: [rules.required('Cadde / sokak girin.')],
    buildingNo: [rules.required('Bina no girin.'), rules.maxLength(10)],
    directions: [rules.maxLength(200)],
    phone: [rules.required('Telefon girin.'), rules.phone()],
  },
)

watch(open, (v) => {
  if (!v) return
  const a = addresses.editing
  if (a) {
    reset({
      title: a.title,
      city: a.city,
      district: a.district,
      neighborhood: a.neighborhood,
      street: a.street,
      buildingNo: a.buildingNo,
      floor: a.floor ?? '',
      apartmentNo: a.apartmentNo ?? '',
      directions: a.directions ?? '',
      phone: a.phone,
    })
    label.value = a.label
    isDefault.value = a.isDefault
  } else {
    const auth = useAuthStore()
    reset({ phone: auth.profile?.phone ?? '' })
    label.value = 'Ev'
    isDefault.value = addresses.list.length === 0
  }
})

async function save() {
  if (!validateAll()) return
  const input: AddressInput = {
    label: label.value,
    title: values.title.trim(),
    city: values.city,
    district: values.district.trim(),
    neighborhood: values.neighborhood.trim(),
    street: values.street.trim(),
    buildingNo: values.buildingNo.trim(),
    floor: values.floor.trim() || undefined,
    apartmentNo: values.apartmentNo.trim() || undefined,
    directions: values.directions.trim() || undefined,
    phone: values.phone.replace(/\s/g, ''),
    isDefault: isDefault.value,
  }
  saving.value = true
  try {
    if (addresses.editing) await addresses.update(addresses.editing.id, input)
    else await addresses.add(input)
    toast.success(isEdit.value ? 'Adres güncellendi.' : 'Adres eklendi.')
    addresses.editing = null
    ui.closeModal()
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Adres kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <MoleculesModal v-model:open="open" :title="isEdit ? 'Adresi düzenle' : 'Yeni adres ekle'" size="md">
    <form id="address-form" class="flex flex-col gap-4" novalidate @submit.prevent="save">
      <div class="flex gap-2" role="radiogroup" aria-label="Adres tipi">
        <AtomsChip v-for="l in (['Ev', 'İş', 'Diğer'] as const)" :key="l" :active="label === l" size="sm" @click="label = l">
          <AtomsIcon :name="l === 'Ev' ? 'home' : l === 'İş' ? 'store' : 'pin'" :size="16" /> {{ l }}
        </AtomsChip>
      </div>
      <MoleculesFormField v-model="values.title" label="Adres başlığı" placeholder="Örn. Ev, Yurt, Ofis" :error="errors.title" required @blur="touch('title')" />
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="flex flex-col gap-1.5">
          <label class="text-xs font-semibold text-ink" for="addr-city">İl <span class="text-brand">*</span></label>
          <AtomsSelect id="addr-city" v-model="values.city" :options="cityOptions" placeholder="İl seçin" :invalid="Boolean(errors.city)" @change="touch('city')" />
          <p v-if="errors.city" class="text-xs text-danger">{{ errors.city }}</p>
        </div>
        <MoleculesFormField v-model="values.district" label="İlçe" :error="errors.district" required @blur="touch('district')" />
      </div>
      <MoleculesFormField v-model="values.neighborhood" label="Mahalle" :error="errors.neighborhood" required @blur="touch('neighborhood')" />
      <MoleculesFormField v-model="values.street" label="Cadde / Sokak" :error="errors.street" required @blur="touch('street')" />
      <div class="grid grid-cols-3 gap-3">
        <MoleculesFormField v-model="values.buildingNo" label="Bina No" :error="errors.buildingNo" required @blur="touch('buildingNo')" />
        <MoleculesFormField v-model="values.floor" label="Kat" />
        <MoleculesFormField v-model="values.apartmentNo" label="Daire No" />
      </div>
      <MoleculesFormField v-model="values.directions" label="Adres tarifi" placeholder="Örn. Eczanenin yanı" :error="errors.directions" @blur="touch('directions')" />
      <MoleculesFormField v-model="values.phone" label="Telefon" type="tel" inputmode="tel" placeholder="05xx xxx xx xx" :error="errors.phone" required @blur="touch('phone')" />
      <AtomsCheckbox v-model="isDefault" label="Varsayılan adresim olarak kaydet" />
    </form>
    <template #footer>
      <AtomsButton type="submit" form="address-form" block size="lg" :loading="saving">{{ isEdit ? 'Güncelle' : 'Adresi kaydet' }}</AtomsButton>
    </template>
  </MoleculesModal>
</template>
