<script setup lang="ts">
import { rules } from '~/utils/validators'

/** İletişim (SSG) — iletişim bilgileri ve doğrulamalı iletişim formu (gönderim simüle edilir) */
definePageMeta({ layout: 'static' })
useSeoMeta({
  title: 'İletişim',
  description: 'Yemeksepeti Klon ile iletişime geçin: soru, öneri ve iş birliği talepleri.',
  ogTitle: 'İletişim — Yemeksepeti Klon',
  ogDescription: 'Bize ulaşın.',
})

const toast = useToast()
const topic = ref('siparis')
const sending = ref(false)
const { values, errors, touch, validateAll, reset } = useFormValidation(
  { name: '', email: '', message: '' },
  {
    name: [rules.required('Adınızı girin.')],
    email: [rules.required('E-posta adresinizi girin.'), rules.email()],
    message: [rules.required('Mesajınızı yazın.'), rules.minLength(20, 'Mesajınız en az 20 karakter olmalıdır.'), rules.maxLength(1000)],
  },
)

async function submit() {
  if (!validateAll()) return
  sending.value = true
  await new Promise((r) => setTimeout(r, 600))
  sending.value = false
  reset()
  toast.success('Mesajınız alındı. En kısa sürede dönüş yapacağız.')
}
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-ink-strong">İletişim</h1>
    <div class="mt-6 grid gap-4 sm:grid-cols-3">
      <div class="rounded-lg bg-surface-muted p-4"><AtomsIcon name="mail" class="text-brand" /><p class="mt-2 font-semibold">E-posta</p><p class="text-xs">destek@ys-klon.example</p></div>
      <div class="rounded-lg bg-surface-muted p-4"><AtomsIcon name="phone" class="text-brand" /><p class="mt-2 font-semibold">Çağrı merkezi</p><p class="text-xs">0850 000 00 00 (örnek)</p></div>
      <div class="rounded-lg bg-surface-muted p-4"><AtomsIcon name="pin" class="text-brand" /><p class="mt-2 font-semibold">Adres</p><p class="text-xs">Örnek Mah. Ders Sk. No:1, İstanbul</p></div>
    </div>
    <h2 class="mt-10 text-xl font-bold text-ink-strong">Bize yazın</h2>
    <form class="mt-4 flex flex-col gap-4 text-left" novalidate @submit.prevent="submit">
      <div class="flex flex-col gap-1.5">
        <label for="topic" class="text-xs font-semibold">Konu</label>
        <AtomsSelect
          id="topic"
          v-model="topic"
          :options="[
            { label: 'Siparişimle ilgili', value: 'siparis' },
            { label: 'Ödeme ve iade', value: 'odeme' },
            { label: 'Restoran / iş ortaklığı', value: 'is-ortakligi' },
            { label: 'Öneri ve şikâyet', value: 'oneri' },
          ]"
        />
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <MoleculesFormField v-model="values.name" label="Ad Soyad" :error="errors.name" required @blur="touch('name')" />
        <MoleculesFormField v-model="values.email" label="E-posta" type="email" :error="errors.email" required @blur="touch('email')" />
      </div>
      <div class="flex flex-col gap-1.5">
        <label for="msg" class="text-xs font-semibold">Mesajınız <span class="text-brand">*</span></label>
        <AtomsTextarea id="msg" v-model="values.message" :rows="5" :maxlength="1000" :invalid="Boolean(errors.message)" @blur="touch('message')" />
        <p v-if="errors.message" class="text-xs text-danger">{{ errors.message }}</p>
      </div>
      <AtomsButton type="submit" size="lg" class="w-fit" :loading="sending">Gönder</AtomsButton>
    </form>
  </div>
</template>
