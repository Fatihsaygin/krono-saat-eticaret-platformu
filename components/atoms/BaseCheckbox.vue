<!--
  ATOM #10: BaseCheckbox (components/atoms/BaseCheckbox.vue)
  Store/API erisimi YOK. Filtre panelleri ve onay kutularinda kullanilir.
-->
<script setup lang="ts">
interface Props {
  modelValue: boolean
  label?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  label: '',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [checked: boolean]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <label
    :class="[
      'inline-flex items-center gap-2.5 text-sm text-gray-700 select-none',
      disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
    ]"
  >
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      class="h-4 w-4 border-gray-300 text-brand-blue accent-brand-blue focus:ring-brand-blue"
      @change="onChange"
    />
    <span v-if="label">{{ label }}</span>
    <slot />
  </label>
</template>
