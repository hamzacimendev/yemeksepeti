<script setup lang="ts">
/** Molecule: Etiket + giriş alanı + hata mesajı */
interface Props {
  label: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'date'
  placeholder?: string
  error?: string | null
  hint?: string
  autocomplete?: string
  inputmode?: 'text' | 'email' | 'tel' | 'numeric'
  maxlength?: number
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  error: null,
  hint: undefined,
  autocomplete: 'off',
  inputmode: undefined,
  maxlength: undefined,
  required: false,
})
const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ blur: [] }>()

const id = useId()
const reveal = ref(false)
const inputType = computed(() => (props.type === 'password' && reveal.value ? 'text' : props.type))
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="text-xs font-semibold text-ink">
      {{ label }}<span v-if="required" class="text-brand"> *</span>
    </label>
    <div class="relative">
      <AtomsInput
        :id="id"
        v-model="model"
        :type="inputType"
        :placeholder="placeholder"
        :invalid="Boolean(error)"
        :autocomplete="autocomplete"
        :inputmode="inputmode"
        :maxlength="maxlength"
        :aria-describedby="error ? `${id}-err` : undefined"
        @blur="emit('blur')"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
        :aria-label="reveal ? 'Şifreyi gizle' : 'Şifreyi göster'"
        @click="reveal = !reveal"
      >
        <AtomsIcon :name="reveal ? 'eye-off' : 'eye'" :size="18" />
      </button>
    </div>
    <p v-if="error" :id="`${id}-err`" class="text-xs text-danger" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-ink-muted">{{ hint }}</p>
  </div>
</template>
