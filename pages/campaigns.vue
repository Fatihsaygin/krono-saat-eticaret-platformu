<!--
  SAYFA (SSR): Tum Kampanyalar (pages/campaigns.vue)
-->
<script setup lang="ts">
const { fetchCampaigns } = useProducts()
const { data: campaigns } = await useAsyncData('all-campaigns', () => fetchCampaigns())

useSeoMeta({
  title: 'Kampanyalar & İndirimler',
  description: 'KRONO Saat sezon indirimleri, kupon kodları ve özel seri fırsatları.'
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb :items="[{ label: 'Kampanyalar' }]" />
    <div class="mb-8 border-b border-gray-200 pb-5">
      <h1 class="text-3xl font-black text-brand-navy">Güncel Kampanyalar</h1>
      <p class="mt-1 text-sm text-gray-500">
        Seçili serilerde sepette geçerli kupon kodlarını hemen uygulayın.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <NuxtLink
        v-for="camp in campaigns"
        :key="camp.slug"
        :to="`/campaign/${camp.slug}`"
        class="flex flex-col justify-between gap-4 p-8 text-white transition-opacity hover:opacity-95"
        :style="{ backgroundColor: camp.bgColor }"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="space-y-2.5">
            <BaseBadge variant="danger">{{ camp.discountLabel }}</BaseBadge>
            <h2 class="text-2xl font-black">{{ camp.title }}</h2>
            <p class="text-sm text-slate-200">{{ camp.subtitle }}</p>
            <p class="text-xs text-slate-300">{{ camp.productCount }} ürün dahil</p>
          </div>
          <WatchIllustration
            :watch-style="camp.watchStyle"
            case-hex="#f8fafc"
            :dial-hex="camp.bgColor"
            :accent-hex="camp.accentColor"
            strap-hex="#111827"
            brand-label="KRONO"
            size-class="hidden h-24 w-24 shrink-0 sm:block"
          />
        </div>
        <div class="flex items-center justify-between border-t border-white/15 pt-4 text-xs font-bold uppercase tracking-wider">
          <span>Kupon: {{ camp.couponCode }}</span>
          <span>İncele →</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
