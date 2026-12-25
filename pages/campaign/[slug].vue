<!--
  SAYFA (SSR + Dinamik Rota): Kampanya Detayi (pages/campaign/[slug].vue)
-->
<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { fetchCampaignBySlug } = useProducts()
const { applyCouponCode } = useCart()

const { data: campaign, error, pending, refresh } = await useAsyncData(
  () => `campaign-${slug.value}`,
  () => fetchCampaignBySlug(slug.value),
  { watch: [slug] }
)

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı' })
}

useSeoMeta({
  title: () => campaign.value?.title || 'Kampanya',
  description: () => campaign.value?.description || 'KRONO Saat özel kampanya ürünleri.'
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <Breadcrumb :items="[{ label: 'Kampanyalar', to: '/campaigns' }, { label: campaign?.title || slug }]" />

    <div
      v-if="campaign"
      class="mb-10 flex flex-col justify-between gap-6 p-6 text-white md:flex-row md:items-center md:p-10"
      :style="{ backgroundColor: campaign.bgColor }"
    >
      <div class="max-w-2xl space-y-3">
        <BaseBadge variant="danger">{{ campaign.badgeText }}</BaseBadge>
        <h1 class="text-3xl font-black sm:text-4xl">{{ campaign.title }}</h1>
        <p class="text-sm text-slate-200">{{ campaign.description }}</p>
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <div class="border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold tracking-widest">
            KUPON: {{ campaign.couponCode }}
          </div>
          <BaseButton variant="accent" size="sm" @click="applyCouponCode(campaign.couponCode)">
            Kuponu Sepete Uygula
          </BaseButton>
        </div>
        <p class="text-[11px] text-slate-300">
          Son geçerlilik: {{ formatDate(campaign.endsAt) }}
        </p>
      </div>

      <WatchIllustration
        :watch-style="campaign.watchStyle"
        case-hex="#f8fafc"
        :dial-hex="campaign.bgColor"
        :accent-hex="campaign.accentColor"
        strap-hex="#111827"
        brand-label="KRONO"
        size-class="h-40 w-40 shrink-0 self-center"
      />
    </div>

    <h2 class="mb-5 text-xl font-bold text-brand-navy">
      Kampanyaya Dahil Ürünler ({{ campaign?.products.length || 0 }})
    </h2>

    <ProductGrid
      :products="campaign?.products || []"
      :loading="pending"
      :columns="4"
      @retry="() => refresh()"
    />
  </div>
</template>
