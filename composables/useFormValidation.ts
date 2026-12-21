import type { ValidationRule } from '~/types'
import { validateValue } from '~/utils/validators'

/**
 * Form doğrulama composable'ı.
 * - Alanlar "dokunulduktan" (blur) sonra hata gösterir
 * - validateAll() gönderimde tüm alanları doğrular
 *
 * const { values, errors, touch, validateAll } = useFormValidation({ email: '' }, { email: [rules.required(), rules.email()] })
 */
export function useFormValidation<K extends string>(initial: Record<K, string>, schema: Partial<Record<K, ValidationRule[]>>) {
  const values = reactive({ ...initial }) as Record<K, string>
  const touched = reactive({}) as Partial<Record<K, boolean>>
  const submitted = ref(false)

  const allErrors = computed(() => {
    const out = {} as Record<K, string | null>
    for (const key of Object.keys(initial) as K[]) {
      out[key] = validateValue(values[key], schema[key] ?? [])
    }
    return out
  })

  /** Yalnızca dokunulmuş alanların (veya gönderimden sonra tüm alanların) hataları */
  const errors = computed(() => {
    const out = {} as Record<K, string | null>
    for (const key of Object.keys(initial) as K[]) {
      out[key] = submitted.value || touched[key] ? allErrors.value[key] : null
    }
    return out
  })

  const isValid = computed(() => Object.values(allErrors.value).every((e) => e === null))

  function touch(key: K) {
    touched[key] = true
  }

  function validateAll(): boolean {
    submitted.value = true
    return isValid.value
  }

  function reset(next?: Partial<Record<K, string>>) {
    Object.assign(values, { ...initial, ...next })
    submitted.value = false
    for (const key of Object.keys(touched) as K[]) touched[key] = false
  }

  return { values, errors, isValid, touch, validateAll, reset }
}
