<!--
  ============================================================================
  MOLECULE #1: SearchBar (components/molecules/SearchBar.vue)
  ----------------------------------------------------------------------------
  KULLANDIGI ATOMLAR: BaseInput, BaseIcon, BaseButton
  BAGIMLILIK KURALI: Store/API erisimi YOK. Yalnizca prop/emit ile calisir.
  KULLANILDIGI ORGANISM: SiteHeader.vue, MobileMenuDrawer.vue
  ============================================================================
-->
<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

interface Props {
  modelValue: string
  placeholder?: string
  suggestions?: SearchSuggestion[]
  showSuggestions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Model, seri veya kategori ara...',
  suggestions: () => [],
  showSuggestions: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [query: string]
  selectSuggestion: [suggestion: SearchSuggestion]
  focus: []
  blur: []
}>()

const isFocused = ref(false)

function handleFocus(): void {
  isFocused.value = true
  emit('focus')
}

function handleBlur(): void {
  window.setTimeout(() => {
    isFocused.value = false
    emit('blur')
  }, 150)
}

function handleSubmit(): void {
  emit('submit', props.modelValue.trim())
  isFocused.value = false
}
</script>

<template>
  <form class="relative w-full" @submit.prevent="handleSubmit">
    <div class="flex items-stretch">
      <BaseInput
        :model-value="modelValue"
        :placeholder="placeholder"
        name="search"
        autocomplete="off"
        class="pr-10"
        @update:model-value="emit('update:modelValue', $event)"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      <BaseButton
        type="submit"
        variant="secondary"
        size="md"
        aria-label="Ara"
        class="shrink-0"
      >
        <BaseIcon name="search" :size="18" />
      </BaseButton>
    </div>

    <div
      v-if="showSuggestions && isFocused && suggestions.length > 0"
      class="absolute left-0 right-0 top-full z-40 mt-1 border border-gray-200 bg-white shadow-lg"
    >
      <p class="border-b border-gray-100 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
        Önerilen Aramalar
      </p>
      <ul>
        <li v-for="item in suggestions" :key="`${item.type}-${item.targetUrl}`">
          <button
            type="button"
            class="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm text-gray-700 hover:bg-brand-surface"
            @mousedown.prevent="emit('selectSuggestion', item)"
          >
            <span class="flex items-center gap-2">
              <BaseIcon name="search" :size="14" class="text-gray-400" />
              <span>{{ item.label }}</span>
            </span>
            <span class="text-[11px] uppercase tracking-wider text-gray-400">
              {{ item.type === 'brand' ? 'Seri' : item.type === 'category' ? 'Kategori' : 'Arama' }}
            </span>
          </button>
        </li>
      </ul>
    </div>
  </form>
</template>
