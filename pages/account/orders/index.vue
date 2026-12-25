<!--
  SAYFA (CSR + Protected): Siparislerim Listesi (pages/account/orders/index.vue)
  TEMPLATE: layouts/account.vue | MIDDLEWARE: auth
-->
<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const authStore = useAuthStore()
const router = useRouter()

useSeoMeta({ title: 'Siparişlerim' })
</script>

<template>
  <div class="space-y-6">
    <div class="border-b border-gray-200 pb-4">
      <h1 class="text-2xl font-black text-brand-navy">Siparişlerim</h1>
      <p class="mt-1 text-xs text-gray-500">Geçmiş ve aktif tüm siparişlerinizin listesi.</p>
    </div>

    <EmptyState
      v-if="authStore.orders.length === 0"
      title="Henüz siparişiniz yok"
      description="Beğendiğiniz saatleri sepete ekleyerek ilk siparişinizi oluşturabilirsiniz."
      icon="package"
      action-label="Alışverişe Başla"
      @action="router.push('/search')"
    />

    <div v-else class="space-y-4">
      <article
        v-for="order in authStore.orders"
        :key="order.id"
        class="border border-gray-200 bg-white p-5 transition-colors hover:border-brand-navy"
      >
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
          <div>
            <p class="text-sm font-bold text-brand-navy">{{ order.orderNumber }}</p>
            <p class="text-xs text-gray-500">{{ formatDate(order.createdAt) }}</p>
          </div>
          <div class="flex items-center gap-3">
            <BaseBadge :variant="formatOrderStatus(order.status).variant === 'danger' ? 'danger' : formatOrderStatus(order.status).variant">
              {{ formatOrderStatus(order.status).label }}
            </BaseBadge>
            <BasePrice :amount="order.total" size="lg" />
          </div>
        </div>

        <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-2">
            <div
              v-for="item in order.items.slice(0, 3)"
              :key="item.productId"
              class="flex h-14 w-14 items-center justify-center border border-gray-100 bg-brand-surface"
            >
              <WatchIllustration
                :watch-style="item.watchStyle"
                :case-hex="item.colorHex"
                :dial-hex="item.dialHex"
                :accent-hex="item.accentHex"
                :strap-hex="item.strapHex"
                :brand-label="item.brandName"
                size-class="h-12 w-12"
              />
            </div>
            <span class="text-xs text-gray-600">{{ order.items.length }} ürün kalemi</span>
          </div>

          <NuxtLink :to="`/account/orders/${order.id}`">
            <BaseButton variant="outline" size="sm">Detayı Gör →</BaseButton>
          </NuxtLink>
        </div>
      </article>
    </div>
  </div>
</template>
