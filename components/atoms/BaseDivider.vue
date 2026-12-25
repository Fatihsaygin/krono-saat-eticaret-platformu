<!--
  ATOM #14: BaseDivider (components/atoms/BaseDivider.vue)
  Store/API erisimi YOK. Yatay bolum ayirici cizgi.
-->
<script setup lang="ts">
interface Props {
  label?: string
}

withDefaults(defineProps<Props>(), {
  label: ''
})
</script>

<template>
  <div v-if="label" class="flex items-center gap-3 my-4">
    <div class="h-px flex-1 bg-gray-200" />
    <span class="text-xs font-medium uppercase tracking-wider text-gray-400">{{ label }}</span>
    <div class="h-px flex-1 bg-gray-200" />
  </div>
  <hr v-else class="border-0 border-t border-gray-200 my-4" />
</template>
