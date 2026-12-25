/**
 * ============================================================================
 * PINIA STORE #4: FAVORITES STORE (stores/favorites.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Kullanicinin begendigi (favori) urunlerin ID listesini yonetir.
 *       Firebase yapilandirilmissa Firestore `favorites/{uid}` dokumani ile,
 *       degilse localStorage ile senkronize calisir.
 *
 * KULLANILDIGI ORGANISM / SAYFALAR:
 * - SiteHeader.vue              -> Favoriler sayaci
 * - ProductCard.vue             -> Kalp ikonu toggle
 * - QuickViewModal.vue          -> Favoriye ekle/cikar
 * - pages/product/[id].vue      -> Urun detay favori butonu
 * - pages/account/favorites.vue -> Kullanicinin favori urunleri listesi
 * ============================================================================
 */
import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'

const STORAGE_KEY = 'krono_favorites_v1'

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])
  const hydrated = ref(false)

  const count = computed(() => productIds.value.length)

  function isFavorite(productId: string): boolean {
    return productIds.value.includes(productId)
  }

  function persistLocal(): void {
    if (!import.meta.client) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(productIds.value))
    } catch {
      // Depolama hatasi yutulur
    }
  }

  async function syncToCloud(): Promise<void> {
    if (!import.meta.client) return
    const nuxtApp = useNuxtApp()
    const authStore = useAuthStore()
    if (!nuxtApp.$firebase.isConfigured || !nuxtApp.$firebase.db || !authStore.user) {
      return
    }
    try {
      await setDoc(doc(nuxtApp.$firebase.db, 'favorites', authStore.user.uid), {
        productIds: productIds.value,
        updatedAt: new Date().toISOString()
      })
    } catch (err) {
      console.warn('[favorites store] Firestore yazma hatasi:', err)
    }
  }

  function hydrateFromStorage(): void {
    if (!import.meta.client || hydrated.value) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as string[]
        if (Array.isArray(parsed)) productIds.value = parsed
      }
    } catch {
      productIds.value = []
    }
    hydrated.value = true
  }

  async function loadFromCloud(uid: string): Promise<void> {
    if (!import.meta.client) return
    const nuxtApp = useNuxtApp()
    if (!nuxtApp.$firebase.isConfigured || !nuxtApp.$firebase.db) return
    try {
      const snap = await getDoc(doc(nuxtApp.$firebase.db, 'favorites', uid))
      if (snap.exists()) {
        const data = snap.data() as { productIds?: string[] }
        if (Array.isArray(data.productIds)) {
          productIds.value = data.productIds
          persistLocal()
        }
      }
    } catch (err) {
      console.warn('[favorites store] Firestore okuma hatasi:', err)
    }
  }

  function toggleFavorite(productId: string): boolean {
    const exists = productIds.value.includes(productId)
    if (exists) {
      productIds.value = productIds.value.filter((id) => id !== productId)
    } else {
      productIds.value.push(productId)
    }
    persistLocal()
    void syncToCloud()
    return !exists
  }

  function clearFavorites(): void {
    productIds.value = []
    persistLocal()
    void syncToCloud()
  }

  return {
    productIds,
    count,
    isFavorite,
    hydrateFromStorage,
    loadFromCloud,
    toggleFavorite,
    clearFavorites
  }
})
