<script setup lang="ts">
/**
 * Atom: SVG ikon. Tüm ikonlar 24x24 çizgi ikonlardır (stroke = currentColor).
 * Başka bileşene bağımlı değildir.
 */
import { iconPaths, type IconName } from '~/utils/icons'

interface Props {
  name: IconName
  size?: number | string
  strokeWidth?: number
  filled?: boolean
}

const props = withDefaults(defineProps<Props>(), { size: 20, strokeWidth: 1.8, filled: false })

const svg = computed(() => iconPaths[props.name])
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    :fill="filled ? 'currentColor' : 'none'"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="shrink-0"
    v-html="svg"
  />
</template>
