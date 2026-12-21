import type { RegisterInput } from '~/services/backend'
import { authErrorMessage } from '~/services/backend'

/** Kimlik doğrulama akışları: hata mesajları, yükleme durumu, yönlendirme ve toast */
export function useAuth() {
  const store = useAuthStore()
  const ui = useUiStore()
  const toast = useToast()
  const pending = ref(false)
  const error = ref<string | null>(null)

  async function run(fn: () => Promise<void>, successMessage?: string): Promise<boolean> {
    pending.value = true
    error.value = null
    try {
      await fn()
      if (successMessage) toast.success(successMessage)
      return true
    } catch (e) {
      error.value = authErrorMessage(e)
      return false
    } finally {
      pending.value = false
    }
  }

  async function afterAuth(redirect?: string | null) {
    const target = redirect ?? ui.loginRedirect
    ui.loginRedirect = null
    if (ui.activeModal === 'login') ui.closeModal()
    if (target) await navigateTo(target)
  }

  const login = async (email: string, password: string, redirect?: string | null) => {
    const ok = await run(() => store.login(email, password))
    if (ok) {
      toast.success(`Hoş geldin${store.firstName ? `, ${store.firstName}` : ''}!`)
      await afterAuth(redirect)
    }
    return ok
  }

  const register = async (input: RegisterInput, redirect?: string | null) => {
    const ok = await run(() => store.register(input), 'Hesabınız oluşturuldu.')
    if (ok) await afterAuth(redirect)
    return ok
  }

  const resetPassword = (email: string) =>
    run(() => store.resetPassword(email), 'Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.')

  const logout = async () => {
    await store.logout()
    toast.info('Çıkış yapıldı.')
    await navigateTo('/')
  }

  /** Giriş gerektiren bir işlemden önce: giriş yoksa modalı açar ve false döner */
  function requireLogin(redirect: string | null = null): boolean {
    if (store.isLoggedIn) return true
    ui.openLogin('welcome', redirect)
    return false
  }

  return { pending, error, login, register, resetPassword, logout, requireLogin }
}
