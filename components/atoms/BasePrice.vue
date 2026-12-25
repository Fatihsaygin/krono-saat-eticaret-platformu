<!--
  ATOM #9: BasePrice (components/atoms/BasePrice.vue)
  Store/API erisimi YOK. TL fiyatini tutarli bicimde formatlayarak gosterir.
-->
<script setup lang="ts">
interface Props {
  amount: number
  strikethrough?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  tone?: 'default' | 'muted' | 'accent'
}

const props = withDefaults(defineProps<Props>(), {
  strikethrough: false,
  size: 'md',
  tone: 'default'
})

const formatted = computed(() =>
  new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(props.amount)
)

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'text-xs'
    case 'lg':
      return 'text-lg font-bold'
    case 'xl':
      return 'text-2xl font-bold'
    default:
      return 'text-sm font-semibold'
  }
})

const toneClass = computed(() => {
  switch (props.tone) {
    case 'muted':
      return 'text-gray-400 font-normal'
    case 'accent':
      return 'text-brand-accent'
    default:
      return 'text-brand-ink'
  }
})
</script>

<template>
  <span :class="['tabular-nums', sizeClass, toneClass, strikethrough ? 'line-through' : '']">
    {{ formatted }}
  </span>
</template>
