<!--
  ATOM #8: BaseRating (components/atoms/BaseRating.vue)
  Store/API erisimi YOK. 1-5 arasi yildiz gosterimi veya tiklanabilir secici.
-->
<script setup lang="ts">
interface Props {
  value: number
  max?: number
  size?: number
  interactive?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  max: 5,
  size: 14,
  interactive: false
})

const emit = defineEmits<{
  'update:value': [rating: number]
}>()

function onSelect(star: number): void {
  if (!props.interactive) return
  emit('update:value', star)
}
</script>

<template>
  <div class="inline-flex items-center gap-0.5" :aria-label="`${value} / ${max} yıldız`">
    <button
      v-for="star in max"
      :key="star"
      type="button"
      :disabled="!interactive"
      :class="[
        interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default',
        star <= Math.round(value) ? 'text-amber-500' : 'text-gray-300'
      ]"
      :aria-label="`${star} yıldız`"
      @click="onSelect(star)"
    >
      <svg
        :width="size"
        :height="size"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
      </svg>
    </button>
  </div>
</template>
