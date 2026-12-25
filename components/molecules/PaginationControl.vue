<!--
  MOLECULE #9: PaginationControl (components/molecules/PaginationControl.vue)
  KULLANDIGI ATOMLAR: BaseIcon
  STORE ERISIMI: YOK (yalnizca prop/emit).
  KULLANILDIGI YERLER: pages/category/[slug].vue, pages/brand/[slug].vue, pages/search.vue
-->
<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:page': [page: number]
}>()

const visiblePages = computed(() => {
  const pages: number[] = []
  const start = Math.max(1, props.page - 2)
  const end = Math.min(props.totalPages, props.page + 2)
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

function go(target: number): void {
  if (target < 1 || target > props.totalPages || target === props.page) return
  emit('update:page', target)
}
</script>

<template>
  <nav v-if="totalPages > 1" aria-label="Sayfalama" class="mt-8 flex items-center justify-center gap-1.5">
    <button
      type="button"
      :disabled="page <= 1"
      class="flex h-9 w-9 items-center justify-center border border-gray-300 bg-white text-gray-700 hover:border-brand-navy disabled:opacity-40"
      aria-label="Önceki sayfa"
      @click="go(page - 1)"
    >
      <BaseIcon name="chevron-left" :size="16" />
    </button>

    <button
      v-for="num in visiblePages"
      :key="num"
      type="button"
      :class="[
        'flex h-9 min-w-[2.25rem] items-center justify-center border px-2 text-sm font-semibold tabular-nums transition-colors',
        num === page
          ? 'border-brand-navy bg-brand-navy text-white'
          : 'border-gray-300 bg-white text-gray-700 hover:border-brand-navy'
      ]"
      :aria-current="num === page ? 'page' : undefined"
      @click="go(num)"
    >
      {{ num }}
    </button>

    <button
      type="button"
      :disabled="page >= totalPages"
      class="flex h-9 w-9 items-center justify-center border border-gray-300 bg-white text-gray-700 hover:border-brand-navy disabled:opacity-40"
      aria-label="Sonraki sayfa"
      @click="go(page + 1)"
    >
      <BaseIcon name="chevron-right" :size="16" />
    </button>
  </nav>
</template>
