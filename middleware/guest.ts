/**
 * Route middleware: yalnızca misafirlerin göreceği sayfalar (giriş, kayıt, şifre sıfırlama).
 * Kullanıcı zaten giriş yapmışsa hesap sayfasına (ya da redirect adresine) yönlendirir.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (auth.isLoggedIn) {
    const redirect = typeof to.query.redirect === 'string' && to.query.redirect.startsWith('/') ? to.query.redirect : '/hesap'
    return navigateTo(redirect)
  }
})
