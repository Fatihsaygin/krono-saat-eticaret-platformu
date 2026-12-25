<!--
  MOLECULE #12: ErrorState (components/molecules/ErrorState.vue)
  KULLANDIGI ATOMLAR: BaseIcon, BaseButton
  STORE ERISIMI: YOK (yalnizca prop/emit).
  KULLANILDIGI YERLER: ProductGrid.vue ve API hatasi gosterebilen tum sayfalar.
-->
<script setup lang="ts">
interface Props {
  title?: string
  message: string
  retryLabel?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Bir sorun oluştu',
  retryLabel: 'Tekrar Dene'
})

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center border border-red-200 bg-red-50 px-6 py-10 text-center" role="alert">
    <div class="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-red-600">
      <BaseIcon name="alert" :size="22" />
    </div>
    <h3 class="text-base font-bold text-red-900">{{ title }}</h3>
    <p class="mt-1 max-w-md text-sm text-red-700">{{ message }}</p>
    <BaseButton variant="danger" size="sm" class="mt-4" @click="emit('retry')">
      {{ retryLabel }}
    </BaseButton>
  </div>
</template>
