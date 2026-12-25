<!--
  SAYFA (CSR + Protected + Dinamik Rota): Siparis Detayi (pages/account/orders/[id].vue)
  TEMPLATE: layouts/account.vue | MIDDLEWARE: auth
-->
<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const route = useRoute()
const authStore = useAuthStore()
const orderId = computed(() => String(route.params.id || ''))
const order = computed(() => authStore.getOrderById(orderId.value))

useSeoMeta({ title: 'Sipariş Detayı' })
</script>

<template>
  <div class="space-y-6">
    <NuxtLink to="/account/orders" class="text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline">
      ← Siparişlerime Dön
    </NuxtLink>

    <EmptyState
      v-if="!order"
      title="Sipariş bulunamadı"
      description="İstenen sipariş kaydı hesabınızda bulunamadı."
      icon="package"
    />

    <template v-else>
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h1 class="text-2xl font-black text-brand-navy">{{ order.orderNumber }}</h1>
          <p class="mt-1 text-xs text-gray-500">Sipariş Tarihi: {{ formatDate(order.createdAt) }}</p>
        </div>
        <BaseBadge :variant="formatOrderStatus(order.status).variant === 'danger' ? 'danger' : formatOrderStatus(order.status).variant" size="sm">
          {{ formatOrderStatus(order.status).label }}
        </BaseBadge>
      </div>

      <!-- Urunler -->
      <div class="border border-gray-200">
        <div
          v-for="item in order.items"
          :key="`${item.productId}-${item.colorName}`"
          class="flex items-center justify-between gap-4 border-b border-gray-100 p-4 last:border-b-0"
        >
          <div class="flex items-center gap-4">
            <div class="flex h-16 w-16 items-center justify-center bg-brand-surface">
              <WatchIllustration
                :watch-style="item.watchStyle"
                :case-hex="item.colorHex"
                :dial-hex="item.dialHex"
                :accent-hex="item.accentHex"
                :strap-hex="item.strapHex"
                :brand-label="item.brandName"
                size-class="h-14 w-14"
              />
            </div>
            <div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-brand-blue">{{ item.brandName }}</p>
              <NuxtLink :to="`/product/${item.productId}`" class="text-sm font-semibold text-brand-ink hover:text-brand-blue">
                {{ item.name }}
              </NuxtLink>
              <p class="text-xs text-gray-500">{{ item.colorName }} · {{ item.quantity }} adet</p>
            </div>
          </div>
          <BasePrice :amount="item.unitPrice * item.quantity" size="md" />
        </div>
      </div>

      <!-- Alt ozet -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div class="border border-gray-200 bg-brand-surface p-5 space-y-1.5 text-sm">
          <h2 class="text-xs font-bold uppercase tracking-wider text-brand-navy">Teslimat Adresi</h2>
          <p class="font-semibold text-brand-ink">{{ order.address.title }} — {{ order.address.recipientName }}</p>
          <p class="text-xs text-gray-600">{{ order.address.fullAddress }}</p>
          <p class="text-xs text-gray-500">{{ order.address.district }} / {{ order.address.city }} · {{ order.address.phone }}</p>
          <p class="pt-2 text-xs text-gray-500">Kargo: <strong>{{ order.shippingMethod }}</strong></p>
        </div>

        <div class="border border-gray-200 bg-brand-surface p-5 space-y-2 text-sm">
          <h2 class="text-xs font-bold uppercase tracking-wider text-brand-navy">Ödeme Özeti</h2>
          <div class="flex justify-between">
            <span class="text-gray-600">Ara Toplam</span>
            <BasePrice :amount="order.subtotal" size="sm" />
          </div>
          <div v-if="order.discountAmount > 0" class="flex justify-between text-emerald-700">
            <span>İndirim ({{ order.couponCode }})</span>
            <span>-<BasePrice :amount="order.discountAmount" size="sm" /></span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Kargo</span>
            <span v-if="order.shippingCost === 0" class="text-xs font-bold text-emerald-700">ÜCRETSİZ</span>
            <BasePrice v-else :amount="order.shippingCost" size="sm" />
          </div>
          <BaseDivider />
          <div class="flex justify-between font-bold">
            <span>Genel Toplam</span>
            <BasePrice :amount="order.total" size="lg" />
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
