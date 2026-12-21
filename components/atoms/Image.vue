<script setup lang="ts">
/** Atom: Görsel — tembel yükleme, yüklenemezse gri yer tutucu */
interface Props {
  src?: string
  alt: string
  aspect?: string
  rounded?: 'none' | 'md' | 'lg' | 'full'
  fit?: 'cover' | 'contain'
  eager?: boolean
}

const props = withDefaults(defineProps<Props>(), { src: undefined, aspect: undefined, rounded: 'md', fit: 'cover', eager: false })
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>

<template>
  <span
    class="relative block overflow-hidden bg-surface-muted"
    :class="{ 'rounded-md': rounded === 'md', 'rounded-lg': rounded === 'lg', 'rounded-full': rounded === 'full' }"
    :style="aspect ? { aspectRatio: aspect } : undefined"
  >
    <img
      v-if="src && !failed"
      :src="src"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="h-full w-full"
      :class="fit === 'cover' ? 'object-cover' : 'object-contain'"
      @error="failed = true"
    >
    <span v-else class="absolute inset-0 flex items-center justify-center text-ink-soft">
      <AtomsIcon name="bag" :size="28" />
    </span>
  </span>
</template>
