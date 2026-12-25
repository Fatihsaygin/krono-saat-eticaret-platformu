<!--
  MOLECULE #3: QuantitySelector (components/molecules/QuantitySelector.vue)
  KULLANDIGI ATOMLAR: BaseIcon
  STORE ERISIMI: YOK (yalnizca prop/emit).
  KULLANILDIGI YERLER: CartItemRow.vue, QuickViewModal.vue, pages/product/[id].vue
-->
<script setup lang="ts">
interface Props {
  modelValue: number
  min?: number
  max?: number
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99,
  size: 'md'
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function decrease(): void {
  if (props.modelValue > props.min) emit('update:modelValue', props.modelValue - 1)
}

function increase(): void {
  if (props.modelValue < props.max) emit('update:modelValue', props.modelValue + 1)
}
</script>

<template>
  <div class="inline-flex items-center border border-gray-300 bg-white">
    <button
      type="button"
      :disabled="modelValue <= min"
      :class="[
        'flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40',
        size === 'sm' ? 'h-7 w-7' : 'h-9 w-9'
      ]"
      aria-label="Adedi azalt"
      @click="decrease"
    >
      <BaseIcon name="minus" :size="14" />
    </button>
    <span
      :class="[
        'min-w-[2.25rem] text-center font-semibold tabular-nums text-brand-ink',
        size === 'sm' ? 'text-xs' : 'text-sm'
      ]"
    >
      {{ modelValue }}
    </span>
    <button
      type="button"
      :disabled="modelValue >= max"
      :class="[
        'flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40',
        size === 'sm' ? 'h-7 w-7' : 'h-9 w-9'
      ]"
      aria-label="Adedi artır"
      @click="increase"
    >
      <BaseIcon name="plus" :size="14" />
    </button>
  </div>
</template>
