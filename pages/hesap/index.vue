<script setup lang="ts">
import { rules } from '~/utils/validators'

/** Profilim (CSR, /hesap) — profil bilgileri formu */
useSeoMeta({ title: 'Hesabım', robots: 'noindex' })

const auth = useAuthStore()
const toast = useToast()
const saving = ref(false)
const marketing = ref(false)

const { values, errors, touch, validateAll, reset } = useFormValidation(
  { firstName: '', lastName: '', phone: '', birthDate: '' },
  {
    firstName: [rules.required('Adınızı girin.'), rules.name()],
    lastName: [rules.required('Soyadınızı girin.'), rules.name()],
    phone: [rules.required('Telefon girin.'), rules.phone()],
  },
)

watch(
  () => auth.profile,
  (p) => {
    reset({ firstName: p?.firstName ?? '', lastName: p?.lastName ?? '', phone: p?.phone ?? '', birthDate: p?.birthDate ?? '' })
    marketing.value = p?.marketingConsent ?? false
  },
  { immediate: true },
)

async function save() {
  if (!validateAll()) return
  saving.value = true
  try {
    await auth.updateProfile({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      phone: values.phone.replace(/\s/g, ''),
      birthDate: values.birthDate || undefined,
      marketingConsent: marketing.value,
    })
    toast.success('Bilgileriniz güncellendi.')
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="rounded-lg bg-white p-6 shadow-card">
    <h1 class="text-2xl font-bold text-ink-strong">Hesap bilgilerim</h1>
    <p class="mt-1 text-sm text-ink-muted">Kişisel bilgilerini güncelleyebilirsin.</p>
    <form class="mt-6 grid max-w-2xl gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
      <MoleculesFormField v-model="values.firstName" label="Ad" :error="errors.firstName" required @blur="touch('firstName')" />
      <MoleculesFormField v-model="values.lastName" label="Soyad" :error="errors.lastName" required @blur="touch('lastName')" />
      <div class="flex flex-col gap-1.5">
        <span class="text-xs font-semibold">E-posta</span>
        <AtomsInput :model-value="auth.user?.email ?? ''" disabled />
        <span class="text-xs text-ink-muted">E-posta adresi değiştirilemez.</span>
      </div>
      <MoleculesFormField v-model="values.phone" label="Cep telefonu" type="tel" inputmode="tel" :error="errors.phone" required @blur="touch('phone')" />
      <MoleculesFormField v-model="values.birthDate" label="Doğum tarihi" type="date" />
      <div class="sm:col-span-2">
        <AtomsCheckbox v-model="marketing" label="Kampanya ve fırsatlardan e-posta ile haberdar olmak istiyorum." />
      </div>
      <div class="sm:col-span-2">
        <AtomsButton type="submit" size="lg" :loading="saving">Kaydet</AtomsButton>
      </div>
    </form>
    <div class="mt-8 rounded-lg bg-surface-muted p-4 text-xs text-ink-muted">
      Veri kaynağı: <strong>{{ auth.backendKind === 'firebase' ? 'Firebase (Auth + Firestore)' : 'Demo modu (tarayıcı)' }}</strong>
    </div>
  </section>
</template>
