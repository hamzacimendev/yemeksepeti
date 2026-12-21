<script setup lang="ts">
/** Atom: Çok satırlı metin alanı (ürün notu, kuryeye not, yorum) */
interface Props {
  placeholder?: string
  rows?: number
  maxlength?: number
  invalid?: boolean
  id?: string
}

withDefaults(defineProps<Props>(), { placeholder: '', rows: 3, maxlength: 300, invalid: false, id: undefined })
const model = defineModel<string>({ default: '' })
</script>

<template>
  <textarea
    :id="id"
    v-model="model"
    :rows="rows"
    :maxlength="maxlength"
    :placeholder="placeholder"
    :aria-invalid="invalid"
    class="w-full resize-none rounded-lg border bg-white px-4 py-3 text-sm outline-none transition placeholder:text-ink-soft focus:border-ink"
    :class="invalid ? 'border-danger' : 'border-line-strong'"
  />
</template>
