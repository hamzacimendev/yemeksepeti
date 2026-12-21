/** Arayüz durumu (ui store) tipleri */

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface ToastMessage {
  id: number
  type: ToastType
  message: string
  duration: number
}

/** Uygulamadaki modal pencereler */
export type ModalName =
  | 'login'
  | 'address'
  | 'addressForm'
  | 'productPreview'
  | 'confirm'
  | 'review'

/** Uygulamadaki çekmece (drawer) paneller */
export type DrawerName = 'miniCart' | 'mobileMenu' | 'filters'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface SelectOption<T extends string | number = string> {
  label: string
  value: T
}

/** Form doğrulama kuralı: geçerliyse true, değilse hata mesajı döner */
export type ValidationRule = (value: string) => true | string

export type ValidationSchema<K extends string> = Record<K, ValidationRule[]>

export interface ConfirmOptions {
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
}
