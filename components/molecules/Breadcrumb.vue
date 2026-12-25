<!--
  MOLECULE #5: Breadcrumb (components/molecules/Breadcrumb.vue)
  KULLANDIGI ATOMLAR: BaseIcon
  STORE ERISIMI: YOK (yalnizca prop).
  KULLANILDIGI YERLER: Kategori, marka, kampanya, urun detay, arama ve statik sayfalar.
-->
<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string
}

interface Props {
  items: BreadcrumbItem[]
}

defineProps<Props>()
</script>

<template>
  <nav aria-label="Sayfa yolu" class="mb-5 overflow-x-auto no-scrollbar">
    <ol class="flex items-center gap-1.5 text-xs text-gray-500 whitespace-nowrap">
      <li>
        <NuxtLink to="/" class="hover:text-brand-blue transition-colors">
          Ana Sayfa
        </NuxtLink>
      </li>
      <li v-for="(item, idx) in items" :key="`${item.label}-${idx}`" class="flex items-center gap-1.5">
        <BaseIcon name="chevron-right" :size="12" class="text-gray-400" />
        <NuxtLink
          v-if="item.to && idx < items.length - 1"
          :to="item.to"
          class="hover:text-brand-blue transition-colors"
        >
          {{ item.label }}
        </NuxtLink>
        <span v-else class="font-medium text-brand-ink">
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
