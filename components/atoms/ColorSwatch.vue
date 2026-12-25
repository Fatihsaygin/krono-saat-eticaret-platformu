<!--
  ATOM #17: ColorSwatch (components/atoms/ColorSwatch.vue)
  Store/API erisimi YOK. Varyant renk secici noktalar.
-->
<script setup lang="ts">
interface Props {
  hex: string
  label: string
  active?: boolean
  disabled?: boolean
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), {
  active: false,
  disabled: false,
  size: 'md'
})

const emit = defineEmits<{
  select: []
}>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :title="label"
    :aria-label="label"
    :aria-pressed="active"
    :class="[
      'relative inline-flex items-center justify-center rounded-full border transition-all disabled:opacity-40 disabled:cursor-not-allowed',
      size === 'sm' ? 'h-4 w-4 p-0.5' : 'h-7 w-7 p-0.5',
      active ? 'border-brand-navy ring-1 ring-brand-navy' : 'border-gray-300 hover:border-gray-500'
    ]"
    @click="emit('select')"
  >
    <span
      class="h-full w-full rounded-full border border-black/10"
      :style="{ backgroundColor: hex }"
    />
  </button>
</template>
