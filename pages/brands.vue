<!--
  SAYFA (SSR): Tum Markalar / Seriler Dizini (pages/brands.vue)
-->
<script setup lang="ts">
const { fetchBrands } = useProducts()
const { data: brands } = await useAsyncData('all-brands', () => fetchBrands())

useSeoMeta({
  title: 'Tüm Seriler & Markalar',
  description: 'G-CORE, B-ACTIVE, EDILINE, PRO-PEAK, SHINE-S, VINTAGE-X, CLASSIC ve ENTICER-M serilerini keşfedin.'
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb :items="[{ label: 'Tüm Seriler' }]" />
    <div class="mb-8 border-b border-gray-200 pb-5">
      <h1 class="text-3xl font-black text-brand-navy">KRONO Serileri</h1>
      <p class="mt-1 text-sm text-gray-500">
        Casio ürün hiyerarşisinden ilham alan 8 özgün alt seri ve koleksiyon.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <NuxtLink
        v-for="brand in brands"
        :key="brand.slug"
        :to="`/brand/${brand.slug}`"
        class="group flex flex-col border border-gray-200 bg-white transition-all hover:border-brand-navy hover:shadow-md"
      >
        <div
          class="flex items-center justify-center p-6"
          :style="{ backgroundColor: brand.primaryColor }"
        >
          <WatchIllustration
            :watch-style="brand.watchStyle"
            case-hex="#f8fafc"
            :dial-hex="brand.primaryColor"
            :accent-hex="brand.accentColor"
            strap-hex="#111827"
            :brand-label="brand.name"
            size-class="h-28 w-28 transition-transform group-hover:scale-105"
          />
        </div>
        <div class="flex flex-1 flex-col gap-2 p-5">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-black tracking-wider text-brand-navy">{{ brand.name }}</h2>
            <BaseBadge variant="default">{{ brand.productCount }} ürün</BaseBadge>
          </div>
          <p class="text-xs font-semibold text-brand-blue">{{ brand.tagline }}</p>
          <p class="text-xs text-gray-600 leading-relaxed">{{ brand.description }}</p>
          <span class="mt-auto pt-3 text-xs font-bold uppercase tracking-wider text-brand-navy group-hover:text-brand-blue">
            Seriyi İncele →
          </span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
