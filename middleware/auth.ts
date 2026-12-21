/**
 * Route middleware: giriş zorunlu sayfalar (hesap, ödeme, sipariş onayı).
 * Oturum yoksa /giris sayfasına, dönüş adresiyle birlikte yönlendirir.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (!auth.isLoggedIn) {
    useUiStore().toast('Devam etmek için giriş yapmalısınız.', 'info')
    return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
  }
})
