<!--
  ============================================================================
  SAYFA (SSR + Dinamik Rota): Urun Detay (pages/product/[id].vue)
  ----------------------------------------------------------------------------
  RENDER MODU: SSR (routeRules: '/product/**' -> ssr: true)
  TEMPLATE: layouts/default.vue
  KULLANDIGI STORE: favorites
  KULLANDIGI COMPOSABLE: useProducts, useCart, useToast
  KULLANDIGI ORGANISM: ReviewSection, ProductGrid
  KULLANDIGI MOLECULE: Breadcrumb, ProductPrice, RatingSummary,
                       VariantSelector, QuantitySelector, ProductSpecRow
  ============================================================================
-->
<script setup lang="ts">
import type { ProductVariant } from '~/types'

const route = useRoute()
const productId = computed(() => String(route.params.id || ''))
const favoritesStore = useFavoritesStore()
const { fetchProductById, fetchRelatedProducts } = useProducts()
const { addToCart } = useCart()
const toast = useToast()

const { data, error } = await useAsyncData(
  () => `product-detail-${productId.value}`,
  async () => {
    const [product, related] = await Promise.all([
      fetchProductById(productId.value),
      fetchRelatedProducts(productId.value, 4)
    ])
    return { product, related }
  },
  { watch: [productId] }
)

if (error.value || !data.value?.product) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı' })
}

const product = computed(() => data.value!.product)
const related = computed(() => data.value!.related)

const selectedVariantId = ref(product.value.variants[0]?.id || '')
const quantity = ref(1)

watch(product, (next) => {
  selectedVariantId.value = next.variants[0]?.id || ''
  quantity.value = 1
})

const activeVariant = computed<ProductVariant>(
  () =>
    product.value.variants.find((v) => v.id === selectedVariantId.value) ||
    product.value.variants[0]
)

const displayPrice = computed(() => product.value.price + activeVariant.value.priceDelta)
const isFav = computed(() => favoritesStore.isFavorite(product.value.id))

function onAddToCart(): void {
  addToCart(product.value, activeVariant.value, quantity.value, true)
}

function onToggleFavorite(): void {
  const added = favoritesStore.toggleFavorite(product.value.id)
  toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı', product.value.name)
}

