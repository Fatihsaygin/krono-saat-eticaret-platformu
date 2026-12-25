<!--
  MOLECULE #11: EmptyState (components/molecules/EmptyState.vue)
  KULLANDIGI ATOMLAR: BaseIcon, BaseButton
  STORE ERISIMI: YOK (yalnizca prop/emit).
  KULLANILDIGI YERLER: ProductGrid, MiniCartDrawer, pages/cart.vue,
                      pages/account/orders/index.vue, pages/account/favorites.vue,
                      pages/account/addresses.vue, pages/account/reviews.vue
-->
<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

interface Props {
  title: string
  description: string
  icon?: IconName
  actionLabel?: string
}

withDefaults(defineProps<Props>(), {
  icon: 'package',
  actionLabel: ''
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center border border-dashed border-gray-300 bg-brand-surface px-6 py-12 text-center">
    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-navy shadow-sm">
      <BaseIcon :name="icon" :size="24" />
    </div>
    <h3 class="text-base font-bold text-brand-ink">{{ title }}</h3>
    <p class="mt-1.5 max-w-md text-sm text-gray-500">{{ description }}</p>
    <BaseButton v-if="actionLabel" variant="primary" size="md" class="mt-5" @click="emit('action')">
      {{ actionLabel }}
    </BaseButton>
  </div>
</template>
