<!--
  MOLECULE #10: VariantSelector (components/molecules/VariantSelector.vue)
  KULLANDIGI ATOMLAR: ColorSwatch
  STORE ERISIMI: YOK (yalnizca prop/emit).
  KULLANILDIGI YERLER: QuickViewModal.vue, pages/product/[id].vue
-->
<script setup lang="ts">
import type { ProductVariant } from '~/types'

interface Props {
  variants: ProductVariant[]
  selectedId: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [variant: ProductVariant]
}>()

const activeVariant = computed(() =>
  props.variants.find((v) => v.id === props.selectedId) || props.variants[0]
)
</script>

<template>
  <div class="space-y-2.5">
    <div class="flex items-center justify-between text-xs">
      <span class="font-semibold uppercase tracking-wider text-gray-500">
        Renk / Kasa Seçeneği
      </span>
      <span v-if="activeVariant" class="font-semibold text-brand-ink">
        {{ activeVariant.colorName }}
        <span v-if="activeVariant.stock <= 0" class="text-red-600">(Stokta yok)</span>
        <span v-else class="text-emerald-700">({{ activeVariant.stock }} adet)</span>
      </span>
    </div>

    <div class="flex flex-wrap items-center gap-2.5">
      <ColorSwatch
        v-for="variant in variants"
        :key="variant.id"
        :hex="variant.colorHex"
        :label="`${variant.colorName}${variant.stock <= 0 ? ' (Stok yok)' : ''}`"
        :active="variant.id === selectedId"
        @select="emit('select', variant)"
      />
    </div>
  </div>
</template>
