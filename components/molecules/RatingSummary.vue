<!--
  MOLECULE #7: RatingSummary (components/molecules/RatingSummary.vue)
  KULLANDIGI ATOMLAR: BaseRating
  STORE ERISIMI: YOK (yalnizca prop).
  KULLANILDIGI YERLER: ProductCard.vue, QuickViewModal.vue, ReviewSection.vue, pages/product/[id].vue
-->
<script setup lang="ts">
interface Props {
  rating: number
  count: number
  size?: number
}

withDefaults(defineProps<Props>(), {
  size: 14
})
</script>

<template>
  <div class="inline-flex items-center gap-1.5 text-xs text-gray-600">
    <BaseRating :value="rating" :size="size" />
    <span class="font-semibold text-brand-ink tabular-nums">{{ rating.toFixed(1) }}</span>
    <span class="text-gray-400">({{ count }})</span>
  </div>
</template>
