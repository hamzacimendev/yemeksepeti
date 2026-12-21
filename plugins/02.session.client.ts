/**
 * Oturum başlatma (istemci): auth dinleyicisini kurar, yerel sepeti geri yükler ve
 * kullanıcı değiştikçe favorileri, adresleri ve bulut sepetini senkronize eder.
 *
 * Hidrasyon güvenliği: SSR ile gelen sayfalarda tarayıcıya özgü durum (localStorage sepeti,
 * oturum) ancak hidrasyon tamamen bittikten (onNuxtReady) SONRA yüklenir; app.vue async olduğu için
 * app:mounted anı hidrasyonun bitişini garanti etmez (Suspense). Böylece sunucu HTML'i ile
 * ilk istemci render'ı birebir aynı olur. CSR (ssr: false) sayfalarda hidrasyon olmadığından
 * hemen yüklenir — middleware'ler oturumu bekleyebilsin diye.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const addresses = useAddressStore()
  const orders = useOrdersStore()

  watch(
    () => auth.user?.uid ?? null,
    async (uid, previous) => {
      if (!uid) {
        void favorites.load(null)
        void addresses.load(null)
        orders.reset()
        if (previous) cart.clear(false)
        return
      }
      await Promise.allSettled([favorites.load(uid), addresses.load(uid), cart.syncWithUser(uid)])
    },
  )

  const start = () => {
    cart.restoreLocal()
    auth.init()
  }

  if (nuxtApp.payload.serverRendered) onNuxtReady(start)
  else start()
})
