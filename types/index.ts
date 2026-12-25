/**
 * ============================================================================
 * MERKEZI TYPESCRIPT TIPLERI VE ARAYUZLERI (types/index.ts)
 * ----------------------------------------------------------------------------
 * SUNUM NOTU:
 * - Proje gereksinimi: en az 12 tip/arayuz, strict: true, acik `any` yasak.
 * - Bu dosyada 26 tip ve arayuz merkezi olarak tutulur.
 * - Express API yanitlari, Pinia store'lari, composable'lar ve Atomic Design
 *   bilesen prop/emit'leri bu tipleri paylasir.
 * ============================================================================
 */

/** 1. Saat / urun govde illüstrasyon stili (SVG cizimi icin) */
export type WatchStyle =
  | 'octagon-digital'
  | 'round-chrono'
  | 'retro-rect'
  | 'outdoor-sensor'
  | 'dress-analog'
  | 'sport-analog-digital'
  | 'baby-compact'
  | 'smart-square'
  | 'calculator'
  | 'strap'

/** 2. Kordon / malzeme tipi */
export type StrapType = 'silikon' | 'paslanmaz-celik' | 'deri' | 'kumas' | 'titanyum' | 'recine'

/** 3. Su gecirmezlik seviyesi */
export type WaterResistance = '3 ATM' | '5 ATM' | '10 ATM' | '20 ATM' | 'Yok'

/** 4. Urun varyanti (renk / kasa / kordon secenegi) */
export interface ProductVariant {
  id: string
  colorName: string
  colorHex: string
  dialHex: string
  accentHex: string
  strapHex: string
  stock: number
  priceDelta: number
}

/** 5. Teknik ozellik satir tipi */
export interface ProductSpec {
  label: string
  value: string
}

/** 6. Ana urun modeli */
export interface Product {
  id: string
  sku: string
  name: string
  slug: string
  shortDescription: string
  description: string
  price: number
  originalPrice?: number
  discountPercent?: number
  categorySlug: string
  categoryName: string
  brandSlug: string
  brandName: string
  campaignSlugs: string[]
  watchStyle: WatchStyle
  strapType: StrapType
  waterResistance: WaterResistance
  caseDiameterMm: number
  weightGrams: number
  rating: number
  reviewCount: number
  inStock: boolean
  isNew: boolean
  isFeatured: boolean
  isBestseller: boolean
  tags: string[]
  variants: ProductVariant[]
  specs: ProductSpec[]
}

/** 7. Urun listeleme filtre ve sayfalama parametreleri */
export interface ProductListParams {
  category?: string
  brand?: string
  campaign?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  strap?: StrapType | ''
  waterResistance?: WaterResistance | ''
  inStock?: boolean
  featured?: boolean
  sort?: ProductSortOption
  page?: number
  limit?: number
}

/** 8. Urun siralama secenekleri */
export type ProductSortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'newest'
  | 'discount-desc'

/** 9. Kategori modeli */
export interface Category {
  slug: string
  name: string
  description: string
  shortLabel: string
  watchStyle: WatchStyle
  accentColor: string
  productCount: number
}

/** 10. Marka / Alt Seri modeli (G-CORE, B-ACTIVE, EDILINE vb.) */
export interface Brand {
  slug: string
  name: string
  tagline: string
  description: string
  watchStyle: WatchStyle
  primaryColor: string
  accentColor: string
  productCount: number
}

/** 11. Kampanya modeli */
export interface Campaign {
  slug: string
  title: string
  subtitle: string
  description: string
  badgeText: string
  discountLabel: string
  couponCode: string
  endsAt: string
  bgColor: string
  accentColor: string
  watchStyle: WatchStyle
  productCount: number
}

/** 12. Ana sayfa Hero banner modeli */
export interface HeroBanner {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaLink: string
  secondaryCtaLabel: string
  secondaryCtaLink: string
  bgTheme: 'dark' | 'light' | 'blue' | 'crimson'
  watchStyle: WatchStyle
  caseHex: string
  dialHex: string
  accentHex: string
  strapHex: string
}

/** 13. Arama onerisi modeli */
export interface SearchSuggestion {
  query: string
  label: string
  type: 'query' | 'brand' | 'category'
  targetUrl: string
}

/** 14. Sayfalama meta bilgisi */
export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

/** 15. Express API standart zarf (envelope) yaniti */
export interface ApiResponse<T> {
  success: boolean
  data: T
  meta?: PaginationMeta
  message?: string
}

/** 16. Express API hata yapisi */
export interface ApiError {
  statusCode: number
  message: string
}

/** 17. Sepet kalemi */
export interface CartItem {
  key: string
  productId: string
  sku: string
  name: string
  brandName: string
  categoryName: string
  watchStyle: WatchStyle
  variantId: string
  colorName: string
  colorHex: string
  dialHex: string
  accentHex: string
  strapHex: string
  unitPrice: number
  originalPrice?: number
  quantity: number
  maxStock: number
}

/** 18. Kargo yontemi */
export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: number
  estimatedDays: string
}

/** 19. Odeme yontemi */
export type PaymentMethod = 'credit-card' | 'bank-transfer' | 'installment'

/** 20. Kullanici profili */
export interface UserProfile {
  uid: string
  fullName: string
  email: string
  phone: string
  createdAt: string
  isDemo?: boolean
}

/** 21. Kullanici adresi */
export interface Address {
  id: string
  userId: string
  title: string
  recipientName: string
  phone: string
  city: string
  district: string
  fullAddress: string
  postalCode: string
  isDefault: boolean
}

/** 22. Siparis durumu */
export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim-edildi' | 'iptal-edildi'

/** 23. Siparis kalemi */
export interface OrderItem {
  productId: string
  sku: string
  name: string
  brandName: string
  colorName: string
  colorHex: string
  dialHex: string
  accentHex: string
  strapHex: string
  watchStyle: WatchStyle
  unitPrice: number
  quantity: number
}

/** 24. Siparis modeli */
export interface Order {
  id: string
  orderNumber: string
  userId: string
  createdAt: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  discountAmount: number
  shippingCost: number
  total: number
  couponCode?: string
  shippingMethod: string
  paymentMethod: PaymentMethod
  address: Address
}

/** 25. Urun yorumu / degerlendirmesi */
export interface Review {
  id: string
  productId: string
  productName: string
  userId: string
  userName: string
  rating: number
  title: string
  comment: string
  createdAt: string
  verifiedPurchase: boolean
}

/** 26. Bildirim (Toast) ve modal tipleri */
export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface ToastMessage {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>
