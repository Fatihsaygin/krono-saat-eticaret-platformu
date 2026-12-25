<!--
  ORGANISM #9: QuickViewModal (components/organisms/QuickViewModal.vue)
  Sayfadan ayrilmadan hizli urun onizleme, varyant secimi ve sepete ekleme.
  KULLANDIGI STORE: ui, favorites
  KULLANDIGI COMPOSABLE: useCart, useToast
  KULLANDIGI ATOM/MOLECULE: WatchIllustration, BaseBadge, BaseButton, BaseIcon,
                            ProductPrice, RatingSummary, VariantSelector, QuantitySelector
-->
<script setup lang="ts">
import type { ProductVariant } from '~/types'

const router = useRouter()
const uiStore = useUiStore()
const favoritesStore = useFavoritesStore()
const { addToCart } = useCart()
const toast = useToast()

const product = computed(() => uiStore.quickViewProduct)
const selectedVariantId = ref('')
const qty = ref(1)

watch(product, (next) => {
  if (next) {
    selectedVariantId.value = next.variants[0]?.id || ''
    qty.value = 1
  }
})

const activeVariant = computed<ProductVariant | undefined>(() => {
  if (!product.value) return undefined
  return (
    product.value.variants.find((v) => v.id === selectedVariantId.value) ||
    product.value.variants[0]
  )
})

const isFav = computed(() =>
  product.value ? favoritesStore.isFavorite(product.value.id) : false
)

function onAdd(): void {
  if (!product.value || !activeVariant.value) return
  addToCart(product.value, activeVariant.value, qty.value, true)
  uiStore.closeQuickView()
}

function goDetail(): void {
  if (!product.value) return
  const id = product.value.id
  uiStore.closeQuickView()
  router.push(`/product/${id}`)
}

function toggleFav(): void {
  if (!product.value) return
  const added = favoritesStore.toggleFavorite(product.value.id)
  toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı', product.value.name)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="product"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Hızlı ürün önizleme"
      >
        <div class="fixed inset-0 bg-black/55" @click="uiStore.closeQuickView()" />
        <div class="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-white shadow-2xl md:grid-cols-2">
          <button
            type="button"
            class="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center border border-gray-200 bg-white text-gray-600 hover:text-brand-ink"
            aria-label="Önizlemeyi kapat"
            @click="uiStore.closeQuickView()"
          >
            <BaseIcon name="close" :size="18" />
          </button>

          <div class="flex items-center justify-center bg-brand-surface p-8">
            <WatchIllustration
              :watch-style="product.watchStyle"
              :case-hex="activeVariant?.colorHex"
              :dial-hex="activeVariant?.dialHex"
              :accent-hex="activeVariant?.accentHex"
              :strap-hex="activeVariant?.strapHex"
              :brand-label="product.brandName"
              size-class="h-60 w-60"
            />
          </div>

          <div class="flex flex-col gap-4 p-6">
            <div>
              <div class="flex items-center gap-2">
                <BaseBadge variant="primary">{{ product.brandName }}</BaseBadge>
                <span class="text-xs text-gray-400">{{ product.sku }}</span>
              </div>
              <h2 class="mt-2 text-xl font-bold text-brand-ink">{{ product.name }}</h2>
              <RatingSummary :rating="product.rating" :count="product.reviewCount" class="mt-1.5" />
            </div>

            <ProductPrice
              :price="product.price + (activeVariant?.priceDelta || 0)"
              :original-price="
                product.originalPrice
                  ? product.originalPrice + (activeVariant?.priceDelta || 0)
                  : undefined
              "
              :discount-percent="product.discountPercent"
              size="lg"
            />

            <p class="text-sm text-gray-600 leading-relaxed">
              {{ product.shortDescription }}
            </p>

            <VariantSelector
              :variants="product.variants"
              :selected-id="selectedVariantId"
              @select="selectedVariantId = $event.id"
            />

            <div class="flex items-center gap-3 pt-1">
              <QuantitySelector
                v-model="qty"
                :max="Math.max(1, activeVariant?.stock || 1)"
              />
              <BaseButton
                variant="primary"
                class="flex-1"
                :disabled="!activeVariant || activeVariant.stock <= 0"
                @click="onAdd"
              >
                <BaseIcon name="cart" :size="16" />
                <span>Sepete Ekle</span>
              </BaseButton>
              <button
                type="button"
                class="flex h-10 w-10 items-center justify-center border border-gray-300 text-gray-600 hover:border-brand-accent hover:text-brand-accent"
                :aria-label="isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
                @click="toggleFav"
              >
                <BaseIcon
                  name="heart"
                  :size="18"
                  :filled="isFav"
                  :class="isFav ? 'text-brand-accent' : ''"
                />
              </button>
            </div>

            <button
              type="button"
              class="mt-auto border-t border-gray-100 pt-3 text-left text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline"
              @click="goDetail"
            >
              Tüm ürün detaylarına git →
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
