/**
 * COMPOSABLE #7: useOrders (composables/useOrders.ts)
 * Siparis olusturma (sepeti siparise donusturme) ve yorum ekleme akislarini
 * tek bir temiz arayuzde toplar.
 */
import type { Address, Order, PaymentMethod } from '~/types'

export function useOrders() {
  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const toast = useToast()

  async function placeOrder(address: Address, paymentMethod: PaymentMethod): Promise<Order | null> {
    if (cartStore.items.length === 0) {
      toast.warning('Sepet boş', 'Sipariş verebilmek için sepete ürün ekleyin.')
      return null
    }

    try {
      const order = await authStore.createOrder({
        status: 'hazirlaniyor',
        items: cartStore.items.map((item) => ({
          productId: item.productId,
          sku: item.sku,
          name: item.name,
          brandName: item.brandName,
          colorName: item.colorName,
          colorHex: item.colorHex,
          dialHex: item.dialHex,
          accentHex: item.accentHex,
          strapHex: item.strapHex,
          watchStyle: item.watchStyle,
          unitPrice: item.unitPrice,
          quantity: item.quantity
        })),
        subtotal: cartStore.subtotal,
        discountAmount: cartStore.discountAmount,
        shippingCost: cartStore.shippingCost,
        total: cartStore.total,
        couponCode: cartStore.appliedCoupon?.code,
        shippingMethod: cartStore.selectedShipping.name,
        paymentMethod,
        address
      })
      cartStore.clearCart()
      toast.success('Siparişiniz alındı', `Sipariş No: ${order.orderNumber}`)
      return order
    } catch {
      toast.error('Sipariş oluşturulamadı', 'Lütfen tekrar deneyin.')
      return null
    }
  }

  async function submitReview(payload: {
    productId: string
    productName: string
    rating: number
    title: string
    comment: string
  }): Promise<boolean> {
    try {
      await authStore.addReview(payload)
      toast.success('Yorumunuz kaydedildi', 'Değerlendirmeniz için teşekkür ederiz.')
      return true
    } catch {
      toast.error('Yorum kaydedilemedi', 'Yorum yazmak için lütfen giriş yapın.')
      return false
    }
  }

  return {
    placeOrder,
    submitReview
  }
}
