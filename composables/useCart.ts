/**
 * COMPOSABLE #5: useCart (composables/useCart.ts)
 * Sepet store aksiyonlarini toast bildirimi ve mini sepet acma davranisi
 * ile sarar; UI kodunu sade ve okunabilir tutar.
 */
import type { Product, ProductVariant } from '~/types'

export function useCart() {
  const cartStore = useCartStore()
  const uiStore = useUiStore()
  const toast = useToast()

  function addToCart(
    product: Product,
    variant?: ProductVariant,
    quantity = 1,
    openDrawer = true
  ): void {
    const active = variant || product.variants[0]
    if (!active || active.stock <= 0) {
      toast.warning('Stok tükendi', `${product.name} (${active?.colorName || ''}) şu an stokta yok.`)
      return
    }
    cartStore.addItem(product, active, quantity)
    toast.success('Sepete eklendi', `${product.name} — ${active.colorName}`)
    if (openDrawer) {
      uiStore.openMiniCart()
    }
  }

  function removeFromCart(key: string, name?: string): void {
    cartStore.removeItem(key)
    toast.info('Ürün kaldırıldı', name ? `${name} sepetten çıkarıldı.` : undefined)
  }

  function applyCouponCode(code: string): boolean {
    const result = cartStore.applyCoupon(code)
    if (result.ok) {
      toast.success('Kupon uygulandı', result.message)
    } else {
      toast.error('Kupon geçersiz', result.message)
    }
    return result.ok
  }

  return {
    cartStore,
    addToCart,
    removeFromCart,
    applyCouponCode
  }
}
