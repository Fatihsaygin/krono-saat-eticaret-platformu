/**
 * ============================================================================
 * PINIA STORE #5: AUTH STORE (stores/auth.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Kimlik dogrulama ve kullaniciya ozel verileri (profil, adresler,
 *       siparisler, yorumlar) yonetir.
 *       Firebase yapilandirilmissa gercek Firebase Auth + Firestore
 *       koleksiyonlarini (`users`, `addresses`, `orders`, `reviews`) kullanir.
 *       Yapilandirilmamissa temiz kurulum/sunum icin localStorage demo adaptoru
 *       otomatik devreye girer (Test hesabi: demo@krono.test / Krono123!).
 *
 * KULLANILDIGI MIDDLEWARE / COMPOSABLE:
 * - middleware/auth.ts     -> Korunan hesap ve odeme rotalari
 * - middleware/guest.ts    -> Girisliyken /login ve /register yonlendirmesi
 * - composables/useAuth.ts -> Giris, kayit, cikis, profil, adres islemleri
 * - composables/useOrders.ts -> Siparis olusturma ve yorum ekleme
 *
 * KULLANILDIGI ORGANISM / SAYFALAR:
 * - SiteHeader.vue, AuthModal.vue, AddressModal.vue, ReviewSection.vue
 * - layouts/account.vue
 * - pages/login.vue, pages/register.vue, pages/forgot-password.vue
 * - pages/account/*, pages/checkout.vue
 * ============================================================================
 */
import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  where
} from 'firebase/firestore'
import type { Address, Order, Review, UserProfile } from '~/types'

const STORAGE_USER_KEY = 'krono_auth_user_v1'
const STORAGE_ADDR_KEY = 'krono_addresses_v1'
const STORAGE_ORDER_KEY = 'krono_orders_v1'
const STORAGE_REVIEW_KEY = 'krono_reviews_v1'

const DEMO_USER_ID = 'demo-user-krono-001'

function createSeedAddress(userId: string): Address {
  return {
    id: 'addr-seed-1',
    userId,
    title: 'Ev Adresi',
    recipientName: 'Fatih Saygın',
    phone: '0532 000 00 00',
    city: 'İstanbul',
    district: 'Kadıköy',
    fullAddress: 'Moda Caddesi No: 42 Daire: 6',
    postalCode: '34710',
    isDefault: true
  }
}

function createSeedOrder(userId: string, address: Address): Order {
  return {
    id: 'ord-seed-1001',
    orderNumber: 'KRN-2026-1001',
    userId,
    createdAt: '2026-11-18T14:25:00.000Z',
    status: 'teslim-edildi',
    items: [
      {
        productId: 'prd-001',
        sku: 'GA-211-2ER',
        name: 'G-CORE Karbon Seri GA-211',
        brandName: 'G-CORE',
        colorName: 'Mat Siyah',
        colorHex: '#18181b',
        dialHex: '#0f172a',
        accentHex: '#ef4444',
        strapHex: '#111827',
        watchStyle: 'round-chrono',
        unitPrice: 3490,
        quantity: 1
      }
    ],
    subtotal: 3490,
    discountAmount: 349,
    shippingCost: 0,
    total: 3141,
    couponCode: 'KRONO10',
    shippingMethod: 'Standart Kargo',
    paymentMethod: 'credit-card',
    address
  }
}

