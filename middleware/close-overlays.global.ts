/** Global middleware: sayfa değişiminde (yalnızca yol değiştiğinde) arama panelini ve çekmeceleri kapatır */
export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.server || to.path === from.path) return
  const ui = useUiStore()
  ui.searchOpen = false
  if (ui.activeDrawer) ui.closeDrawer()
})
