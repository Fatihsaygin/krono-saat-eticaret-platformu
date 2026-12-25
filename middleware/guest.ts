/**
 * ============================================================================
 * ROUTE MIDDLEWARE #2: guest (middleware/guest.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Zaten giris yapmis kullanicinin /login, /register veya
 *       /forgot-password sayfalarina tekrar girmesini engeller ve /account
 *       sayfasina yonlendirir.
 * ============================================================================
 */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const authStore = useAuthStore()
  if (!authStore.isReady) {
    await authStore.init()
  }
  if (authStore.isAuthenticated) {
    return navigateTo('/account')
  }
})
