/**
 * Oturum başlatma (istemci): auth dinleyicisini kurar, yerel sepeti geri yükler ve
 * kullanıcı değiştikçe favorileri, adresleri ve bulut sepetini senkronize eder.
 */
export default defineNuxtPlugin(() => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const addresses = useAddressStore()
  const orders = useOrdersStore()

  cart.restoreLocal()
  auth.init()

  watch(
    () => auth.user?.uid ?? null,
    async (uid, previous) => {
      if (!uid) {
        favorites.load(null)
        addresses.load(null)
        orders.reset()
        if (previous) cart.clear(false)
        return
      }
      await Promise.allSettled([favorites.load(uid), addresses.load(uid), cart.syncWithUser(uid)])
    },
  )
})