useSeoMeta({
  title: () => product.value.name,
  description: () => product.value.shortDescription,
  ogTitle: () => `${product.value.name} | KRONO Saat`,
  ogDescription: () => product.value.shortDescription
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb
      :items="[
        { label: product.categoryName, to: `/category/${product.categorySlug}` },
        { label: product.brandName, to: `/brand/${product.brandSlug}` },
        { label: product.name }
      ]"
    />

    <!-- Ana urun vitrini -->
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <!-- Sol galeri -->
      <div class="lg:col-span-6 space-y-3">
        <div class="relative flex aspect-square items-center justify-center border border-gray-200 bg-brand-surface p-8">
          <div class="absolute left-4 top-4 flex flex-col gap-1.5">
            <BaseBadge v-if="product.isNew" variant="dark" size="sm">Yeni Model</BaseBadge>
            <BaseBadge v-if="product.discountPercent" variant="danger" size="sm">
              -%{{ product.discountPercent }} İndirim
            </BaseBadge>
          </div>
          <WatchIllustration
            :watch-style="product.watchStyle"
            :case-hex="activeVariant.colorHex"
            :dial-hex="activeVariant.dialHex"
            :accent-hex="activeVariant.accentHex"
            :strap-hex="activeVariant.strapHex"
            :brand-label="product.brandName"
            size-class="h-72 w-72 sm:h-96 sm:w-96"
          />
        </div>

        <!-- Varyant kucuk onizlemeleri -->
        <div class="grid grid-cols-3 gap-3">
          <button
            v-for="v in product.variants"
            :key="v.id"
            type="button"
            :class="[
              'flex flex-col items-center gap-1 border bg-brand-surface p-3 transition-colors',
              v.id === activeVariant.id ? 'border-brand-navy ring-1 ring-brand-navy' : 'border-gray-200 hover:border-gray-400'
            ]"
            @click="selectedVariantId = v.id"
          >
            <WatchIllustration
              :watch-style="product.watchStyle"
              :case-hex="v.colorHex"
              :dial-hex="v.dialHex"
              :accent-hex="v.accentHex"
              :strap-hex="v.strapHex"
              :brand-label="product.brandName"
              size-class="h-16 w-16"
            />
            <span class="text-[11px] font-medium text-gray-700">{{ v.colorName }}</span>
          </button>
        </div>
      </div>

      <!-- Sag urun bilgileri -->
      <div class="lg:col-span-6 space-y-6">
        <div class="space-y-2 border-b border-gray-200 pb-5">
          <div class="flex items-center gap-2">
            <NuxtLink :to="`/brand/${product.brandSlug}`">
              <BaseBadge variant="primary" size="sm">{{ product.brandName }}</BaseBadge>
            </NuxtLink>
            <span class="text-xs font-medium text-gray-400">Model Kodu: {{ product.sku }}</span>
          </div>
          <h1 class="text-2xl font-black text-brand-navy sm:text-3xl">
            {{ product.name }}
          </h1>
          <RatingSummary :rating="product.rating" :count="product.reviewCount" :size="16" />
        </div>

        <ProductPrice
          :price="displayPrice"
          :original-price="
            product.originalPrice
              ? product.originalPrice + activeVariant.priceDelta
              : undefined
          "
          :discount-percent="product.discountPercent"
          size="xl"
        />

        <p class="text-sm leading-relaxed text-gray-600">
          {{ product.description }}
        </p>

        <VariantSelector
          :variants="product.variants"
          :selected-id="activeVariant.id"
          @select="selectedVariantId = $event.id"
        />

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <QuantitySelector
            v-model="quantity"
            :max="Math.max(1, activeVariant.stock)"
          />
          <BaseButton
            variant="primary"
            size="lg"
            class="flex-1 min-w-[180px]"
            :disabled="activeVariant.stock <= 0"
            @click="onAddToCart"
          >
            <BaseIcon name="cart" :size="18" />
            <span>{{ activeVariant.stock > 0 ? 'Sepete Ekle' : 'Stokta Yok' }}</span>
          </BaseButton>
          <button
            type="button"
            class="flex h-12 w-12 items-center justify-center border border-gray-300 text-gray-600 hover:border-brand-accent hover:text-brand-accent"
            :aria-label="isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
            @click="onToggleFavorite"
          >
            <BaseIcon name="heart" :size="20" :filled="isFav" :class="isFav ? 'text-brand-accent' : ''" />
          </button>
        </div>

        <div class="grid grid-cols-1 gap-3 border border-gray-200 bg-brand-surface p-4 text-xs sm:grid-cols-3">
          <div class="flex items-center gap-2">
            <BaseIcon name="truck" :size="18" class="text-brand-blue" />
            <span>Ücretsiz kargo fırsatı</span>
          </div>
          <div class="flex items-center gap-2">
            <BaseIcon name="shield" :size="18" class="text-brand-blue" />
            <span>2 yıl resmi garanti</span>
          </div>
          <div class="flex items-center gap-2">
            <BaseIcon name="refresh" :size="18" class="text-brand-blue" />
            <span>14 gün kolay iade</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Teknik ozellikler -->
    <section class="mt-14" aria-labelledby="specs-heading">
      <h2 id="specs-heading" class="mb-4 text-xl font-bold text-brand-navy">
        Teknik Özellikler
      </h2>
      <dl class="overflow-hidden border border-gray-200">
        <ProductSpecRow
          v-for="(spec, idx) in product.specs"
          :key="spec.label"
          :label="spec.label"
          :value="spec.value"
          :striped="idx % 2 === 1"
        />
      </dl>
    </section>

    <!-- Yorumlar -->
    <div class="mt-14">
      <ReviewSection
        :product-id="product.id"
        :product-name="product.name"
        :average-rating="product.rating"
        :base-review-count="product.reviewCount"
      />
    </div>

    <!-- Benzer urunler -->
    <section v-if="related.length > 0" class="mt-16" aria-labelledby="related-heading">
      <h2 id="related-heading" class="mb-6 text-xl font-bold text-brand-navy">
        Benzer Modeller
      </h2>
      <ProductGrid :products="related" :columns="4" />
    </section>
  </div>
</template>
