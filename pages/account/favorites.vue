<!--
  SAYFA (CSR): Favorilerim (pages/account/favorites.vue)
  TEMPLATE: layouts/account.vue
-->
<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({
  layout: 'account'
})

const favoritesStore = useFavoritesStore()
const { fetchProductById } = useProducts()
const router = useRouter()

const products = ref<Product[]>([])
const loading = ref(false)

async function loadFavorites(): Promise<void> {
  if (favoritesStore.productIds.length === 0) {
    products.value = []
    return
  }
  loading.value = true
  try {
    const results = await Promise.allSettled(
      favoritesStore.productIds.map((id) => fetchProductById(id))
    )
    products.value = results
      .filter((r): r is PromiseFulfilledResult<Product> => r.status === 'fulfilled')
      .map((r) => r.value)
  } finally {
    loading.value = false
  }
}

watch(
  () => [...favoritesStore.productIds],
  () => {
    void loadFavorites()
  },
  { immediate: true }
)

useSeoMeta({ title: 'Favorilerim' })
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
      <div>
        <h1 class="text-2xl font-black text-brand-navy">Favorilerim ({{ favoritesStore.count }})</h1>
        <p class="mt-1 text-xs text-gray-500">Kaydettiğiniz modeller burada listelenir.</p>
      </div>
      <button
        v-if="favoritesStore.count > 0"
        type="button"
        class="text-xs font-semibold text-red-600 hover:underline"
        @click="favoritesStore.clearFavorites()"
      >
        Tümünü Temizle
      </button>
    </div>

    <EmptyState
      v-if="!loading && products.length === 0"
      title="Favori listeniz boş"
      description="Ürün kartlarındaki kalp ikonuna tıklayarak modelleri favorilerinize ekleyebilirsiniz."
      icon="heart"
      action-label="Ürünleri Keşfet"
      @action="router.push('/search')"
    />

    <ProductGrid v-else :products="products" :loading="loading" :columns="3" />
  </div>
</template>
