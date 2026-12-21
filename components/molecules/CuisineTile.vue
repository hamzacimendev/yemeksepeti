<script setup lang="ts">
/** Molecule: Mutfak / kategori kutucuğu — görsel + pembe başlık (Mutfaklar şeridi, arama hızlı linkleri) */
interface Props {
  label: string
  image: string
  to: string
  active?: boolean
  variant?: 'brand' | 'plain'
}

withDefaults(defineProps<Props>(), { active: false, variant: 'brand' })
</script>

<template>
  <NuxtLink :to="to" class="group flex w-[84px] shrink-0 flex-col items-center gap-2 text-center md:w-[96px]">
    <span
      class="block h-[72px] w-[72px] overflow-hidden rounded-lg border-2 transition md:h-[80px] md:w-[80px]"
      :class="active ? 'border-brand' : 'border-transparent group-hover:border-line-strong'"
    >
      <AtomsImage :src="image" :alt="label" class="h-full w-full" rounded="lg" />
    </span>
    <span class="line-clamp-2 text-xs font-semibold" :class="variant === 'brand' ? 'text-brand' : 'text-ink'">{{ label }}</span>
  </NuxtLink>
</template>
