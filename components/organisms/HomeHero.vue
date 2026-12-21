<script setup lang="ts">
/**
 * Organism: Ana sayfa üst bannerı.
 * Misafir: "İlk siparişinizde ücretsiz teslimat için kaydolun · Üye ol"
 * Giriş yapmış: "Merhaba {ad}! İndirimini katla, siparişini ver!" + kupon kartları
 */
const auth = useAuthStore()
const ui = useUiStore()
const coupons = [
  { amount: 125, min: 275 },
  { amount: 200, min: 500 },
  { amount: 250, min: 650 },
]
</script>

<template>
  <ClientOnly>
    <section v-if="auth.isLoggedIn" class="overflow-hidden rounded-lg bg-brand-light">
      <div class="flex flex-col gap-4 p-5 md:flex-row md:items-center md:p-6">
        <div class="flex items-center gap-4">
          <span class="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-3xl text-white" aria-hidden="true">🎉</span>
          <div>
            <p class="text-2xl font-bold text-brand">Merhaba {{ auth.firstName }}!</p>
            <p class="text-lg font-semibold text-brand">İndirimini katla, siparişini ver!</p>
          </div>
        </div>
        <div class="scrollbar-none flex gap-3 overflow-x-auto md:ml-auto">
          <div
            v-for="c in coupons"
            :key="c.amount"
            class="flex w-[104px] shrink-0 flex-col items-center rounded-lg px-2 py-3 text-center text-white"
            :class="c.amount === 250 ? 'bg-success' : 'bg-brand-dark'"
          >
            <span class="text-xl font-bold leading-6">{{ c.amount }} TL</span>
            <span class="text-sm font-semibold">indirim</span>
            <span class="mt-1 text-2xs opacity-90">min. sepet {{ c.min }} TL</span>
          </div>
        </div>
      </div>
    </section>
    <section v-else class="relative flex overflow-hidden rounded-lg bg-brand-light">
      <div class="relative z-10 flex flex-1 flex-col justify-center gap-4 p-6 md:p-8">
        <h1 class="max-w-md text-2xl font-normal leading-tight text-ink-strong md:text-[32px] md:leading-10">
          İlk siparişinizde ücretsiz teslimat için kaydolun
        </h1>
        <AtomsButton class="w-fit" @click="ui.openLogin('register')">Üye ol</AtomsButton>
      </div>
      <div class="relative hidden w-[46%] items-center justify-center bg-brand-300 sm:flex" style="clip-path: polygon(6% 0, 100% 0, 100% 100%, 6% 100%, 0 90%, 4% 80%, 0 70%, 4% 60%, 0 50%, 4% 40%, 0 30%, 4% 20%, 0 10%)">
        <div class="flex h-32 w-32 rotate-[-8deg] items-center justify-center rounded-2xl bg-white/70 shadow-card">
          <span class="flex h-20 w-16 items-center justify-center rounded-lg bg-brand text-white"><AtomsIcon name="percent" :size="40" :stroke-width="2.4" /></span>
        </div>
      </div>
    </section>
    <template #fallback>
      <div class="ys-skeleton h-[168px] w-full rounded-lg" />
    </template>
  </ClientOnly>
</template>
