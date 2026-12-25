<!--
  ORGANISM #12: CheckoutSummary (components/organisms/CheckoutSummary.vue)
  Sepet ve odeme sayfalarindaki ortak fiyat + kupon ozet karti.
  KULLANDIGI STORE: cart
  KULLANDIGI COMPOSABLE: useCart
  KULLANDIGI ATOM/MOLECULE: BasePrice, BaseInput, BaseButton, BaseBadge, BaseDivider
  KULLANILDIGI SAYFALAR: pages/cart.vue, pages/checkout.vue
-->
<script setup lang="ts">
interface Props {
  showCoupon?: boolean
  showCheckoutCta?: boolean
}

withDefaults(defineProps<Props>(), {
  showCoupon: true,
  showCheckoutCta: false
})

const emit = defineEmits<{
  checkout: []
}>()

const cartStore = useCartStore()
const { applyCouponCode } = useCart()
const couponInput = ref('')

function onApplyCoupon(): void {
  if (applyCouponCode(couponInput.value)) {
    couponInput.value = ''
  }
}
</script>

<template>
  <aside class="border border-gray-200 bg-brand-surface p-5 space-y-4">
    <h2 class="text-base font-bold text-brand-navy">Sipariş Özeti</h2>

    <div class="space-y-2.5 text-sm">
      <div class="flex items-center justify-between">
        <span class="text-gray-600">Ürünler ({{ cartStore.itemCount }} adet)</span>
        <BasePrice :amount="cartStore.subtotal" size="sm" />
      </div>

      <div v-if="cartStore.discountAmount > 0" class="flex items-center justify-between text-emerald-700">
        <span class="flex items-center gap-1.5">
          <span>Kupon İndirimi</span>
          <BaseBadge variant="success">{{ cartStore.appliedCoupon?.code }}</BaseBadge>
        </span>
        <div class="flex items-center gap-2">
          <span class="font-semibold">-<BasePrice :amount="cartStore.discountAmount" size="sm" /></span>
          <button
            type="button"
            class="text-[11px] underline hover:text-emerald-900"
            @click="cartStore.removeCoupon()"
          >
            Kaldır
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <span class="text-gray-600">Kargo ({{ cartStore.selectedShipping.name }})</span>
        <span v-if="cartStore.shippingCost === 0" class="text-xs font-bold text-emerald-700">
          ÜCRETSİZ
        </span>
        <BasePrice v-else :amount="cartStore.shippingCost" size="sm" />
      </div>
    </div>

    <div v-if="showCoupon" class="border-t border-gray-200 pt-4">
      <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Kupon Kodu
      </p>
      <form class="flex gap-2" @submit.prevent="onApplyCoupon">
        <BaseInput v-model="couponInput" placeholder="KRONO10, RETRO15..." />
        <BaseButton type="submit" variant="secondary" size="sm">
          Uygula
        </BaseButton>
      </form>
    </div>

    <BaseDivider />

    <div class="flex items-center justify-between">
      <span class="text-base font-bold text-brand-navy">Genel Toplam</span>
      <BasePrice :amount="cartStore.total" size="xl" />
    </div>

    <p v-if="cartStore.freeShippingRemaining > 0" class="text-xs text-gray-500">
      Standart kargoda ücretsiz teslimat için
      <BasePrice :amount="cartStore.freeShippingRemaining" size="sm" tone="accent" />
      kaldı.
    </p>

    <BaseButton
      v-if="showCheckoutCta"
      variant="primary"
      size="lg"
      block
      :disabled="cartStore.items.length === 0"
      @click="emit('checkout')"
    >
      Alışverişi Tamamla
    </BaseButton>
  </aside>
</template>
