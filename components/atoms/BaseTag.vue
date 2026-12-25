<!--
  ATOM #6: BaseTag (components/atoms/BaseTag.vue)
  Store/API erisimi YOK. Aktif filtre chipleri ve kategori etiketlerinde kullanilir.
-->
<script setup lang="ts">
interface Props {
  active?: boolean
  removable?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
  removable: false
})

const emit = defineEmits<{
  click: []
  remove: []
}>()
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-medium transition-colors',
      active
        ? 'border-brand-navy bg-brand-navy text-white'
        : 'border-gray-300 bg-white text-gray-700 hover:border-brand-navy'
    ]"
    @click="emit('click')"
  >
    <slot />
    <button
      v-if="removable"
      type="button"
      class="ml-0.5 text-current opacity-70 hover:opacity-100"
      aria-label="Etiketi kaldır"
      @click.stop="emit('remove')"
    >
      ×
    </button>
  </span>
</template>
