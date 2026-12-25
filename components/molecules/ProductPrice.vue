<!--
  MOLECULE #2: ProductPrice (components/molecules/ProductPrice.vue)
  KULLANDIGI ATOMLAR: BasePrice, BaseBadge
  STORE ERISIMI: YOK (yalnizca prop).
  KULLANILDIGI YERLER: ProductCard.vue, QuickViewModal.vue, pages/product/[id].vue
-->
<script setup lang="ts">
interface Props {
  price: number
  originalPrice?: number
  discountPercent?: number
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

withDefaults(defineProps<Props>(), {
  originalPrice: undefined,
  discountPercent: undefined,
  size: 'md'
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <BasePrice
      :amount="price"
      :size="size"
      :tone="originalPrice ? 'accent' : 'default'"
    />
    <BasePrice
      v-if="originalPrice && originalPrice > price"
      :amount="originalPrice"
      :size="size === 'xl' ? 'md' : 'sm'"
      tone="muted"
      strikethrough
    />
    <BaseBadge v-if="discountPercent" variant="danger">
      -%{{ discountPercent }}
    </BaseBadge>
  </div>
</template>
