import type { ToastType } from '~/types'

/** Bildirim (toast) göstermek için kısa yol */
export function useToast() {
  const ui = useUiStore()
  const show = (message: string, type: ToastType = 'success', duration?: number) => ui.toast(message, type, duration)
  return {
    show,
    success: (m: string) => show(m, 'success'),
    error: (m: string) => show(m, 'error', 4500),
    info: (m: string) => show(m, 'info'),
    warning: (m: string) => show(m, 'warning'),
  }
}
