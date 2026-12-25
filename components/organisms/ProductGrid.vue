<!--
  ORGANISM #5: ProductGrid (components/organisms/ProductGrid.vue)
  KULLANDIGI ATOM/MOLECULE: BaseSkeleton, EmptyState, ErrorState
  KULLANDIGI ORGANISM: ProductCard
  KULLANILDIGI SAYFALAR: Ana sayfa, kategori, marka, kampanya, arama, favoriler
-->
<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  products: Product[]
  loading?: boolean
  error?: string | null
  skeletonCount?: number
  emptyTitle?: string
  emptyDescription?: string
  columns?: 3 | 4
}

withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  skeletonCount: 8,
  emptyTitle: 'Ürün bulunamadı',
  emptyDescription: 'Seçili filtrelere uygun ürün bulunamadı. Filtreleri temizleyip tekrar deneyebilirsiniz.',
  columns: 4
})

const emit = defineEmits<{
  retry: []
  resetFilters: []
}>()
</script>

<template>
  <div>
    <!-- Hata durumu -->
    <ErrorState
      v-if="error && !loading"
      :message="error"
      @retry="emit('retry')"
    />

    <!-- Yukleme skeleton durumu -->
    <div
      v-else-if="loading"
      :class="[
        'grid grid-cols-1 gap-4 sm:grid-cols-2',
        columns === 4 ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3'
      ]"
    >
      <div
        v-for="idx in skeletonCount"
        :key="idx"
        class="border border-gray-200 bg-white p-4 space-y-3"
      >
        <BaseSkeleton height="12rem" />
        <BaseSkeleton height="0.75rem" width="40%" />
        <BaseSkeleton height="1rem" width="90%" />
        <BaseSkeleton height="0.875rem" width="55%" />
        <BaseSkeleton height="2.25rem" />
      </div>
    </div>

    <!-- Bos durum -->
    <EmptyState
      v-else-if="products.length === 0"
      :title="emptyTitle"
      :description="emptyDescription"
      icon="search"
      action-label="Filtreleri Temizle"
      @action="emit('resetFilters')"
    />

    <!-- Urun listesi -->
    <div
      v-else
      :class="[
        'grid grid-cols-1 gap-4 sm:grid-cols-2',
        columns === 4 ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3'
      ]"
    >
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>
