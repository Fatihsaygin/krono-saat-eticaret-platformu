<!--
  SAYFA (CSR + Protected): Adreslerim (pages/account/addresses.vue)
  TEMPLATE: layouts/account.vue | MIDDLEWARE: auth
-->
<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const authStore = useAuthStore()
const uiStore = useUiStore()
const { removeUserAddress } = useAuth()

useSeoMeta({ title: 'Adreslerim' })
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
      <div>
        <h1 class="text-2xl font-black text-brand-navy">Adreslerim</h1>
        <p class="mt-1 text-xs text-gray-500">Teslimat ve fatura adreslerinizi yönetin.</p>
      </div>
      <BaseButton variant="primary" size="sm" @click="uiStore.openAddressModal()">
        + Yeni Adres Ekle
      </BaseButton>
    </div>

    <EmptyState
      v-if="authStore.addresses.length === 0"
      title="Kayıtlı adres bulunamadı"
      description="Hızlı ödeme için bir teslimat adresi ekleyebilirsiniz."
      icon="map-pin"
      action-label="Adres Ekle"
      @action="uiStore.openAddressModal()"
    />

    <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <article
        v-for="addr in authStore.addresses"
        :key="addr.id"
        class="flex flex-col justify-between border border-gray-200 bg-brand-surface p-5 space-y-3"
      >
        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold text-brand-navy">{{ addr.title }}</h2>
            <BaseBadge v-if="addr.isDefault" variant="primary">Varsayılan</BaseBadge>
          </div>
          <p class="text-xs font-semibold text-brand-ink">{{ addr.recipientName }}</p>
          <p class="text-xs text-gray-600">{{ addr.fullAddress }}</p>
          <p class="text-xs text-gray-500">{{ addr.district }} / {{ addr.city }} {{ addr.postalCode }}</p>
          <p class="text-xs text-gray-500">{{ addr.phone }}</p>
        </div>

        <div class="flex gap-2 border-t border-gray-200 pt-3">
          <BaseButton variant="outline" size="sm" @click="uiStore.openAddressModal(addr)">
            <BaseIcon name="edit" :size="14" />
            <span>Düzenle</span>
          </BaseButton>
          <BaseButton variant="ghost" size="sm" class="text-red-600" @click="removeUserAddress(addr.id)">
            <BaseIcon name="trash" :size="14" />
            <span>Sil</span>
          </BaseButton>
        </div>
      </article>
    </div>
  </div>
</template>
