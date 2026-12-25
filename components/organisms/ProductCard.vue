<!--
  ============================================================================
  ORGANISM #4: ProductCard (components/organisms/ProductCard.vue)
  ----------------------------------------------------------------------------
  KULLANDIGI STORE'LAR: favorites (favori toggle), ui (hizli onizleme acma)
  KULLANDIGI COMPOSABLE: useCart (sepete ekle), useToast
  KULLANDIGI ATOM/MOLECULE: WatchIllustration, BaseBadge, BaseIcon, ColorSwatch,
                            BaseButton, ProductPrice, RatingSummary
  KULLANILDIGI ORGANISM: ProductGrid.vue
  ============================================================================
-->
<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const { addToCart } = useCart()
const toast = useToast()

const selectedVariantId = ref(props.product.variants[0]?.id || '')

const activeVariant = computed(
  () =>
    props.product.variants.find((v) => v.id === selectedVariantId.value) ||
    props.product.variants[0]
)

const displayPrice = computed(
  () => props.product.price + (activeVariant.value?.priceDelta || 0)
)

const isFav = computed(() => favoritesStore.isFavorite(props.product.id))

function onToggleFavorite(): void {
  const added = favoritesStore.toggleFavorite(props.product.id)
  toast.info(
    added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı',
    props.product.name
  )
}
</script>

<template>
  <article class="group flex h-full flex-col border border-gray-200 bg-white transition-shadow hover:shadow-md">
    <!-- Gorsel alani -->
    <div class="relative flex aspect-square items-center justify-center bg-brand-surface p-5">
      <div class="absolute left-3 top-3 z-10 flex flex-col gap-1">
        <BaseBadge v-if="product.isNew" variant="dark">Yeni</BaseBadge>
        <BaseBadge v-if="product.discountPercent" variant="danger">
          -%{{ product.discountPercent }}
        </BaseBadge>
        <BaseBadge v-if="!product.inStock" variant="default">Tükendi</BaseBadge>
      </div>

      <div class="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1.5">
        <button
          type="button"
          class="flex h-8 w-8 items-center justify-center border border-gray-200 bg-white text-gray-600 hover:border-brand-accent hover:text-brand-accent transition-colors"
          :aria-label="isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          @click="onToggleFavorite"
        >
          <BaseIcon
            name="heart"
            :size="16"
            :filled="isFav"
            :class="isFav ? 'text-brand-accent' : ''"
          />
        </button>
        <button
          type="button"
          class="flex h-8 w-8 items-center justify-center border border-gray-200 bg-white text-gray-600 hover:border-brand-blue hover:text-brand-blue transition-colors"
          aria-label="Hızlı önizleme"
          @click="uiStore.openQuickView(product)"
        >
          <BaseIcon name="eye" :size="16" />
        </button>
      </div>

      <NuxtLink
        :to="`/product/${product.id}`"
        class="flex h-full w-full items-center justify-center transition-transform duration-200 group-hover:scale-105"
      >
        <WatchIllustration
          :watch-style="product.watchStyle"
          :case-hex="activeVariant?.colorHex"
          :dial-hex="activeVariant?.dialHex"
          :accent-hex="activeVariant?.accentHex"
          :strap-hex="activeVariant?.strapHex"
          :brand-label="product.brandName"
          size-class="h-44 w-44"
        />
      </NuxtLink>
    </div>

    <!-- Icerik alani -->
    <div class="flex flex-1 flex-col gap-2 p-4">
      <div class="flex items-center justify-between gap-2">
        <NuxtLink
          :to="`/brand/${product.brandSlug}`"
          class="text-[11px] font-bold uppercase tracking-wider text-brand-blue hover:underline"
        >
          {{ product.brandName }}
        </NuxtLink>
        <span class="text-[11px] text-gray-400">{{ product.sku }}</span>
      </div>

      <NuxtLink
        :to="`/product/${product.id}`"
        class="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-brand-ink hover:text-brand-blue transition-colors"
      >
        {{ product.name }}
      </NuxtLink>

      <RatingSummary :rating="product.rating" :count="product.reviewCount" :size="13" />

      <div class="flex items-center gap-1.5 pt-1">
        <ColorSwatch
          v-for="variant in product.variants"
          :key="variant.id"
          size="sm"
          :hex="variant.colorHex"
          :label="variant.colorName"
          :active="variant.id === selectedVariantId"
          @select="selectedVariantId = variant.id"
        />
      </div>

      <div class="mt-auto space-y-3 pt-2">
        <ProductPrice
          :price="displayPrice"
          :original-price="
            product.originalPrice
              ? product.originalPrice + (activeVariant?.priceDelta || 0)
              : undefined
          "
          size="md"
        />

        <BaseButton
          variant="secondary"
          size="sm"
          block
          :disabled="!activeVariant || activeVariant.stock <= 0"
          @click="addToCart(product, activeVariant, 1, true)"
        >
          <BaseIcon name="cart" :size="15" />
          <span>{{ activeVariant && activeVariant.stock > 0 ? 'Sepete Ekle' : 'Stokta Yok' }}</span>
        </BaseButton>
      </div>
    </div>
  </article>
</template>