function createSeedReviews(): Review[] {
  return [
    {
      id: 'rev-seed-1',
      productId: 'prd-001',
      productName: 'G-CORE Karbon Seri GA-211',
      userId: DEMO_USER_ID,
      userName: 'Fatih Saygın',
      rating: 5,
      title: 'Çok hafif ve dayanıklı',
      comment:
        'Günlük kullanımda bilekte yok gibi duruyor. LED ışığı ve sekizgen kasa formu beklediğimden çok daha şık.',
      createdAt: '2026-11-22T10:15:00.000Z',
      verifiedPurchase: true
    },
    {
      id: 'rev-seed-2',
      productId: 'prd-001',
      productName: 'G-CORE Karbon Seri GA-211',
      userId: 'user-guest-2',
      userName: 'Ece Demir',
      rating: 4,
      title: 'Fiyat performans ürünü',
      comment: 'Kordon malzemesi kaliteli, paketleme özenliydi. Kargo ertesi gün ulaştı.',
      createdAt: '2026-12-03T18:40:00.000Z',
      verifiedPurchase: true
    }
  ]
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const addresses = ref<Address[]>([])
  const orders = ref<Order[]>([])
  const reviews = ref<Review[]>([])
  const isReady = ref(false)
  const isLoading = ref(false)

  const isAuthenticated = computed(() => Boolean(user.value))

  function persistLocal(): void {
    if (!import.meta.client) return
    try {
      if (user.value) {
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user.value))
      } else {
        localStorage.removeItem(STORAGE_USER_KEY)
      }
      localStorage.setItem(STORAGE_ADDR_KEY, JSON.stringify(addresses.value))
      localStorage.setItem(STORAGE_ORDER_KEY, JSON.stringify(orders.value))
      localStorage.setItem(STORAGE_REVIEW_KEY, JSON.stringify(reviews.value))
    } catch {
      // Sessiz gec
    }
  }

  function loadSeedData(uid: string): void {
    if (addresses.value.length === 0) {
      const addr = createSeedAddress(uid)
      addresses.value = [addr]
      if (orders.value.length === 0) {
        orders.value = [createSeedOrder(uid, addr)]
      }
    }
    if (reviews.value.length === 0) {
      reviews.value = createSeedReviews()
    }
  }

  async function init(): Promise<void> {
    if (!import.meta.client || isReady.value) return
    const nuxtApp = useNuxtApp()

    // Yerel yorumlari her durumda yukle
    try {
      const rawReviews = localStorage.getItem(STORAGE_REVIEW_KEY)
      reviews.value = rawReviews ? (JSON.parse(rawReviews) as Review[]) : createSeedReviews()
    } catch {
      reviews.value = createSeedReviews()
    }

    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.auth) {
      onAuthStateChanged(nuxtApp.$firebase.auth, async (fbUser) => {
        if (fbUser) {
          user.value = {
            uid: fbUser.uid,
            fullName: fbUser.displayName || fbUser.email?.split('@')[0] || 'KRONO Kullanıcısı',
            email: fbUser.email || '',
            phone: fbUser.phoneNumber || '',
            createdAt: fbUser.metadata.creationTime || new Date().toISOString()
          }
          await loadUserCollectionsFromCloud(fbUser.uid)
          const cartStore = useCartStore()
          const favStore = useFavoritesStore()
          await Promise.all([cartStore.loadFromCloud(fbUser.uid), favStore.loadFromCloud(fbUser.uid)])
        } else {
          user.value = null
          addresses.value = []
          orders.value = []
        }
        isReady.value = true
      })
      return
    }

    // Demo / localStorage modu
    try {
      const rawUser = localStorage.getItem(STORAGE_USER_KEY)
      const rawAddr = localStorage.getItem(STORAGE_ADDR_KEY)
      const rawOrder = localStorage.getItem(STORAGE_ORDER_KEY)
      user.value = rawUser ? (JSON.parse(rawUser) as UserProfile) : null
      addresses.value = rawAddr ? (JSON.parse(rawAddr) as Address[]) : []
      orders.value = rawOrder ? (JSON.parse(rawOrder) as Order[]) : []
      if (user.value) {
        loadSeedData(user.value.uid)
      }
    } catch {
      user.value = null
    }
    isReady.value = true
  }

  async function loadUserCollectionsFromCloud(uid: string): Promise<void> {
    const nuxtApp = useNuxtApp()
    if (!nuxtApp.$firebase.isConfigured || !nuxtApp.$firebase.db) return
    const db = nuxtApp.$firebase.db
    try {
      const [addrSnap, ordSnap, revSnap] = await Promise.all([
        getDocs(query(collection(db, 'addresses'), where('userId', '==', uid))),
        getDocs(query(collection(db, 'orders'), where('userId', '==', uid))),
        getDocs(collection(db, 'reviews'))
      ])
      addresses.value = addrSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Address, 'id'>)
      }))
      orders.value = ordSnap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<Order, 'id'>) }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      if (!revSnap.empty) {
        reviews.value = revSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Review, 'id'>)
        }))
      }
    } catch (err) {
      console.warn('[auth store] Koleksiyon okuma hatasi:', err)
    }
  }

  async function login(email: string, password: string): Promise<UserProfile> {
    isLoading.value = true
    const nuxtApp = useNuxtApp()
    try {
      if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.auth) {
        const cred = await signInWithEmailAndPassword(
          nuxtApp.$firebase.auth,
          email.trim(),
          password
        )
        const profile: UserProfile = {
          uid: cred.user.uid,
          fullName: cred.user.displayName || email.split('@')[0],
          email: cred.user.email || email,
          phone: '',
          createdAt: cred.user.metadata.creationTime || new Date().toISOString()
        }
        user.value = profile
        await loadUserCollectionsFromCloud(cred.user.uid)
        return profile
      }

      // Demo giris
      const normalized = email.trim().toLowerCase()
      const demoName =
        normalized === 'demo@krono.test'
          ? 'Fatih Saygın'
          : normalized.split('@')[0].replace(/[._-]+/g, ' ')
      const profile: UserProfile = {
        uid: normalized === 'demo@krono.test' ? DEMO_USER_ID : `demo-${Date.now()}`,
        fullName: demoName.replace(/\b\w/g, (c) => c.toUpperCase()),
        email: normalized,
        phone: '0532 000 00 00',
        createdAt: new Date().toISOString(),
        isDemo: true
      }
      user.value = profile
      loadSeedData(profile.uid)
      persistLocal()
      return profile
    } finally {
      isLoading.value = false
    }
  }

  async function register(
    fullName: string,
    email: string,
    password: string,
    phone = ''
  ): Promise<UserProfile> {
    isLoading.value = true
    const nuxtApp = useNuxtApp()
    try {
      if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.auth && nuxtApp.$firebase.db) {
        const cred = await createUserWithEmailAndPassword(
          nuxtApp.$firebase.auth,
          email.trim(),
          password
        )
        await updateProfile(cred.user, { displayName: fullName.trim() })
        const profile: UserProfile = {
          uid: cred.user.uid,
          fullName: fullName.trim(),
          email: cred.user.email || email.trim(),
          phone: phone.trim(),
          createdAt: new Date().toISOString()
        }
        await setDoc(doc(nuxtApp.$firebase.db, 'users', cred.user.uid), profile)
        user.value = profile
        return profile
      }

      const profile: UserProfile = {
        uid: `demo-${Date.now()}`,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        createdAt: new Date().toISOString(),
        isDemo: true
      }
      user.value = profile
      loadSeedData(profile.uid)
      persistLocal()
      return profile
    } finally {
      isLoading.value = false
    }
  }

  async function logout(): Promise<void> {
    const nuxtApp = useNuxtApp()
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.auth) {
      await signOut(nuxtApp.$firebase.auth)
    }
    user.value = null
    persistLocal()
  }

  async function sendPasswordReset(email: string): Promise<void> {
    const nuxtApp = useNuxtApp()
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.auth) {
      await sendPasswordResetEmail(nuxtApp.$firebase.auth, email.trim())
    }
  }

  async function updateUserProfile(payload: Pick<UserProfile, 'fullName' | 'phone'>): Promise<void> {
    if (!user.value) return
    user.value = {
      ...user.value,
      fullName: payload.fullName.trim(),
      phone: payload.phone.trim()
    }
    const nuxtApp = useNuxtApp()
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.db) {
      await setDoc(doc(nuxtApp.$firebase.db, 'users', user.value.uid), user.value, { merge: true })
    }
    persistLocal()
  }

  async function saveAddress(
    payload: Omit<Address, 'id' | 'userId'>,
    existingId?: string
  ): Promise<Address> {
    if (!user.value) throw new Error('Adres kaydetmek için giriş yapmalısınız.')
    const nuxtApp = useNuxtApp()

    if (payload.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: false }))
    }

    if (existingId) {
      const updated: Address = { ...payload, id: existingId, userId: user.value.uid }
      addresses.value = addresses.value.map((a) => (a.id === existingId ? updated : a))
      if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.db) {
        await setDoc(doc(nuxtApp.$firebase.db, 'addresses', existingId), updated, { merge: true })
      }
      persistLocal()
      return updated
    }

    let id = `addr-${Date.now()}`
    const data: Omit<Address, 'id'> = { ...payload, userId: user.value.uid }
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.db) {
      const refDoc = await addDoc(collection(nuxtApp.$firebase.db, 'addresses'), data)
      id = refDoc.id
    }
    const created: Address = { id, ...data }
    addresses.value.push(created)
    persistLocal()
    return created
  }

  async function deleteAddress(id: string): Promise<void> {
    addresses.value = addresses.value.filter((a) => a.id !== id)
    const nuxtApp = useNuxtApp()
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.db) {
      await deleteDoc(doc(nuxtApp.$firebase.db, 'addresses', id))
    }
    persistLocal()
  }

  async function createOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'userId' | 'createdAt'>): Promise<Order> {
    if (!user.value) throw new Error('Sipariş oluşturmak için giriş yapmalısınız.')
    const orderNumber = `KRN-${new Date().getFullYear()}-${String(1000 + orders.value.length + 1)}`
    const payload: Omit<Order, 'id'> = {
      ...orderData,
      orderNumber,
      userId: user.value.uid,
      createdAt: new Date().toISOString()
    }
    let id = `ord-${Date.now()}`
    const nuxtApp = useNuxtApp()
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.db) {
      const refDoc = await addDoc(collection(nuxtApp.$firebase.db, 'orders'), payload)
      id = refDoc.id
    }
    const created: Order = { id, ...payload }
    orders.value.unshift(created)
    persistLocal()
    return created
  }

  function getOrderById(id: string): Order | undefined {
    return orders.value.find((o) => o.id === id)
  }

  function getReviewsForProduct(productId: string): Review[] {
    return reviews.value
      .filter((r) => r.productId === productId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  const userReviews = computed(() =>
    user.value
      ? reviews.value
          .filter((r) => r.userId === user.value?.uid)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      : []
  )

  async function addReview(payload: {
    productId: string
    productName: string
    rating: number
    title: string
    comment: string
  }): Promise<Review> {
    if (!user.value) throw new Error('Yorum yazmak için giriş yapmalısınız.')
    const data: Omit<Review, 'id'> = {
      productId: payload.productId,
      productName: payload.productName,
      userId: user.value.uid,
      userName: user.value.fullName,
      rating: payload.rating,
      title: payload.title.trim(),
      comment: payload.comment.trim(),
      createdAt: new Date().toISOString(),
      verifiedPurchase: orders.value.some((o) =>
        o.items.some((item) => item.productId === payload.productId)
      )
    }
    let id = `rev-${Date.now()}`
    const nuxtApp = useNuxtApp()
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.db) {
      const refDoc = await addDoc(collection(nuxtApp.$firebase.db, 'reviews'), data)
      id = refDoc.id
    }
    const created: Review = { id, ...data }
    reviews.value.unshift(created)
    persistLocal()
    return created
  }

  async function deleteReview(id: string): Promise<void> {
    reviews.value = reviews.value.filter((r) => r.id !== id)
    const nuxtApp = useNuxtApp()
    if (nuxtApp.$firebase.isConfigured && nuxtApp.$firebase.db) {
      await deleteDoc(doc(nuxtApp.$firebase.db, 'reviews', id))
    }
    persistLocal()
  }

  return {
    user,
    addresses,
    orders,
    reviews,
    userReviews,
    isReady,
    isLoading,
    isAuthenticated,
    init,
    login,
    register,
    logout,
    sendPasswordReset,
    updateUserProfile,
    saveAddress,
    deleteAddress,
    createOrder,
    getOrderById,
    getReviewsForProduct,
    addReview,
    deleteReview
  }
})
