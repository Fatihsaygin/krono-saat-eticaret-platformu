<!--
  ATOM #11: BaseRadio (components/atoms/BaseRadio.vue)
  Store/API erisimi YOK. Kargo ve odeme yontemi secimlerinde kullanilir.
-->
<script setup lang="ts">
interface Props {
  modelValue: string
  value: string
  name: string
  label?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  label: '',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <label
    :class="[
      'inline-flex items-center gap-2.5 text-sm text-gray-800 select-none',
      disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
    ]"
  >
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      class="h-4 w-4 accent-brand-blue"
      @change="emit('update:modelValue', value)"
    />
    <span v-if="label">{{ label }}</span>
    <slot />
  </label>
</template>
