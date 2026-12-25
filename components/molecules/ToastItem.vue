<!--
  MOLECULE #14: ToastItem (components/molecules/ToastItem.vue)
  KULLANDIGI ATOMLAR: BaseIcon
  STORE ERISIMI: YOK (yalnizca prop/emit).
  KULLANILDIGI YER: ToastContainer.vue
-->
<script setup lang="ts">
import type { ToastMessage } from '~/types'

interface Props {
  toast: ToastMessage
}

const props = defineProps<Props>()

const emit = defineEmits<{
  dismiss: [id: string]
}>()

const toneClasses = computed(() => {
  switch (props.toast.type) {
    case 'success':
      return 'border-l-emerald-600 bg-white text-brand-ink'
    case 'error':
      return 'border-l-red-600 bg-white text-brand-ink'
    case 'warning':
      return 'border-l-amber-500 bg-white text-brand-ink'
    case 'info':
    default:
      return 'border-l-brand-blue bg-white text-brand-ink'
  }
})

const iconName = computed(() => {
  switch (props.toast.type) {
    case 'success':
      return 'check'
    case 'error':
    case 'warning':
      return 'alert'
    case 'info':
    default:
      return 'info'
  }
})
</script>

<template>
  <div
    role="status"
    :class="[
      'pointer-events-auto flex w-full max-w-sm items-start gap-3 border border-gray-200 border-l-4 p-3.5 shadow-lg',
      toneClasses
    ]"
  >
    <BaseIcon :name="iconName" :size="18" class="mt-0.5 text-brand-navy" />
    <div class="min-w-0 flex-1">
      <p class="text-sm font-semibold text-brand-ink">{{ toast.title }}</p>
      <p v-if="toast.message" class="mt-0.5 text-xs text-gray-600">{{ toast.message }}</p>
    </div>
    <button
      type="button"
      class="text-gray-400 hover:text-gray-700"
      aria-label="Bildirimi kapat"
      @click="emit('dismiss', toast.id)"
    >
      <BaseIcon name="close" :size="16" />
    </button>
  </div>
</template>
