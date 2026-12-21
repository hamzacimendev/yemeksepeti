import { defineStore } from 'pinia'
import type { ConfirmOptions, DrawerName, ModalName, OrderMode, Product, Restaurant, ToastMessage, ToastType } from '~/types'

/**
 * Arayüz durumu: modal / çekmece görünürlüğü, toast bildirimleri,
 * teslimat biçimi (Restoran / Gel Al) ve misafir kullanıcının seçtiği adres.
 */
export const useUiStore = defineStore('ui', () => {
  // --- modallar ve çekmeceler
  const activeModal = ref<ModalName | null>(null)
  const activeDrawer = ref<DrawerName | null>(null)

  function openModal(name: ModalName) {
    activeModal.value = name
  }
  function closeModal() {
    activeModal.value = null
  }
  function openDrawer(name: DrawerName) {
    activeDrawer.value = name
  }
  function closeDrawer() {
    activeDrawer.value = null
  }

  // Giriş modalı açılırken başarılı girişten sonra çalışacak yönlendirme
  const loginRedirect = ref<string | null>(null)
  const loginView = ref<'welcome' | 'login' | 'register' | 'forgot'>('welcome')
  function openLogin(view: 'welcome' | 'login' | 'register' | 'forgot' = 'welcome', redirect: string | null = null) {
    loginView.value = view
    loginRedirect.value = redirect
    openModal('login')
  }

  // Ürün seçenek modalı / hızlı önizleme
  const previewProduct = ref<Product | null>(null)
  const previewRestaurant = ref<Restaurant | null>(null)
  function openProduct(product: Product, restaurant: Restaurant | null) {
    previewProduct.value = product
    previewRestaurant.value = restaurant
    openModal('productPreview')
  }

  // Onay penceresi (Promise tabanlı)
  const confirmOptions = ref<ConfirmOptions | null>(null)
  let confirmResolver: ((ok: boolean) => void) | null = null
  function confirm(options: ConfirmOptions): Promise<boolean> {
    confirmOptions.value = options
    openModal('confirm')
    return new Promise((resolve) => {
      confirmResolver = resolve
    })
  }
  function resolveConfirm(ok: boolean) {
    confirmResolver?.(ok)
    confirmResolver = null
    confirmOptions.value = null
    if (activeModal.value === 'confirm') closeModal()
  }

  // --- toast bildirimleri
  const toasts = ref<ToastMessage[]>([])
  let toastId = 0
  function toast(message: string, type: ToastType = 'success', duration = 3200) {
    toastId += 1
    const id = toastId
    toasts.value.push({ id, type, message, duration })
    if (import.meta.client) setTimeout(() => dismissToast(id), duration)
    return id
  }
  function dismissToast(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  // --- teslimat biçimi ve misafir adresi
  const orderMode = ref<OrderMode>('delivery')
  const guestAddress = ref<string | null>(null)

  // --- arama paneli
  const searchOpen = ref(false)

  return {
    activeModal,
    activeDrawer,
    openModal,
    closeModal,
    openDrawer,
    closeDrawer,
    loginRedirect,
    loginView,
    openLogin,
    previewProduct,
    previewRestaurant,
    openProduct,
    confirmOptions,
    confirm,
    resolveConfirm,
    toasts,
    toast,
    dismissToast,
    orderMode,
    guestAddress,
    searchOpen,
  }
})
