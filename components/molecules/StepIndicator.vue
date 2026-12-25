<!--
  MOLECULE #13: StepIndicator (components/molecules/StepIndicator.vue)
  KULLANDIGI ATOMLAR: BaseIcon
  STORE ERISIMI: YOK (yalnizca prop).
  KULLANILDIGI YERLER: layouts/checkout.vue ve pages/checkout.vue
-->
<script setup lang="ts">
export interface CheckoutStep {
  number: number
  label: string
}

interface Props {
  steps: CheckoutStep[]
  currentStep: number
}

defineProps<Props>()
</script>

<template>
  <ol class="flex items-center justify-center gap-2 sm:gap-4" aria-label="Ödeme adımları">
    <li
      v-for="(step, idx) in steps"
      :key="step.number"
      class="flex items-center gap-2 sm:gap-4"
    >
      <div class="flex items-center gap-2">
        <span
          :class="[
            'flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors',
            step.number < currentStep
              ? 'bg-emerald-600 text-white'
              : step.number === currentStep
                ? 'bg-brand-blue text-white'
                : 'bg-gray-200 text-gray-500'
          ]"
        >
          <BaseIcon v-if="step.number < currentStep" name="check" :size="14" />
          <span v-else>{{ step.number }}</span>
        </span>
        <span
          :class="[
            'text-xs font-semibold sm:text-sm',
            step.number === currentStep ? 'text-brand-navy' : 'text-gray-500'
          ]"
        >
          {{ step.label }}
        </span>
      </div>
      <div
        v-if="idx < steps.length - 1"
        :class="[
          'h-px w-6 sm:w-12',
          step.number < currentStep ? 'bg-emerald-600' : 'bg-gray-300'
        ]"
      />
    </li>
  </ol>
</template>
