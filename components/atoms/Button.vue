<script setup lang="ts">
/** Atom: Buton. `to` verilirse NuxtLink olarak çizilir. */
interface Props {
  variant?: 'primary' | 'outline' | 'ghost' | 'dark' | 'soft' | 'link'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  to?: string
  block?: boolean
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  to: undefined,
  block: false,
  loading: false,
  disabled: false,
})

const variants: Record<NonNullable<Props['variant']>, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark disabled:bg-surface-dim disabled:text-ink-soft',
  outline: 'border border-ink text-ink bg-white hover:bg-surface-muted disabled:border-line disabled:text-ink-soft',
  ghost: 'text-ink hover:bg-surface-muted disabled:text-ink-soft',
  dark: 'bg-ink-strong text-white hover:bg-black disabled:bg-surface-dim',
  soft: 'bg-surface-muted text-ink hover:bg-surface-dim disabled:text-ink-soft',
  link: 'text-ink underline underline-offset-4 hover:text-brand px-0',
}

const sizes: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-8 px-3 text-xs rounded',
  md: 'h-10 px-4 text-sm rounded',
  lg: 'h-12 px-6 text-base rounded',
}

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 font-semibold transition-colors select-none whitespace-nowrap',
  'disabled:cursor-not-allowed',
  variants[props.variant],
  props.variant === 'link' ? 'h-auto' : sizes[props.size],
  props.block ? 'w-full' : '',
])

const isDisabled = computed(() => props.disabled || props.loading)
</script>

<template>
  <NuxtLink v-if="to && !isDisabled" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <button v-else :type="type" :class="classes" :disabled="isDisabled" :aria-busy="loading">
    <span
      v-if="loading"
      class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
    <slot />
  </button>
</template>
