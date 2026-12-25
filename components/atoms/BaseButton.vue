<!--
  ATOM #1: BaseButton (components/atoms/BaseButton.vue)
  Store/API erisimi YOK. Yalnizca prop/emit ve slot ile calisir.
  Kullanim: Tum molecule, organism ve sayfalarda birincil/ikincil aksiyonlar.
-->
<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  block?: boolean
  disabled?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  block: false,
  disabled: false,
  loading: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'secondary':
      return 'bg-brand-navy text-white hover:bg-slate-800 border-brand-navy'
    case 'accent':
      return 'bg-brand-accent text-white hover:bg-red-700 border-brand-accent'
    case 'outline':
      return 'bg-white text-brand-ink border-gray-300 hover:border-brand-navy hover:text-brand-navy'
    case 'ghost':
      return 'bg-transparent text-brand-ink border-transparent hover:bg-gray-100'
    case 'danger':
      return 'bg-red-600 text-white hover:bg-red-700 border-red-600'
    case 'primary':
    default:
      return 'bg-brand-blue text-white hover:bg-blue-900 border-brand-blue'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-1.5 text-xs gap-1.5'
    case 'lg':
      return 'px-6 py-3.5 text-sm gap-2'
    case 'md':
    default:
      return 'px-4 py-2.5 text-sm gap-2'
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center border font-semibold tracking-wide transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap',
      variantClasses,
      sizeClasses,
      block ? 'w-full' : ''
    ]"
    @click="emit('click', $event)"
  >
    <span
      v-if="loading"
      class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
    <slot />
  </button>
</template>
