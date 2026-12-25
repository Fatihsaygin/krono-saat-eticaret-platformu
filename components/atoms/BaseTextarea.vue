<!--
  ATOM #4: BaseTextarea (components/atoms/BaseTextarea.vue)
  Store/API erisimi YOK. Yorum, adres detayi ve iletisim formlarinda kullanilir.
-->
<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
  rows?: number
  id?: string
  hasError?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  rows: 3,
  id: undefined,
  hasError: false,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :id="id"
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    :disabled="disabled"
    :class="[
      'w-full border bg-white px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-gray-400 focus:outline-none disabled:bg-gray-100',
      hasError
        ? 'border-red-500 focus:border-red-600'
        : 'border-gray-300 focus:border-brand-blue'
    ]"
    @input="onInput"
    @blur="emit('blur', $event)"
  />
</template>
