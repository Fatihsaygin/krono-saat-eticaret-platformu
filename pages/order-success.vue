<!--
  SAYFA (CSR): Siparis Onayi (pages/order-success.vue)
-->
<script setup lang="ts">
const route = useRoute()
const orderId = computed(() => String(route.query.orderId || ''))
const orderNumber = computed(() => String(route.query.no || 'KRN-2026-ONAY'))

useSeoMeta({
  title: 'Siparişiniz Alındı'
})
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
    <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
      <BaseIcon name="check" :size="32" />
    </div>
    <h1 class="mt-6 text-3xl font-black text-brand-navy">
      Siparişiniz Başarıyla Alındı!
    </h1>
    <p class="mt-3 text-sm text-gray-600">
      Teşekkür ederiz. Siparişiniz hazırlanma aşamasına alınmıştır (eğitim amaçlı simülasyon).
    </p>

    <div class="mt-6 inline-block border border-gray-200 bg-brand-surface px-6 py-4">
      <p class="text-xs font-semibold uppercase tracking-wider text-gray-500">Sipariş Numarası</p>
      <p class="mt-1 text-xl font-black tracking-wider text-brand-navy">{{ orderNumber }}</p>
    </div>

    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <NuxtLink :to="orderId ? `/account/orders/${orderId}` : '/account/orders'">
        <BaseButton variant="primary" size="lg">
          Sipariş Detayını Gör
        </BaseButton>
      </NuxtLink>
      <NuxtLink to="/">
        <BaseButton variant="outline" size="lg">
          Ana Sayfaya Dön
        </BaseButton>
      </NuxtLink>
    </div>
  </div>
</template>
