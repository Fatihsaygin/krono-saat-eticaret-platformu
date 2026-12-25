<!--
  MOLECULE #15: ProductSpecRow (components/molecules/ProductSpecRow.vue)
  STORE ERISIMI: YOK (yalnizca prop).
  KULLANILDIGI YER: pages/product/[id].vue teknik ozellikler tablosu
-->
<script setup lang="ts">
interface Props {
  label: string
  value: string
  striped?: boolean
}

withDefaults(defineProps<Props>(), {
  striped: false
})
</script>

<template>
  <div
    :class="[
      'grid grid-cols-2 gap-4 px-4 py-3 text-sm border-b border-gray-200 last:border-b-0',
      striped ? 'bg-brand-surface' : 'bg-white'
    ]"
  >
    <dt class="font-semibold text-gray-600">{{ label }}</dt>
    <dd class="font-medium text-brand-ink">{{ value }}</dd>
  </div>
</template>
