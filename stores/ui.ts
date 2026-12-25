/**
 * ============================================================================
 * PINIA STORE #1: UI STORE (stores/ui.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Global arayuz durumunu (modal, cekmece/drawer, bildirim/toast) yonetir.
 *
 * KULLANILDIGI ORGANISM / BILESENLER:
 * - SiteHeader.vue       -> Mini sepet ve mobil menu acma
 * - MiniCartDrawer.vue   -> Acik/kapali durumu
 * - MobileMenuDrawer.vue -> Acik/kapali durumu
 * - FilterSidebar.vue    -> Mobil filtre cekmecesi acma/kapama
 * - QuickViewModal.vue   -> Secili hizli onizleme urunu ve gorunurlugu
 * - AuthModal.vue        -> Giris / kayit modal gorunurlugu ve modu
 * - AddressModal.vue     -> Adres ekle/duzenle modali ve duzenlenen adres
 * - ToastContainer.vue   -> Aktif toast bildirim kuyrugu
 *
 * KULLANILDIGI SAYFA / TEMPLATE'LER:
 * - layouts/default.vue  -> Tum global modal/cekmece/toast'lar burada baglidir
 * - layouts/account.vue  -> Mobil menu ve bildirimler
 * - pages/category/[slug].vue, pages/search.vue, pages/brand/[slug].vue
 * - pages/account/addresses.vue
 *
 * ATOMIC DESIGN NOTU: Atom ve Molecule bilesenleri bu store'a DOGRUDAN erismez!
 * ============================================================================
 */
import { defineStore } from 'pinia'
import type { Address, Product, ToastMessage, ToastType } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const isMiniCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isFilterDrawerOpen = ref(false)
  const isAuthModalOpen = ref(false)
  const authModalMode = ref<'login' | 'register'>('login')
  const quickViewProduct = ref<Product | null>(null)
  const isAddressModalOpen = ref(false)
  const editingAddress = ref<Address | null>(null)
  const toasts = ref<ToastMessage[]>([])

  function openMiniCart(): void {
    isMiniCartOpen.value = true
  }

  function closeMiniCart(): void {
    isMiniCartOpen.value = false
  }

  function openMobileMenu(): void {
    isMobileMenuOpen.value = true
  }

  function closeMobileMenu(): void {
    isMobileMenuOpen.value = false
  }

  function openFilterDrawer(): void {
    isFilterDrawerOpen.value = true
  }

  function closeFilterDrawer(): void {
    isFilterDrawerOpen.value = false
  }

  function openAuthModal(mode: 'login' | 'register' = 'login'): void {
    authModalMode.value = mode
    isAuthModalOpen.value = true
  }

  function closeAuthModal(): void {
    isAuthModalOpen.value = false
  }

  function openQuickView(product: Product): void {
    quickViewProduct.value = product
  }

  function closeQuickView(): void {
    quickViewProduct.value = null
  }

  function openAddressModal(address: Address | null = null): void {
    editingAddress.value = address
    isAddressModalOpen.value = true
  }

  function closeAddressModal(): void {
    editingAddress.value = null
    isAddressModalOpen.value = false
  }

  function closeAllOverlays(): void {
    isMiniCartOpen.value = false
    isMobileMenuOpen.value = false
    isFilterDrawerOpen.value = false
    isAuthModalOpen.value = false
    quickViewProduct.value = null
    isAddressModalOpen.value = false
    editingAddress.value = null
  }

  function pushToast(
    type: ToastType,
    title: string,
    message?: string,
    duration = 3200
  ): string {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, type, title, message, duration })
    if (import.meta.client && duration > 0) {
      window.setTimeout(() => {
        removeToast(id)
      }, duration)
    }
    return id
  }

  function removeToast(id: string): void {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    isMiniCartOpen,
    isMobileMenuOpen,
    isFilterDrawerOpen,
    isAuthModalOpen,
    authModalMode,
    quickViewProduct,
    isAddressModalOpen,
    editingAddress,
    toasts,
    openMiniCart,
    closeMiniCart,
    openMobileMenu,
    closeMobileMenu,
    openFilterDrawer,
    closeFilterDrawer,
    openAuthModal,
    closeAuthModal,
    openQuickView,
    closeQuickView,
    openAddressModal,
    closeAddressModal,
    closeAllOverlays,
    pushToast,
    removeToast
  }
})
