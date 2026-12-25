/**
 * ============================================================================
 * PINIA STORE #3: CART STORE (stores/cart.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Alisveris sepeti kalemlerini, kupon kodunu, kargo secimini ve fiyat
 *       hesaplamalarini (ara toplam, indirim, kargo, genel toplam) yonetir.
 *       Firebase yapilandirilmissa Firestore `carts/{uid}` koleksiyonuyla,
 *       degilse localStorage ile senkronize calisir.
 *
 * KULLANILDIGI ORGANISM / COMPOSABLE:
 * - composables/useCart.ts   -> Toast + mini sepet orkestrasyonu
 * - SiteHeader.vue           -> Sepet rozeti (itemCount)
 * - MiniCartDrawer.vue       -> Anlik sepet listesi ve miktar degisimi
 * - CheckoutSummary.vue      -> Ara toplam, kupon ve genel toplam ozeti
 *
 * KULLANILDIGI SAYFA / MIDDLEWARE:
 * - middleware/cart-not-empty.ts -> Bos sepetle /checkout erisimini engeller
 * - pages/cart.vue, pages/checkout.vue, pages/product/[id].vue
 * ============================================================================
 */
import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem, Product, ProductVariant, ShippingMethod } from '~/types'

const STORAGE_KEY = 'krono_cart_v1'

