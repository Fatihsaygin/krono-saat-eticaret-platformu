<!--
  ORGANISM #7: MiniCartDrawer (components/organisms/MiniCartDrawer.vue)
  Sagdan acilan canli mini sepet cekmecesi.
  KULLANDIGI STORE: cart (kalemler, tutarlar), ui (acik/kapali)
  KULLANDIGI COMPOSABLE: useCart
  KULLANDIGI ATOM/MOLECULE: BaseIcon, BasePrice, BaseButton, CartItemRow, EmptyState
  KULLANILDIGI TEMPLATE: layouts/default.vue, layouts/account.vue
-->
<script setup lang="ts">
const router = useRouter()
const cartStore = useCartStore()
const uiStore = useUiStore()
const { removeFromCart } = useCart()

function goToCart(): void {
  uiStore.closeMiniCart()
  router.push('/cart')
}

function goToCheckout(): void {
  uiStore.closeMiniCart()
  router.push('/checkout')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="uiStore.isMiniCartOpen"
        class="fixed inset-0 z-50 flex justify-end"
        role="dialog"
        aria-modal="true"
        aria-label="Mini sepet"
      >
        <div class="fixed inset-0 bg-black/50" @click="uiStore.closeMiniCart()" />
        <Transition name="slide-right" appear>
          <div class="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div class="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <h2 class="flex items-center gap-2 text-base font-bold text-brand-navy">
                <BaseIcon name="cart" :size="20" />
                <span>Sepetim ({{ cartStore.itemCount }})</span>
              </h2>
              <button
                type="button"
                class="p-1 text-gray-500 hover:text-brand-ink"
                aria-label="Sepeti kapat"
                @click="uiStore.closeMiniCart()"
              >
                <BaseIcon name="close" :size="20" />
              </button>
            </div>

            <!-- Ucretsiz kargo bar -->
            <div v-if="cartStore.items.length > 0" class="bg-brand-surface px-5 py-2.5 text-xs">
              <p v-if="cartStore.freeShippingRemaining > 0" class="text-gray-700">
                Ücretsiz kargo için
                <BasePrice :amount="cartStore.freeShippingRemaining" size="sm" tone="accent" />
                daha ürün ekleyin.
              </p>
              <p v-else class="font-semibold text-emerald-700">
                Siparişiniz ücretsiz kargo hakkı kazandı!
              </p>
            </div>

            <div class="flex-1 overflow-y-auto px-5">
              <EmptyState
                v-if="cartStore.items.length === 0"
                class="my-8"
                title="Sepetiniz boş"
                description="Koleksiyondaki saat ve hesap makinelerini inceleyerek sepetinize ekleyebilirsiniz."
                icon="cart"
                action-label="Alışverişe Başla"
                @action="uiStore.closeMiniCart()"
              />
              <div v-else>
                <CartItemRow
                  v-for="item in cartStore.items"
                  :key="item.key"
                  :item="item"
                  compact
                  @update-quantity="(k, q) => cartStore.updateQuantity(k, q)"
                  @remove="(k, n) => removeFromCart(k, n)"
                />
              </div>
            </div>

            <div v-if="cartStore.items.length > 0" class="border-t border-gray-200 bg-brand-surface p-5 space-y-3">
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600">Ara Toplam</span>
                <BasePrice :amount="cartStore.subtotal" size="md" />
              </div>
              <div v-if="cartStore.discountAmount > 0" class="flex items-center justify-between text-sm">
                <span class="text-emerald-700">İndirim ({{ cartStore.appliedCoupon?.code }})</span>
                <span class="font-semibold text-emerald-700">
                  -<BasePrice :amount="cartStore.discountAmount" size="sm" />
                </span>
              </div>
              <div class="flex items-center justify-between border-t border-gray-200 pt-2 text-base font-bold">
                <span>Tahmini Toplam</span>
                <BasePrice :amount="cartStore.total" size="lg" />
              </div>
              <div class="grid grid-cols-2 gap-2 pt-1">
                <BaseButton variant="outline" size="md" @click="goToCart">
                  Sepete Git
                </BaseButton>
                <BaseButton variant="primary" size="md" @click="goToCheckout">
                  Ödemeye Geç
                </BaseButton>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
