<script setup lang="ts">
import { rules } from '~/utils/validators'

/** Organism: Şifre sıfırlama formu */
const emit = defineEmits<{ back: [] }>()
const { resetPassword, pending, error } = useAuth()
const sent = ref(false)
const { values, errors, touch, validateAll } = useFormValidation(
  { email: '' },
  { email: [rules.required('E-posta adresinizi girin.'), rules.email()] },
)

async function submit() {
  if (!validateAll()) return
  sent.value = await resetPassword(values.email)
}
</script>

<template>
  <div v-if="sent" class="flex flex-col items-center gap-3 py-4 text-center">
    <span class="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success"><AtomsIcon name="mail" :size="30" /></span>
    <h3 class="text-lg font-bold">E-postanı kontrol et</h3>
    <p class="text-sm text-ink">
      <strong>{{ values.email }}</strong> adresine şifre sıfırlama bağlantısı gönderdik. Gelen kutunda göremezsen gereksiz klasörünü kontrol et.
    </p>
    <AtomsButton variant="outline" class="mt-2" @click="emit('back')">Giriş ekranına dön</AtomsButton>
  </div>
  <form v-else class="flex flex-col gap-4" novalidate @submit.prevent="submit">
    <p class="text-sm text-ink-muted">Hesabına kayıtlı e-posta adresini gir, şifreni sıfırlaman için bir bağlantı gönderelim.</p>
    <MoleculesFormField v-model="values.email" label="E-posta" type="email" autocomplete="email" :error="errors.email" required @blur="touch('email')" />
    <p v-if="error" class="rounded-lg bg-brand-50 px-3 py-2 text-sm text-danger" role="alert">{{ error }}</p>
    <AtomsButton type="submit" size="lg" block :loading="pending">Sıfırlama bağlantısı gönder</AtomsButton>
    <button type="button" class="text-sm font-semibold underline underline-offset-4" @click="emit('back')">Giriş ekranına dön</button>
  </form>
</template>
