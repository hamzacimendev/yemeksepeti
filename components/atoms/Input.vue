<script setup lang="ts">
/** Atom: Metin girişi. v-model destekler, hata durumunda kırmızı çerçeve. */
interface Props {
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'search' | 'date'
  placeholder?: string
  invalid?: boolean
  disabled?: boolean
  autocomplete?: string
  inputmode?: 'text' | 'email' | 'tel' | 'numeric' | 'search'
  maxlength?: number
  id?: string
  size?: 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  invalid: false,
  disabled: false,
  autocomplete: 'off',
  inputmode: undefined,
  maxlength: undefined,
  id: undefined,
  size: 'lg',
})

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ blur: [FocusEvent]; focus: [FocusEvent]; enter: [] }>()
</script>

<template>
  <input
    :id="id"
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    :inputmode="inputmode"
    :maxlength="maxlength"
    :aria-invalid="invalid"
    class="w-full rounded-lg border bg-white px-4 text-sm text-ink outline-none transition placeholder:text-ink-soft focus:border-ink disabled:bg-surface-muted"
    :class="[invalid ? 'border-danger focus:border-danger' : 'border-line-strong', size === 'lg' ? 'h-12' : 'h-10']"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
    @keydown.enter="emit('enter')"
  >
</template>
