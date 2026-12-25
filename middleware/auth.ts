/**
 * ============================================================================
 * ROUTE MIDDLEWARE #1: auth (middleware/auth.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Giris gerektiren sayfalari (hesabim, siparisler, adresler, odeme)
 *       korur. Kullanici giris yapmamissa /login?redirect=<hedef> adresine
 *       yonlendirir.
 * KULLANILDIGI SAYFALAR:
 * - pages/account/*, pages/checkout.vue
 * ============================================================================
 */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const authStore = useAuthStore()
  if (!authStore.isReady) {
    await authStore.init()
  }
  if (!authStore.isAuthenticated) {
    return navigateTo({
      path: '/login',
      query: { redirect: to.fullPath }
    })
  }
})
