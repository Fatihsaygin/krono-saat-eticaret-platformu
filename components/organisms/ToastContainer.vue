<!--
  ORGANISM #14: ToastContainer (components/organisms/ToastContainer.vue)
  KULLANDIGI STORE: ui
  KULLANDIGI MOLECULE: ToastItem
  KULLANILDIGI TEMPLATE: Tum layout'larda sag alt kosede sabitlenir.
-->
<script setup lang="ts">
const uiStore = useUiStore()
</script>

<template>
  <Teleport to="body">
    <div
      class="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
      aria-live="polite"
    >
      <ToastItem
        v-for="toast in uiStore.toasts"
        :key="toast.id"
        :toast="toast"
        @dismiss="uiStore.removeToast($event)"
      />
    </div>
  </Teleport>
</template>
