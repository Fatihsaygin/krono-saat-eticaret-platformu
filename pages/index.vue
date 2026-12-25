<!--
  ============================================================================
  SAYFA (SSR): Ana Sayfa (pages/index.vue)
  ----------------------------------------------------------------------------
  RENDER MODU: SSR (routeRules: '/' -> ssr: true)
  TEMPLATE: layouts/default.vue
  KULLANDIGI STORE: catalog
  KULLANDIGI COMPOSABLE: useProducts (banner, kategori, marka, kampanya, urun)
  KULLANDIGI ORGANISM: HeroCarousel, ProductGrid
  KULLANDIGI ATOM: WatchIllustration, BaseBadge, BaseButton, BaseIcon
  ============================================================================
-->
<script setup lang="ts">
const { fetchBanners, fetchCategories, fetchBrands, fetchCampaigns, fetchFeaturedProducts } =
  useProducts()
const catalogStore = useCatalogStore()

const { data, error, refresh, pending } = await useAsyncData('home-page', async () => {
  const [banners, categories, brands, campaigns, featured] = await Promise.all([
    fetchBanners(),
    fetchCategories(),
    fetchBrands(),
    fetchCampaigns(),
    fetchFeaturedProducts(8)
  ])
  return { banners, categories, brands, campaigns, featured }
})

if (data.value) {
  catalogStore.categories = data.value.categories
  catalogStore.brands = data.value.brands
  catalogStore.campaigns = data.value.campaigns
  catalogStore.banners = data.value.banners
  catalogStore.isLoaded = true
}

useSeoMeta({
  title: 'Ana Sayfa',
  description:
    'KRONO Saat: G-CORE, B-ACTIVE, EDILINE, PRO-PEAK, SHINE-S ve VINTAGE-X serileri ile Casio ilhamlı eğitim e-ticaret klonu.',
  ogTitle: 'KRONO Saat — Saat & Teknoloji Mağazası',
  ogDescription: 'Dayanıklı dijital, kronograf, vintage ve outdoor saat koleksiyonları.'
})
</script>

<template>
  <div>
    <!-- Hero Vitrin Slider -->
    <HeroCarousel v-if="data?.banners.length" :banners="data.banners" />

    <!-- Hata mesaji (Express API kapaliysa) -->
    <div v-if="error" class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <ErrorState
        title="Katalog API bağlantısı kurulamadı"
        message="Express API sunucusunun çalıştığından emin olun (npm run api)."
        @retry="() => refresh()"
      />
    </div>

    <div v-else class="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6">
      <!-- 1. Seriler / Markalar (Casio alt serileri karsiligi) -->
      <section aria-labelledby="brands-heading">
        <div class="mb-6 flex items-end justify-between gap-4">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue">
              Koleksiyonlar
            </p>
            <h2 id="brands-heading" class="mt-1 text-2xl font-black text-brand-navy">
              Öne Çıkan Seriler
            </h2>
          </div>
          <NuxtLink to="/brands" class="text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline">
            Tüm Seriler →
          </NuxtLink>
        </div>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          <NuxtLink
            v-for="brand in data?.brands"
            :key="brand.slug"
            :to="`/brand/${brand.slug}`"
            class="group flex flex-col items-center border border-gray-200 bg-white p-4 text-center transition-all hover:border-brand-navy hover:shadow-sm"
          >
            <WatchIllustration
              :watch-style="brand.watchStyle"
              :case-hex="brand.primaryColor"
              :dial-hex="brand.primaryColor"
              :accent-hex="brand.accentColor"
              :strap-hex="brand.primaryColor"
              :brand-label="brand.name"
              size-class="h-16 w-16 transition-transform group-hover:scale-105"
            />
            <span class="mt-2 text-xs font-black tracking-wider text-brand-navy">
              {{ brand.name }}
            </span>
            <span class="mt-0.5 text-[10px] text-gray-500">
              {{ brand.productCount }} model
            </span>
          </NuxtLink>
        </div>
      </section>

      <!-- 2. Kategoriler -->
      <section aria-labelledby="categories-heading">
        <div class="mb-6 flex items-end justify-between gap-4">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue">
              Hızlı Keşfet
            </p>
            <h2 id="categories-heading" class="mt-1 text-2xl font-black text-brand-navy">
              Kategoriler
            </h2>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <NuxtLink
            v-for="cat in data?.categories"
            :key="cat.slug"
            :to="`/category/${cat.slug}`"
            class="group flex flex-col justify-between border border-gray-200 bg-brand-surface p-5 transition-colors hover:border-brand-navy hover:bg-white"
          >
            <div class="flex items-start justify-between gap-2">
              <span class="text-sm font-bold text-brand-navy group-hover:text-brand-blue">
                {{ cat.name }}
              </span>
              <BaseIcon name="chevron-right" :size="16" class="text-gray-400 group-hover:text-brand-blue" />
            </div>
            <div class="mt-4 flex items-end justify-between">
              <span class="text-xs text-gray-500">{{ cat.productCount }} ürün</span>
              <WatchIllustration
                :watch-style="cat.watchStyle"
                :case-hex="cat.accentColor"
                :dial-hex="cat.accentColor"
                accent-hex="#f8fafc"
                :strap-hex="cat.accentColor"
                :brand-label="cat.shortLabel"
                size-class="h-14 w-14"
              />
            </div>
          </NuxtLink>
        </div>
      </section>

      <!-- 3. One Cikan Urunler -->
      <section aria-labelledby="featured-heading">
        <div class="mb-6 flex items-end justify-between gap-4">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue">
              Vitrin
            </p>
            <h2 id="featured-heading" class="mt-1 text-2xl font-black text-brand-navy">
              Öne Çıkan Modeller
            </h2>
          </div>
          <NuxtLink to="/search" class="text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline">
            Tüm Ürünleri Gör →
          </NuxtLink>
        </div>

        <ProductGrid
          :products="data?.featured || []"
          :loading="pending"
          :columns="4"
        />
      </section>

      <!-- 4. Kampanya Bannerlari -->
      <section aria-labelledby="campaigns-heading">
        <div class="mb-6 flex items-end justify-between gap-4">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">
              Fırsatlar
            </p>
            <h2 id="campaigns-heading" class="mt-1 text-2xl font-black text-brand-navy">
              Güncel Kampanyalar
            </h2>
          </div>
          <NuxtLink to="/campaigns" class="text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline">
            Tüm Kampanyalar →
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <NuxtLink
            v-for="camp in data?.campaigns"
            :key="camp.slug"
            :to="`/campaign/${camp.slug}`"
            class="group flex items-center justify-between gap-4 p-6 text-white transition-opacity hover:opacity-95 sm:p-8"
            :style="{ backgroundColor: camp.bgColor }"
          >
            <div class="space-y-2.5">
              <BaseBadge variant="danger">{{ camp.badgeText }}</BaseBadge>
              <h3 class="text-xl font-black sm:text-2xl">{{ camp.title }}</h3>
              <p class="max-w-sm text-xs text-slate-200 sm:text-sm">{{ camp.subtitle }}</p>
              <p class="pt-1 text-xs font-bold uppercase tracking-wider text-sky-300">
                Kupon: {{ camp.couponCode }} · İncele →
              </p>
            </div>
            <WatchIllustration
              :watch-style="camp.watchStyle"
              case-hex="#f8fafc"
              :dial-hex="camp.bgColor"
              :accent-hex="camp.accentColor"
              strap-hex="#1f2937"
              brand-label="KRONO"
              size-class="hidden h-28 w-28 shrink-0 sm:block"
            />
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>
