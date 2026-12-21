import { defineStore } from 'pinia'
import type { Order, Review, ReviewInput } from '~/types'

/** Siparişler ve kullanıcının değerlendirmeleri — Firestore orders, reviews */
export const useOrdersStore = defineStore('orders', () => {
  const list = ref<Order[]>([])
  const reviews = ref<Review[]>([])
  const loading = ref(false)
  const loadedFor = ref<string | null>(null)
  /** Son verilen sipariş (onay sayfası için) */
  const lastOrder = ref<Order | null>(null)

  function uid() {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Bu işlem için giriş yapmalısınız.')
    return auth.user.uid
  }

  async function load(force = false) {
    const userId = uid()
    if (loadedFor.value === userId && !force) return
    loading.value = true
    try {
      const [orders, myReviews] = await Promise.all([useBackend().listOrders(userId), useBackend().listMyReviews(userId)])
      list.value = orders
      reviews.value = myReviews
      loadedFor.value = userId
    } finally {
      loading.value = false
    }
  }

  async function get(id: string): Promise<Order | null> {
    return list.value.find((o) => o.id === id) ?? (await useBackend().getOrder(uid(), id))
  }

  async function create(order: Omit<Order, 'id'>) {
    const created = await useBackend().createOrder(order)
    list.value = [created, ...list.value]
    lastOrder.value = created
    return created
  }

  async function review(input: ReviewInput) {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Değerlendirme için giriş yapmalısınız.')
    const created = await useBackend().createReview(auth.user, input)
    await useBackend().markOrderReviewed(auth.user.uid, input.orderId)
    reviews.value = [created, ...reviews.value]
    list.value = list.value.map((o) => (o.id === input.orderId ? { ...o, reviewed: true } : o))
    return created
  }

  async function deleteReview(id: string) {
    await useBackend().deleteReview(uid(), id)
    reviews.value = reviews.value.filter((r) => r.id !== id)
  }

  function reset() {
    list.value = []
    reviews.value = []
    loadedFor.value = null
  }

  return { list, reviews, loading, lastOrder, load, get, create, review, deleteReview, reset }
})
