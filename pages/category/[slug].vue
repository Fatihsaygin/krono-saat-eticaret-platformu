<!--
  ============================================================================
  SAYFA (SSR + Dinamik Rota): Kategori Listeleme (pages/category/[slug].vue)
  ----------------------------------------------------------------------------
  RENDER MODU: SSR (routeRules: '/category/**' -> ssr: true)
  TEMPLATE: layouts/default.vue
  KULLANDIGI STORE: ui (mobil filtre cekmecesi), catalog
  KULLANDIGI COMPOSABLE: useProducts
  KULLANDIGI ORGANISM: FilterSidebar, ProductGrid
  KULLANDIGI MOLECULE: Breadcrumb, PaginationControl
  ============================================================================
-->
<script setup lang="ts">
import type { ProductSortOption } from '~/types'
import type { FilterState } from '~/components/organisms/FilterSidebar.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const uiStore = useUiStore()
const catalogStore = useCatalogStore()
const { fetchCategoryBySlug, fetchProducts } = useProducts()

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
  { label: 'En Yeniler', value: 'newest' },
  { label: 'İndirim Oranı', value: 'discount-desc' }
]

const { data: category, error: categoryError } = await useAsyncData(
  () => `category-${slug.value}`,
  async () => {
    await catalogStore.fetchCatalogMeta()
    return fetchCategoryBySlug(slug.value)
  },
  { watch: [slug] }
)

if (categoryError.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı' })
}

const { data: listing, pending, error, refresh } = await useAsyncData(
  () => `category-products-${slug.value}`,
  () =>
    fetchProducts({
      category: slug.value,
      brand: filters.brands.join(',') || undefined,
      minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      strap: filters.strap || undefined,
      waterResistance: filters.waterResistance || undefined,
      inStock: filters.inStock || undefined,
      sort: sort.value,
      page: page.value,
      limit: 12
    }),
  { watch: [slug, sort, page, filters] }
)

watch(
  () => [filters.brands.join(','), filters.minPrice, filters.maxPrice, filters.strap, filters.waterResistance, filters.inStock, sort.value],
  () => {
    page.value = 1
  }
)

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
  title: () => category.value?.name || 'Kategori',
  description: () => category.value?.description || 'KRONO Saat kategori ürünleri.',
  ogTitle: () => `${category.value?.name || 'Kategori'} | KRONO Saat`
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb :items="[{ label: category?.name || slug }]" />

    <div class="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-5">
      <div>
        <h1 class="text-2xl font-black text-brand-navy sm:text-3xl">
          {{ category?.name }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">{{ category?.description }}</p>
      </div>
      <p class="text-xs font-semibold text-gray-500">
        {{ listing?.meta.total || 0 }} ürün listeleniyor
      </p>
    </div>

    <div class="flex flex-col gap-6 lg:flex-row">
      <FilterSidebar
        v-model="filters"
        @reset="resetFilters"
      />

      <div class="min-w-0 flex-1">
        <!-- Ust arac cubugu -->
        <div class="mb-4 flex items-center justify-between gap-3 border border-gray-200 bg-brand-surface px-3 py-2.5">
          <BaseButton variant="outline" size="sm" class="lg:hidden" @click="uiStore.openFilterDrawer()">
            <BaseIcon name="filter" :size="15" />
            <span>Filtrele</span>
          </BaseButton>
          <span class="hidden text-xs text-gray-600 lg:inline">
            Sayfa {{ listing?.meta.page || 1 }} / {{ listing?.meta.totalPages || 1 }}
          </span>
          <div class="ml-auto flex items-center gap-2">
            <label for="cat-sort" class="hidden text-xs font-semibold text-gray-600 sm:inline">
              Sırala:
            </label>
            <BaseSelect
              id="cat-sort"
              :model-value="sort"
              :options="sortOptions"
              class="!w-48 !py-1.5 text-xs"
              @update:model-value="sort = $event as ProductSortOption"
            />
          </div>
        </div>

        <ProductGrid
          :products="listing?.items || []"
          :loading="pending"
          :error="error ? 'Ürünler yüklenirken bir hata oluştu.' : null"
          :columns="3"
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
