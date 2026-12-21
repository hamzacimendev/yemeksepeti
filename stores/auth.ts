import { defineStore } from 'pinia'
import type { RegisterInput } from '~/services/backend'
import type { AuthUser, UserProfile } from '~/types'

/** Kimlik doğrulama durumu (Firebase Authentication veya demo modu) */
export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const profile = ref<UserProfile | null>(null)
  /** İlk oturum kontrolü tamamlandı mı? (middleware bunu bekler) */
  const ready = ref(false)
  const backendKind = ref<'firebase' | 'local' | null>(null)

  const isLoggedIn = computed(() => user.value !== null)
  const firstName = computed(() => profile.value?.firstName || user.value?.displayName.split(' ')[0] || user.value?.email.split('@')[0] || '')
  const fullName = computed(() =>
    profile.value ? `${profile.value.firstName} ${profile.value.lastName}` : user.value?.displayName ?? '',
  )

  let readyResolvers: Array<() => void> = []

  /** firebase.client eklentisinden sonra bir kez çağrılır */
  function init() {
    if (import.meta.server || backendKind.value) return
    const backend = useBackend()
    backendKind.value = backend.kind
    backend.onAuthChange(async (u) => {
      user.value = u
      profile.value = u ? await backend.getProfile(u.uid).catch(() => null) : null
      if (!ready.value) {
        ready.value = true
        readyResolvers.forEach((resolve) => resolve())
        readyResolvers = []
      }
    })
  }

  function waitUntilReady(): Promise<void> {
    if (ready.value || import.meta.server) return Promise.resolve()
    return new Promise((resolve) => readyResolvers.push(resolve))
  }

  async function login(email: string, password: string) {
    user.value = await useBackend().login(email.trim(), password)
    profile.value = await useBackend().getProfile(user.value.uid)
  }

  async function register(input: RegisterInput) {
    user.value = await useBackend().register({ ...input, email: input.email.trim() })
    profile.value = await useBackend().getProfile(user.value.uid)
  }

  async function logout() {
    await useBackend().logout()
    user.value = null
    profile.value = null
  }

  function resetPassword(email: string) {
    return useBackend().resetPassword(email.trim())
  }

  async function updateProfile(patch: Partial<Omit<UserProfile, 'uid' | 'email' | 'createdAt'>>) {
    if (!user.value) throw new Error('Oturum açılmamış.')
    const next: UserProfile = {
      uid: user.value.uid,
      email: user.value.email,
      firstName: '',
      lastName: '',
      phone: '',
      marketingConsent: false,
      createdAt: new Date().toISOString(),
      ...profile.value,
      ...patch,
    }
    await useBackend().saveProfile(next)
    profile.value = next
    user.value = { ...user.value, displayName: `${next.firstName} ${next.lastName}` }
  }

  return {
    user,
    profile,
    ready,
    backendKind,
    isLoggedIn,
    firstName,
    fullName,
    init,
    waitUntilReady,
    login,
    register,
    logout,
    resetPassword,
    updateProfile,
  }
})
