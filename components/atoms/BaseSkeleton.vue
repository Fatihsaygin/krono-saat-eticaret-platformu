<!--
  ATOM #13: BaseSkeleton (components/atoms/BaseSkeleton.vue)
  Store/API erisimi YOK. Veri cekilirken kart ve metin iskeleti gosterir.
-->
<script setup lang="ts">
interface Props {
  height?: string
  width?: string
  rounded?: boolean
}

withDefaults(defineProps<Props>(), {
  height: '1rem',
  width: '100%',
  rounded: false
})
</script>

<template>
  <div
    :class="['animate-pulse bg-gray-200', rounded ? 'rounded-full' : '']"
    :style="{ height, width }"
    aria-hidden="true"
  />
</template>
