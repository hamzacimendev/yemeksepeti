import type { Product, Restaurant, SelectedOption } from '~/types'

/**
 * Sepet akışları: seçenekli ürünlerde modal açma, farklı restorandan ürün eklerken onay sorma,
 * toast bildirimleri.
 */
export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  async function confirmRestaurantSwitch(restaurant: Restaurant): Promise<boolean> {
    if (!cart.belongsToOtherRestaurant(restaurant.id)) return true
    return ui.confirm({
      title: 'Sepetiniz temizlensin mi?',
      message: `Sepetinizde ${cart.cart.restaurantName} restoranından ürünler var. ${restaurant.name} restoranından ürün eklemek için sepetiniz temizlenecek.`,
      confirmText: 'Sepeti temizle ve ekle',
      cancelText: 'Vazgeç',
      danger: true,
    })
  }

  /** Ürün kartına tıklanınca: seçenek varsa modal açılır, yoksa doğrudan eklenir */
  async function select(product: Product, restaurant: Restaurant | null) {
    if (!restaurant) return
    if (product.optionGroups.length > 0) {
      ui.openProduct(product, restaurant)
      return
    }
    await add(product, restaurant)
  }

  async function add(product: Product, restaurant: Restaurant, options: SelectedOption[] = [], quantity = 1, note?: string) {
    if (!(await confirmRestaurantSwitch(restaurant))) return false
    cart.addItem(product, restaurant, options, quantity, note)
    toast.success(`${product.name} sepete eklendi.`)
    return true
  }

  return { cart, select, add }
}
