<!--
  ATOM #2: BaseInput (components/atoms/BaseInput.vue)
  Store/API erisimi YOK. FormField, SearchBar ve filtre panellerinde kullanilir.
-->
<script setup lang="ts">
interface Props {
  modelValue: string | number
  type?: string
  placeholder?: string
  disabled?: boolean
  hasError?: boolean
  id?: string
  name?: string
  autocomplete?: string
  min?: number
  max?: number
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false,
  hasError: false,
  id: undefined,
  name: undefined,
  autocomplete: undefined,
  min: undefined,
  max: undefined
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :id="id"
    :name="name"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    :min="min"
    :max="max"
    :class="[
      'w-full border bg-white px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-gray-400 transition-colors focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed',
      hasError
        ? 'border-red-500 focus:border-red-600'
        : 'border-gray-300 focus:border-brand-blue'
    ]"
    @input="onInput"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
    @keydown="emit('keydown', $event)"
  />
</template>
