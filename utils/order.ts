import type { Order, OrderStatus } from '~/types'

/**
 * Teslimat simülasyonu: gerçek kurye entegrasyonu olmadığından sipariş durumu,
 * sipariş anından bu yana geçen süreye göre hesaplanır.
 */
export function simulatedStatus(order: Pick<Order, 'status' | 'createdAt' | 'mode'>, now: number = Date.now()): OrderStatus {
  if (order.status === 'cancelled' || order.status === 'delivered') return order.status
  const minutes = (now - new Date(order.createdAt).getTime()) / 60000
  if (minutes < 2) return 'received'
  if (minutes < 10) return 'preparing'
  if (minutes < 25 && order.mode === 'delivery') return 'on_the_way'
  return 'delivered'
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  received: 'Sipariş alındı',
  preparing: 'Hazırlanıyor',
  on_the_way: 'Yolda',
  delivered: 'Teslim edildi',
  cancelled: 'İptal edildi',
}

export const orderSteps: OrderStatus[] = ['received', 'preparing', 'on_the_way', 'delivered']
