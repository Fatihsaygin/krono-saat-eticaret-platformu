/**
 * ============================================================================
 * PINIA STORE #2: CATALOG STORE (stores/catalog.ts)
 * ----------------------------------------------------------------------------
 * AMAC: Express yerel JSON API'den gelen herkese acik katalog verilerini
 *       (kategoriler, markalar/seriler, kampanyalar, bannerlar, oneriler)
 *       global olarak onbellekte tutar.
 *
 * KULLANILDIGI ORGANISM / BILESENLER:
 * - SiteHeader.vue       -> Kategori ve marka menu baglantilari + arama onerileri
 * - MobileMenuDrawer.vue -> Mobil kategori ve marka listesi
 * - FilterSidebar.vue    -> Marka secenekleri
 *
 * KULLANILDIGI SAYFA / TEMPLATE'LER:
 * - pages/index.vue, pages/brands.vue, pages/campaigns.vue
 * - pages/category/[slug].vue, pages/brand/[slug].vue, pages/search.vue
 * - layouts/default.vue  -> Ilk acilista menu verilerini doldurur
 * ============================================================================
 */
import { defineStore } from 'pinia'
import type {
  ApiResponse,
  Brand,
  Campaign,
  Category,
  HeroBanner,
  SearchSuggestion
} from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<HeroBanner[]>([])
  const suggestions = ref<SearchSuggestion[]>([])
  const isLoaded = ref(false)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const getApiBase = (): string => {
    const config = useRuntimeConfig()
    return String(config.public.apiBase || 'http://localhost:3001/api')
  }

  async function fetchCatalogMeta(force = false): Promise<void> {
    if (isLoaded.value && !force) return
    isLoading.value = true
    error.value = null
    try {
      const base = getApiBase()
      const [catRes, brandRes, campRes, bannerRes, sugRes] = await Promise.all([
        $fetch<ApiResponse<Category[]>>(`${base}/categories`),
        $fetch<ApiResponse<Brand[]>>(`${base}/brands`),
        $fetch<ApiResponse<Campaign[]>>(`${base}/campaigns`),
        $fetch<ApiResponse<HeroBanner[]>>(`${base}/banners`),
        $fetch<ApiResponse<SearchSuggestion[]>>(`${base}/search/suggestions`)
      ])
      categories.value = catRes.data
      brands.value = brandRes.data
      campaigns.value = campRes.data
      banners.value = bannerRes.data
      suggestions.value = sugRes.data
      isLoaded.value = true
    } catch (err) {
      error.value = 'Katalog verileri alınamadı. Express API sunucusunun çalıştığından emin olun.'
      console.warn('[catalog store]', err)
    } finally {
      isLoading.value = false
    }
  }

  function findCategoryBySlug(slug: string): Category | undefined {
    return categories.value.find((c) => c.slug === slug)
  }

  function findBrandBySlug(slug: string): Brand | undefined {
    return brands.value.find((b) => b.slug === slug)
  }

  return {
    categories,
    brands,
    campaigns,
    banners,
    suggestions,
    isLoaded,
    isLoading,
    error,
    fetchCatalogMeta,
    findCategoryBySlug,
    findBrandBySlug
  }
})
