<!--
  MOLECULE #8: FilterGroup (components/molecules/FilterGroup.vue)
  KULLANDIGI ATOMLAR: BaseIcon
  STORE ERISIMI: YOK (yalnizca prop/slot).
  KULLANILDIGI YER: FilterSidebar.vue
-->
<script setup lang="ts">
interface Props {
  title: string
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  defaultOpen: true
})

const isOpen = ref(props.defaultOpen)
</script>

<template>
  <div class="border-b border-gray-200 py-4">
    <button
      type="button"
      class="flex w-full items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-brand-navy"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      <span>{{ title }}</span>
      <BaseIcon
        name="chevron-down"
        :size="16"
        :class="['transition-transform duration-200', isOpen ? 'rotate-180' : '']"
      />
    </button>
    <div v-show="isOpen" class="mt-3 space-y-2">
      <slot />
    </div>
  </div>
</template>
