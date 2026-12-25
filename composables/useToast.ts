/**
 * COMPOSABLE #1: useToast (composables/useToast.ts)
 * Kisa, tip guvenli bildirim tetikleyici. Pinia `ui` store ile konusur.
 */
export function useToast() {
  const uiStore = useUiStore()

  return {
    success: (title: string, message?: string) => uiStore.pushToast('success', title, message),
    error: (title: string, message?: string) => uiStore.pushToast('error', title, message),
    info: (title: string, message?: string) => uiStore.pushToast('info', title, message),
    warning: (title: string, message?: string) => uiStore.pushToast('warning', title, message),
    remove: (id: string) => uiStore.removeToast(id)
  }
}
