<script setup lang="ts">
/** Molecule: Restoran kartı iskeleti (yükleme durumu) */
</script>

<template>
  <div aria-hidden="true">
    <div class="ys-skeleton w-full rounded-lg" style="aspect-ratio: 16 / 9" />
    <div class="mt-3 flex justify-between gap-3">
      <AtomsSkeleton width="55%" height="18px" />
      <AtomsSkeleton width="18%" height="14px" />
    </div>
    <AtomsSkeleton class="mt-2" width="85%" height="12px" />
    <AtomsSkeleton class="mt-2" width="40%" height="12px" />
  </div>
</template>
