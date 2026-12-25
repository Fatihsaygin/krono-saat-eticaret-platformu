<!--
  ATOM #12: BaseSpinner (components/atoms/BaseSpinner.vue)
  Store/API erisimi YOK. Yukleme durumlarinda kullanilir.
-->
<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  label: 'Yükleniyor...'
})

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-4 w-4 border-2'
  if (props.size === 'lg') return 'h-9 w-9 border-[3px]'
  return 'h-6 w-6 border-2'
})
</script>

<template>
  <span class="inline-flex items-center gap-2 text-sm text-gray-600" role="status">
    <span
      :class="[
        'inline-block animate-spin rounded-full border-brand-blue border-t-transparent',
        sizeClass
      ]"
    />
    <span class="sr-only">{{ label }}</span>
  </span>
</template>
