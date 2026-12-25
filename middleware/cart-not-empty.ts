/**
 * ============================================================================
 * ROUTE MIDDLEWARE #3: cart-not-empty (middleware/cart-not-empty.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Sepet bosken /checkout sayfasina gecisi engeller ve kullaniciyi
 *       /cart sayfasina yonlendirir.
 * ============================================================================
 */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const cartStore = useCartStore()
  const uiStore = useUiStore()
  await cartStore.hydrateFromStorage()
  if (cartStore.items.length === 0) {
    uiStore.pushToast('info', 'Sepetiniz boş', 'Ödeme adımına geçmek için ürün ekleyin.')
    return navigateTo('/cart')
  }
})
