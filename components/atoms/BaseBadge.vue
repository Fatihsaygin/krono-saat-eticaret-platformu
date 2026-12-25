<!--
  ATOM #5: BaseBadge (components/atoms/BaseBadge.vue)
  Store/API erisimi YOK. Indirim, YENI, siparis durumu ve stok etiketleri.
-->
<script setup lang="ts">
interface Props {
  variant?: 'default' | 'primary' | 'danger' | 'success' | 'warning' | 'info' | 'dark'
  size?: 'xs' | 'sm'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'xs'
})

const variantClass = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-brand-blue text-white'
    case 'danger':
      return 'bg-brand-accent text-white'
    case 'success':
      return 'bg-emerald-700 text-white'
    case 'warning':
      return 'bg-amber-500 text-gray-950'
    case 'info':
      return 'bg-sky-700 text-white'
    case 'dark':
      return 'bg-brand-navy text-white'
    default:
      return 'bg-gray-100 text-gray-800'
  }
})
</script>

<template>
  <span
    :class="[
      'inline-flex items-center font-semibold uppercase tracking-wider leading-none whitespace-nowrap',
      size === 'xs' ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1.5 text-xs',
      variantClass
    ]"
  >
    <slot />
  </span>
</template>
