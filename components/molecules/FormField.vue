<!--
  MOLECULE #4: FormField (components/molecules/FormField.vue)
  KULLANDIGI ATOMLAR: Slot uzerinden BaseInput / BaseSelect / BaseTextarea
  STORE ERISIMI: YOK (yalnizca prop).
  KULLANILDIGI YERLER: Login, Register, Forgot Password, AddressModal,
                      AuthModal, Checkout, Contact ve ReviewSection formlari.
-->
<script setup lang="ts">
interface Props {
  label: string
  forId?: string
  error?: string
  hint?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  forId: undefined,
  error: '',
  hint: '',
  required: false
})
</script>

<template>
  <div class="space-y-1.5">
    <label
      :for="forId"
      class="block text-xs font-semibold uppercase tracking-wide text-gray-700"
    >
      {{ label }}
      <span v-if="required" class="text-brand-accent">*</span>
    </label>
    <slot />
    <p v-if="error" class="text-xs font-medium text-red-600" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" class="text-xs text-gray-500">
      {{ hint }}
    </p>
  </div>
</template>
