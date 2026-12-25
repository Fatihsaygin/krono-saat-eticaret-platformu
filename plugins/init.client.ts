/**
 * ============================================================================
 * CLIENT BASLATMA EKLENTISI (plugins/init.client.ts)
 * ----------------------------------------------------------------------------
 * Tarayici acildiginda sepet, favoriler ve auth store'larini hidrate eder.
 * SSR sirasinda calismadigi icin hidrasyon uyumsuzlugunu onler.
 * ============================================================================
 */
export default defineNuxtPlugin(async () => {
  const cartStore = useCartStore()
  const favoritesStore = useFavoritesStore()
  const authStore = useAuthStore()

  await cartStore.hydrateFromStorage()
  favoritesStore.hydrateFromStorage()
  await authStore.init()
})
