/**
 * Route middleware: ödeme adımları yalnızca sepet doluysa açılır.
 * Sepet boşsa ana sayfaya, minimum sepet tutarı karşılanmamışsa restorana yönlendirir.
 */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  const ui = useUiStore()
  if (cart.isEmpty) {
    ui.toast('Sepetiniz boş. Önce sepetinize ürün ekleyin.', 'info')
    return navigateTo('/')
  }
  if (!cart.meetsMinBasket) {
    ui.toast(`Minimum sepet tutarına ulaşmak için ${cart.totals.remainingToMinBasket.toLocaleString('tr-TR')} TL daha ekleyin.`, 'warning')
    return navigateTo(`/restoran/${cart.cart.restaurantSlug}`)
  }
})
