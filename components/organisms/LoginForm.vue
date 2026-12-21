<script setup lang="ts">
import { rules } from '~/utils/validators'

/** Organism: Giriş formu (giriş sayfası ve giriş modalı ortak kullanır) */
const props = withDefaults(defineProps<{ redirect?: string | null }>(), { redirect: null })
const emit = defineEmits<{ forgot: []; register: [] }>()

const { login, pending, error } = useAuth()
const { values, errors, touch, validateAll } = useFormValidation(
  { email: '', password: '' },
  { email: [rules.required('E-posta adresinizi girin.'), rules.email()], password: [rules.required('Şifrenizi girin.')] },
)

async function submit() {
  if (!validateAll()) return
  await login(values.email, values.password, props.redirect)
}
</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="submit">
    <MoleculesFormField
      v-model="values.email"
      label="E-posta"
      type="email"
      autocomplete="email"
      inputmode="email"
      placeholder="ornek@eposta.com"
      :error="errors.email"
      required
      @blur="touch('email')"
    />
    <MoleculesFormField
      v-model="values.password"
      label="Şifre"
      type="password"
      autocomplete="current-password"
      placeholder="Şifreniz"
      :error="errors.password"
      required
      @blur="touch('password')"
    />
    <button type="button" class="-mt-1 w-fit text-sm font-semibold text-ink underline underline-offset-4 hover:text-brand" @click="emit('forgot')">
      Şifremi unuttum
    </button>
    <p v-if="error" class="rounded-lg bg-brand-50 px-3 py-2 text-sm text-danger" role="alert">{{ error }}</p>
    <AtomsButton type="submit" size="lg" block :loading="pending">Giriş Yap</AtomsButton>
    <p class="text-center text-sm text-ink">
      Hesabın yok mu?
      <button type="button" class="font-semibold underline underline-offset-4 hover:text-brand" @click="emit('register')">Kayıt Ol</button>
    </p>
  </form>
</template>