const COUPON_RATES: Record<string, { label: string; rate: number }> = {
  KRONO10: { label: '%10 Hoş Geldin / Kış İndirimi', rate: 0.1 },
  RETRO15: { label: '%15 VINTAGE-X İndirimi', rate: 0.15 },
  PEAK20: { label: '%20 Outdoor İndirimi', rate: 0.2 },
  KAMPUS10: { label: '%10 Kampüs İndirimi', rate: 0.1 }
}

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'standart',
    name: 'Standart Kargo',
    description: '2.500 TL üzeri ücretsiz teslimat',
    price: 99,
    estimatedDays: '2–4 iş günü'
  },
  {
    id: 'hizli',
    name: 'Hızlı Kurye',
    description: 'Büyük şehirlerde ertesi iş günü teslimat',
    price: 179,
    estimatedDays: '1 iş günü'
  },
  {
    id: 'magaza',
    name: 'Mağazadan Teslim',
    description: 'Yetkili KRONO noktalarından ücretsiz teslim al',
    price: 0,
    estimatedDays: 'Aynı gün hazır'
  }
]

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const couponCode = ref('')
  const selectedShippingId = ref('standart')
  const hydrated = ref(false)

  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  )

  const appliedCoupon = computed(() => {
    const normalized = couponCode.value.trim().toUpperCase()
    if (!normalized) return null
    const info = COUPON_RATES[normalized]
    if (!info) return null
    return { code: normalized, ...info }
  })

  const discountAmount = computed(() => {
    if (!appliedCoupon.value) return 0
    return Math.round(subtotal.value * appliedCoupon.value.rate)
  })

  const selectedShipping = computed<ShippingMethod>(() => {
    return (
      SHIPPING_METHODS.find((m) => m.id === selectedShippingId.value) ||
      SHIPPING_METHODS[0]
    )
  })

  const shippingCost = computed(() => {
    if (items.value.length === 0) return 0
    if (selectedShipping.value.id === 'standart' && subtotal.value >= 2500) {
      return 0
    }
    return selectedShipping.value.price
  })

  const total = computed(() =>
    Math.max(0, subtotal.value - discountAmount.value + shippingCost.value)
  )

  const freeShippingRemaining = computed(() =>
    Math.max(0, 2500 - subtotal.value)
  )

  function persistLocal(): void {
    if (!import.meta.client) return
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          items: items.value,
          couponCode: couponCode.value,
          selectedShippingId: selectedShippingId.value
        })
      )
    } catch {
      // Depolama dolu/kapaliysa sessiz gec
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
      await setDoc(doc(nuxtApp.$firebase.db, 'carts', authStore.user.uid), {
        items: items.value,
        couponCode: couponCode.value,
        updatedAt: new Date().toISOString()
      })
    } catch (err) {
      console.warn('[cart store] Firestore yazma hatasi:', err)
    }
  }

  async function hydrateFromStorage(): Promise<void> {
    if (!import.meta.client || hydrated.value) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as {
          items?: CartItem[]
          couponCode?: string
          selectedShippingId?: string
        }
        if (Array.isArray(parsed.items)) items.value = parsed.items
        if (typeof parsed.couponCode === 'string') couponCode.value = parsed.couponCode
        if (typeof parsed.selectedShippingId === 'string') {
          selectedShippingId.value = parsed.selectedShippingId
        }
      }
    } catch {
      items.value = []
    }
    hydrated.value = true
  }

  async function loadFromCloud(uid: string): Promise<void> {
    if (!import.meta.client) return
    const nuxtApp = useNuxtApp()
    if (!nuxtApp.$firebase.isConfigured || !nuxtApp.$firebase.db) return
    try {
      const snap = await getDoc(doc(nuxtApp.$firebase.db, 'carts', uid))
      if (snap.exists()) {
        const data = snap.data() as { items?: CartItem[]; couponCode?: string }
        if (Array.isArray(data.items) && data.items.length > 0) {
          items.value = data.items
          couponCode.value = data.couponCode || ''
          persistLocal()
        }
      }
    } catch (err) {
      console.warn('[cart store] Firestore okuma hatasi:', err)
    }
  }

  function addItem(product: Product, variant?: ProductVariant, quantity = 1): CartItem {
    const activeVariant = variant || product.variants[0]
    const key = `${product.id}__${activeVariant.id}`
    const unitPrice = product.price + activeVariant.priceDelta
    const existing = items.value.find((item) => item.key === key)

    if (existing) {
      existing.quantity = Math.min(existing.maxStock, existing.quantity + quantity)
      persistLocal()
      void syncToCloud()
      return existing
    }

    const newItem: CartItem = {
      key,
      productId: product.id,
      sku: product.sku,
      name: product.name,
      brandName: product.brandName,
      categoryName: product.categoryName,
      watchStyle: product.watchStyle,
      variantId: activeVariant.id,
      colorName: activeVariant.colorName,
      colorHex: activeVariant.colorHex,
      dialHex: activeVariant.dialHex,
      accentHex: activeVariant.accentHex,
      strapHex: activeVariant.strapHex,
      unitPrice,
      originalPrice: product.originalPrice
        ? product.originalPrice + activeVariant.priceDelta
        : undefined,
      quantity: Math.min(Math.max(1, quantity), Math.max(1, activeVariant.stock)),
      maxStock: Math.max(1, activeVariant.stock)
    }

    items.value.push(newItem)
    persistLocal()
    void syncToCloud()
    return newItem
  }

  function updateQuantity(key: string, quantity: number): void {
    const item = items.value.find((i) => i.key === key)
    if (!item) return
    if (quantity <= 0) {
      removeItem(key)
      return
    }
    item.quantity = Math.min(item.maxStock, quantity)
    persistLocal()
    void syncToCloud()
  }

  function removeItem(key: string): void {
    items.value = items.value.filter((i) => i.key !== key)
    persistLocal()
    void syncToCloud()
  }

  function clearCart(): void {
    items.value = []
    couponCode.value = ''
    persistLocal()
    void syncToCloud()
  }

  function applyCoupon(code: string): { ok: boolean; message: string } {
    const normalized = code.trim().toUpperCase()
    if (!normalized) {
      couponCode.value = ''
      persistLocal()
      return { ok: false, message: 'Lütfen bir kupon kodu girin.' }
    }
    const found = COUPON_RATES[normalized]
    if (!found) {
      return {
        ok: false,
        message: 'Geçersiz kupon kodu. Örnek: KRONO10, RETRO15, PEAK20'
      }
    }
    couponCode.value = normalized
    persistLocal()
    void syncToCloud()
    return { ok: true, message: `${found.label} uygulandı.` }
  }

  function removeCoupon(): void {
    couponCode.value = ''
    persistLocal()
    void syncToCloud()
  }

  function setShippingMethod(id: string): void {
    if (SHIPPING_METHODS.some((m) => m.id === id)) {
      selectedShippingId.value = id
      persistLocal()
    }
  }

  return {
    items,
    couponCode,
    selectedShippingId,
    shippingMethods: SHIPPING_METHODS,
    itemCount,
    subtotal,
    appliedCoupon,
    discountAmount,
    selectedShipping,
    shippingCost,
    total,
    freeShippingRemaining,
    hydrateFromStorage,
    loadFromCloud,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
    setShippingMethod
  }
})
