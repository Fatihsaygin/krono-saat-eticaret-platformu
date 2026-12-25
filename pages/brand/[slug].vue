<!--
  SAYFA (SSR + Dinamik Rota): Marka / Seri Sayfasi (pages/brand/[slug].vue)
  RENDER MODU: SSR (routeRules: '/brand/**' -> ssr: true)
  KULLANDIGI STORE: ui, catalog
  KULLANDIGI ORGANISM: FilterSidebar, ProductGrid
-->
<script setup lang="ts">
import type { ProductSortOption } from '~/types'
import type { FilterState } from '~/components/organisms/FilterSidebar.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const uiStore = useUiStore()
const catalogStore = useCatalogStore()
const { fetchBrandBySlug, fetchProducts } = useProducts()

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
  { label: 'En Yeniler', value: 'newest' }
]

const { data: brand, error: brandError } = await useAsyncData(
  () => `brand-${slug.value}`,
  async () => {
    await catalogStore.fetchCatalogMeta()
    return fetchBrandBySlug(slug.value)
  },
  { watch: [slug] }
)

if (brandError.value) {
  throw createError({ statusCode: 404, statusMessage: 'Marka serisi bulunamadı' })
}

const { data: listing, pending, error, refresh } = await useAsyncData(
  () => `brand-products-${slug.value}`,
  () =>
    fetchProducts({
      brand: slug.value,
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

function resetFilters(): void {
  filters.minPrice = ''
  filters.maxPrice = ''
  filters.strap = ''
  filters.waterResistance = ''
  filters.inStock = false
  sort.value = 'featured'
  page.value = 1
}

useSeoMeta({
  title: () => `${brand.value?.name || 'Seri'} Koleksiyonu`,
  description: () => brand.value?.description || 'KRONO Saat seri ürünleri.',
  ogTitle: () => `${brand.value?.name || 'Seri'} | KRONO Saat`
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb :items="[{ label: 'Seriler', to: '/brands' }, { label: brand?.name || slug }]" />

    <!-- Seri banner -->
    <div
      v-if="brand"
      class="mb-8 flex flex-col items-start justify-between gap-6 p-6 text-white sm:flex-row sm:items-center sm:p-10"
      :style="{ backgroundColor: brand.primaryColor }"
    >
      <div class="max-w-xl space-y-2">
        <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
          KRONO SERİSİ
        </p>
        <h1 class="text-3xl font-black tracking-wider sm:text-4xl">{{ brand.name }}</h1>
        <p class="text-sm font-semibold text-white/90">{{ brand.tagline }}</p>
        <p class="text-sm text-white/75">{{ brand.description }}</p>
      </div>
      <WatchIllustration
        :watch-style="brand.watchStyle"
        case-hex="#f8fafc"
        :dial-hex="brand.primaryColor"
        :accent-hex="brand.accentColor"
        strap-hex="#111827"
        :brand-label="brand.name"
        size-class="h-32 w-32 shrink-0"
      />
    </div>

    <div class="flex flex-col gap-6 lg:flex-row">
      <FilterSidebar v-model="filters" hide-brand-filter @reset="resetFilters" />

      <div class="min-w-0 flex-1">
        <div class="mb-4 flex items-center justify-between gap-3 border border-gray-200 bg-brand-surface px-3 py-2.5">
          <BaseButton variant="outline" size="sm" class="lg:hidden" @click="uiStore.openFilterDrawer()">
            <BaseIcon name="filter" :size="15" />
            <span>Filtrele</span>
          </BaseButton>
          <span class="text-xs font-semibold text-gray-600">
            {{ listing?.meta.total || 0 }} model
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
          :error="error ? 'Seri ürünleri yüklenemedi.' : null"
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
