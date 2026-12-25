<!--
  ATOM #3: BaseSelect (components/atoms/BaseSelect.vue)
  Store/API erisimi YOK. Siralama, adres sehir secimi ve filtrelerde kullanilir.
-->
<script setup lang="ts">
export interface SelectOption {
  label: string
  value: string
}

interface Props {
  modelValue: string
  options: SelectOption[]
  id?: string
  placeholder?: string
  disabled?: boolean
  hasError?: boolean
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  placeholder: undefined,
  disabled: false,
  hasError: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <select
    :id="id"
    :value="modelValue"
    :disabled="disabled"
    :class="[
      'w-full border bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:outline-none disabled:bg-gray-100',
      hasError
        ? 'border-red-500 focus:border-red-600'
        : 'border-gray-300 focus:border-brand-blue'
    ]"
    @change="onChange"
  >
    <option v-if="placeholder" value="">{{ placeholder }}</option>
    <option v-for="opt in options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </option>
  </select>
</template>
