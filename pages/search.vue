<!--
  SAYFA (SSR): Arama Sonuclari (pages/search.vue)
  RENDER MODU: SSR (routeRules: '/search' -> ssr: true)
  KULLANDIGI STORE: ui, catalog
  KULLANDIGI ORGANISM: FilterSidebar, ProductGrid
-->
<script setup lang="ts">
import type { ProductSortOption } from '~/types'
import type { FilterState } from '~/components/organisms/FilterSidebar.vue'

const route = useRoute()
const router = useRouter()
const uiStore = useUiStore()
const catalogStore = useCatalogStore()
const { fetchProducts } = useProducts()

const queryText = ref(String(route.query.q || ''))
const filters = reactive<FilterState>({
  brands: [],
  minPrice: '',
  maxPrice: '',
  strap: '',
  waterResistance: '',
  inStock: false
})
const sort = ref<ProductSortOption>('featured')
const page = ref(1)

const sortOptions = [
  { label: 'Öne Çıkanlar', value: 'featured' },
  { label: 'Fiyat: Artan', value: 'price-asc' },
  { label: 'Fiyat: Azalan', value: 'price-desc' },
  { label: 'Puan: Yüksekten Düşüğe', value: 'rating-desc' },
  { label: 'İndirim Oranı', value: 'discount-desc' }
]

watch(
  () => route.query.q,
  (next) => {
    queryText.value = String(next || '')
    page.value = 1
  }
)

const { data: listing, pending, error, refresh } = await useAsyncData(
  () => `search-${queryText.value}`,
  async () => {
    await catalogStore.fetchCatalogMeta()
    return fetchProducts({
      search: queryText.value || undefined,
      brand: filters.brands.join(',') || undefined,
      minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      strap: filters.strap || undefined,
      waterResistance: filters.waterResistance || undefined,
      inStock: filters.inStock || undefined,
      sort: sort.value,
      page: page.value,
      limit: 12
    })
  },
  { watch: [queryText, sort, page, filters] }
)

function onSubmitSearch(q: string): void {
  router.replace({ path: '/search', query: q ? { q } : undefined })
}

function resetFilters(): void {
  filters.brands = []
  filters.minPrice = ''
  filters.maxPrice = ''
  filters.strap = ''
  filters.waterResistance = ''
  filters.inStock = false
  sort.value = 'featured'
  page.value = 1
}

useSeoMeta({
  title: () => (queryText.value ? `"${queryText.value}" Arama Sonuçları` : 'Tüm Ürünler'),
  description: 'KRONO Saat kataloğunda arama yapın, filtreleyin ve sıralayın.'
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb :items="[{ label: queryText ? `Arama: ${queryText}` : 'Tüm Ürünler' }]" />

    <div class="mb-6 flex flex-col justify-between gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-end">
      <div>
        <h1 class="text-2xl font-black text-brand-navy sm:text-3xl">
          {{ queryText ? `“${queryText}” için sonuçlar` : 'Tüm Ürün Kataloğu' }}
        </h1>
        <p class="mt-1 text-xs font-semibold text-gray-500">
          {{ listing?.meta.total || 0 }} ürün bulundu
        </p>
      </div>
      <div class="w-full sm:max-w-sm">
        <SearchBar v-model="queryText" placeholder="Yeni arama yap..." @submit="onSubmitSearch" />
      </div>
    </div>

    <div class="flex flex-col gap-6 lg:flex-row">
      <FilterSidebar v-model="filters" @reset="resetFilters" />

      <div class="min-w-0 flex-1">
        <div class="mb-4 flex items-center justify-between gap-3 border border-gray-200 bg-brand-surface px-3 py-2.5">
          <BaseButton variant="outline" size="sm" class="lg:hidden" @click="uiStore.openFilterDrawer()">
            <BaseIcon name="filter" :size="15" />
            <span>Filtrele</span>
          </BaseButton>
          <span class="hidden text-xs text-gray-600 lg:inline">
            Sayfa {{ listing?.meta.page || 1 }} / {{ listing?.meta.totalPages || 1 }}
          </span>
          <BaseSelect
            :model-value="sort"
            :options="sortOptions"
            class="!w-48 !py-1.5 text-xs"
            @update:model-value="sort = $event as ProductSortOption"
          />
        </div>

        <ProductGrid
          :products="listing?.items || []"
          :loading="pending"
          :error="error ? 'Arama sonuçları yüklenemedi.' : null"
          :columns="3"
          empty-title="Eşleşen ürün bulunamadı"
          empty-description="Farklı bir anahtar kelime deneyebilir veya filtreleri temizleyebilirsiniz."
          @retry="() => refresh()"
          @reset-filters="resetFilters"
        />

        <PaginationControl
          v-if="listing?.meta"
          v-model:page="page"
          :total-pages="listing.meta.totalPages"
        />
      </div>
    </div>
  </div>
</template>
