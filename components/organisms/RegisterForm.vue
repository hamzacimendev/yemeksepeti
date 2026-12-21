<script setup lang="ts">
import { rules } from '~/utils/validators'

/** Organism: Kayıt formu — ad, soyad, e-posta, telefon, şifre, şifre tekrar, sözleşme onayı */
const props = withDefaults(defineProps<{ redirect?: string | null }>(), { redirect: null })
const emit = defineEmits<{ login: [] }>()

const { register, pending, error } = useAuth()
const acceptTerms = ref(false)
const marketing = ref(false)
const termsError = ref<string | null>(null)
// sameAs kuralı şifre alanını okuyabilsin diye (döngüsel tip çıkarımını önler)
let currentPassword = (): string => ''

const { values, errors, touch, validateAll } = useFormValidation(
  { firstName: '', lastName: '', email: '', phone: '', password: '', passwordConfirm: '' },
  {
    firstName: [rules.required('Adınızı girin.'), rules.name()],
    lastName: [rules.required('Soyadınızı girin.'), rules.name()],
    email: [rules.required('E-posta adresinizi girin.'), rules.email()],
    phone: [rules.required('Telefon numaranızı girin.'), rules.phone()],
    password: [rules.required('Şifre belirleyin.'), rules.password()],
    passwordConfirm: [rules.required('Şifrenizi tekrar girin.'), rules.sameAs(() => currentPassword(), 'Şifreler eşleşmiyor.')],
  },
)

currentPassword = () => values.password

async function submit() {
  termsError.value = acceptTerms.value ? null : 'Devam etmek için kullanım koşullarını kabul etmelisiniz.'
  const valid = validateAll()
  if (!valid || termsError.value) return
  await register(
    {
      email: values.email,
      password: values.password,
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      phone: values.phone.replace(/\s/g, ''),
      marketingConsent: marketing.value,
    },
    props.redirect,
  )
}
</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <MoleculesFormField v-model="values.firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" required @blur="touch('firstName')" />
      <MoleculesFormField v-model="values.lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" required @blur="touch('lastName')" />
    </div>
    <MoleculesFormField v-model="values.email" label="E-posta" type="email" autocomplete="email" inputmode="email" :error="errors.email" required @blur="touch('email')" />
    <MoleculesFormField
      v-model="values.phone"
      label="Cep telefonu"
      type="tel"
      autocomplete="tel"
      inputmode="tel"
      placeholder="05xx xxx xx xx"
      :maxlength="14"
      :error="errors.phone"
      required
      @blur="touch('phone')"
    />
    <MoleculesFormField
      v-model="values.password"
      label="Şifre"
      type="password"
      autocomplete="new-password"
      hint="En az 6 karakter; harf ve rakam içermeli."
      :error="errors.password"
      required
      @blur="touch('password')"
    />
    <MoleculesFormField
      v-model="values.passwordConfirm"
      label="Şifre (tekrar)"
      type="password"
      autocomplete="new-password"
      :error="errors.passwordConfirm"
      required
      @blur="touch('passwordConfirm')"
    />
    <div class="flex flex-col gap-3">
      <AtomsCheckbox v-model="acceptTerms">
        <NuxtLink to="/kullanim-kosullari" target="_blank" class="underline">Kullanım Koşulları</NuxtLink>'nı ve
        <NuxtLink to="/gizlilik-politikasi" target="_blank" class="underline">Aydınlatma Metni</NuxtLink>'ni okudum, kabul ediyorum.
      </AtomsCheckbox>
      <p v-if="termsError" class="-mt-1 text-xs text-danger" role="alert">{{ termsError }}</p>
      <AtomsCheckbox v-model="marketing" label="Kampanya ve fırsatlardan e-posta ile haberdar olmak istiyorum." />
    </div>
    <p v-if="error" class="rounded-lg bg-brand-50 px-3 py-2 text-sm text-danger" role="alert">{{ error }}</p>
    <AtomsButton type="submit" size="lg" block :loading="pending">Kayıt Ol</AtomsButton>
    <p class="text-center text-sm text-ink">
      Zaten hesabın var mı?
      <button type="button" class="font-semibold underline underline-offset-4 hover:text-brand" @click="emit('login')">Giriş Yap</button>
    </p>
  </form>
</template>
