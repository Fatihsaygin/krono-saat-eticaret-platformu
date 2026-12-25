<!--
  SAYFA (CSR): Sepet (pages/cart.vue)
  RENDER MODU: CSR (routeRules: '/cart' -> ssr: false)
  TEMPLATE: layouts/default.vue
  KULLANDIGI STORE: cart, auth, ui
  KULLANDIGI COMPOSABLE: useCart
  KULLANDIGI ORGANISM: CheckoutSummary
  KULLANDIGI MOLECULE: Breadcrumb, CartItemRow, EmptyState
-->
<script setup lang="ts">
const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const uiStore = useUiStore()
const { removeFromCart } = useCart()

function proceedToCheckout(): void {
  if (!authStore.isAuthenticated) {
    uiStore.pushToast('info', 'Giriş yapın', 'Ödeme adımına devam etmek için lütfen giriş yapın.')
    router.push({ path: '/login', query: { redirect: '/checkout' } })
    return
  }
  router.push('/checkout')
}

useSeoMeta({
  title: 'Sepetim',
  description: 'KRONO Saat alışveriş sepeti.'
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb :items="[{ label: 'Sepetim' }]" />

    <div class="mb-6 flex items-end justify-between border-b border-gray-200 pb-4">
      <h1 class="text-2xl font-black text-brand-navy sm:text-3xl">
        Sepetim ({{ cartStore.itemCount }})
      </h1>
      <button
        v-if="cartStore.items.length > 0"
        type="button"
        class="text-xs font-semibold text-red-600 hover:underline"
        @click="cartStore.clearCart()"
      >
        Sepeti Boşalt
      </button>
    </div>

    <EmptyState
      v-if="cartStore.items.length === 0"
      title="Sepetinizde henüz ürün yok"
      description="Beğendiğiniz saat ve hesap makinelerini ekleyerek alışverişe başlayabilirsiniz."
      icon="cart"
      action-label="Ürünleri Keşfet"
      @action="router.push('/search')"
    />

    <div v-else class="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div class="lg:col-span-8">
        <div class="border border-gray-200 bg-white px-5">
          <CartItemRow
            v-for="item in cartStore.items"
            :key="item.key"
            :item="item"
            @update-quantity="(k, q) => cartStore.updateQuantity(k, q)"
            @remove="(k, n) => removeFromCart(k, n)"
          />
        </div>
        <div class="mt-4">
          <NuxtLink to="/search" class="text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline">
            ← Alışverişe Devam Et
          </NuxtLink>
        </div>
      </div>

      <div class="lg:col-span-4">
        <CheckoutSummary show-coupon show-checkout-cta @checkout="proceedToCheckout" />
      </div>
    </div>
  </div>
</template>
