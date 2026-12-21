<script setup lang="ts">
/** Organism: Giriş modalı — "Hoş geldin!" karşılama → giriş / kayıt / şifre sıfırlama adımları */
const ui = useUiStore()
const auth = useAuthStore()

const open = computed({
  get: () => ui.activeModal === 'login',
  set: (v: boolean) => (v ? ui.openModal('login') : ui.closeModal()),
})

const titles = { welcome: '', login: 'Giriş Yap', register: 'Kayıt Ol', forgot: 'Şifremi Unuttum' }
</script>

<template>
  <MoleculesModal v-model:open="open" :size="ui.loginView === 'register' ? 'md' : 'sm'" body-class="px-6 pb-6 pt-14" @close="ui.loginView = 'welcome'">
    <AtomsIconButton
      v-if="ui.loginView !== 'welcome'"
      icon="arrow-left"
      label="Geri"
      variant="plain"
      class="absolute left-4 top-4"
      @click="ui.loginView = 'welcome'"
    />

    <div v-if="ui.loginView === 'welcome'" class="flex flex-col gap-3">
      <h2 class="text-2xl font-bold text-ink-strong">Hoş geldin!</h2>
      <p class="mb-2 text-sm text-ink">Devam etmek için kayıt ol ya da giriş yap</p>
      <p v-if="auth.backendKind === 'local'" class="rounded-lg bg-surface-muted p-3 text-xs text-ink-muted">
        Demo modu: Firebase yapılandırılmadığı için hesaplar bu tarayıcıda saklanır.
      </p>
      <AtomsDivider label="e-posta ile devam et" spacing="sm" />
      <AtomsButton size="lg" block @click="ui.loginView = 'login'">Giriş Yap</AtomsButton>
      <AtomsButton size="lg" block variant="outline" @click="ui.loginView = 'register'">Kayıt Ol</AtomsButton>
    </div>

    <template v-else>
      <div class="mb-5 flex items-center gap-3">
        <span class="flex h-14 w-16 items-center justify-center rounded-lg bg-brand-100 text-brand"><AtomsIcon name="mail" :size="30" /></span>
      </div>
      <h2 class="mb-4 text-xl font-bold text-ink-strong">{{ titles[ui.loginView] }}</h2>
      <OrganismsLoginForm v-if="ui.loginView === 'login'" @forgot="ui.loginView = 'forgot'" @register="ui.loginView = 'register'" />
      <OrganismsRegisterForm v-else-if="ui.loginView === 'register'" @login="ui.loginView = 'login'" />
      <OrganismsForgotPasswordForm v-else @back="ui.loginView = 'login'" />
    </template>
  </MoleculesModal>
</template>
