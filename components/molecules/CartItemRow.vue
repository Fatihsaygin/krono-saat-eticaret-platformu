<!--
  MOLECULE #6: CartItemRow (components/molecules/CartItemRow.vue)
  KULLANDIGI ATOMLAR: WatchIllustration, BasePrice, BaseIcon
  KULLANDIGI MOLECULE: QuantitySelector
  STORE ERISIMI: YOK (yalnizca prop/emit).
  KULLANILDIGI YERLER: MiniCartDrawer.vue ve pages/cart.vue
-->
<script setup lang="ts">
import type { CartItem } from '~/types'

interface Props {
  item: CartItem
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  compact: false
})

const emit = defineEmits<{
  updateQuantity: [key: string, qty: number]
  remove: [key: string, name: string]
}>()
</script>

<template>
  <div class="flex gap-3 border-b border-gray-200 py-4 last:border-b-0">
    <NuxtLink
      :to="`/product/${item.productId}`"
      :class="[
        'flex shrink-0 items-center justify-center bg-brand-surface border border-gray-100',
        compact ? 'h-20 w-20' : 'h-24 w-24 sm:h-28 sm:w-28'
      ]"
    >
      <WatchIllustration
        :watch-style="item.watchStyle"
        :case-hex="item.colorHex"
        :dial-hex="item.dialHex"
        :accent-hex="item.accentHex"
        :strap-hex="item.strapHex"
        :brand-label="item.brandName"
        :size-class="compact ? 'h-16 w-16' : 'h-22 w-22 sm:h-24 sm:w-24'"
      />
    </NuxtLink>

    <div class="flex min-w-0 flex-1 flex-col justify-between gap-2">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-blue">
            {{ item.brandName }}
          </p>
          <NuxtLink
            :to="`/product/${item.productId}`"
            class="line-clamp-2 text-sm font-semibold text-brand-ink hover:text-brand-blue"
          >
            {{ item.name }}
          </NuxtLink>
          <p class="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500">
            <span
              class="inline-block h-2.5 w-2.5 rounded-full border border-black/10"
              :style="{ backgroundColor: item.colorHex }"
            />
            <span>{{ item.colorName }}</span>
          </p>
        </div>

        <button
          type="button"
          class="p-1 text-gray-400 hover:text-red-600 transition-colors"
          aria-label="Ürünü sepetten kaldır"
          @click="emit('remove', item.key, item.name)"
        >
          <BaseIcon name="trash" :size="16" />
        </button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <QuantitySelector
          :model-value="item.quantity"
          :max="item.maxStock"
          :size="compact ? 'sm' : 'md'"
          @update:model-value="emit('updateQuantity', item.key, $event)"
        />
        <div class="text-right">
          <BasePrice
            :amount="item.unitPrice * item.quantity"
            :size="compact ? 'sm' : 'md'"
          />
          <p v-if="item.quantity > 1" class="text-[11px] text-gray-400">
            Birim: <BasePrice :amount="item.unitPrice" size="sm" tone="muted" />
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
