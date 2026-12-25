/**
 * COMPOSABLE #4: useProducts (composables/useProducts.ts)
 * Express yerel JSON API uzerinden urun, kategori, marka, kampanya, banner
 * ve arama onerisi cekme katmani. Tum donus tipleri strict TypeScript'tir.
 */
import type {
  ApiResponse,
  Brand,
  Campaign,
  Category,
  HeroBanner,
  PaginationMeta,
  Product,
  ProductListParams,
  SearchSuggestion
} from '~/types'

export interface ProductListResult {
  items: Product[]
  meta: PaginationMeta
}

export function useProducts() {
  const config = useRuntimeConfig()
  const base = String(config.public.apiBase || 'http://localhost:3001/api')

  function buildQuery(params: ProductListParams): Record<string, string | number | boolean> {
    const query: Record<string, string | number | boolean> = {}
    if (params.category) query.category = params.category
    if (params.brand) query.brand = params.brand
    if (params.campaign) query.campaign = params.campaign
    if (params.search) query.search = params.search
    if (params.minPrice !== undefined && params.minPrice > 0) query.minPrice = params.minPrice
    if (params.maxPrice !== undefined && params.maxPrice > 0) query.maxPrice = params.maxPrice
    if (params.strap) query.strap = params.strap
    if (params.waterResistance) query.waterResistance = params.waterResistance
    if (params.inStock) query.inStock = true
    if (params.featured) query.featured = true
    if (params.sort) query.sort = params.sort
    if (params.page) query.page = params.page
    if (params.limit) query.limit = params.limit
    return query
  }

  async function fetchProducts(params: ProductListParams = {}): Promise<ProductListResult> {
    const res = await $fetch<ApiResponse<Product[]>>(`${base}/products`, {
      query: buildQuery(params)
    })
    return {
      items: res.data,
      meta: res.meta || {
        total: res.data.length,
        page: 1,
        limit: res.data.length || 12,
        totalPages: 1,
        hasNext: false,
        hasPrev: false
      }
    }
  }

  async function fetchFeaturedProducts(limit = 8): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(`${base}/products/featured`, {
      query: { limit }
    })
    return res.data
  }

  async function fetchProductById(id: string): Promise<Product> {
    const res = await $fetch<ApiResponse<Product>>(`${base}/products/${id}`)
    return res.data
  }

  async function fetchRelatedProducts(id: string, limit = 4): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(`${base}/products/${id}/related`, {
      query: { limit }
    })
    return res.data
  }

  async function fetchCategories(): Promise<Category[]> {
    const res = await $fetch<ApiResponse<Category[]>>(`${base}/categories`)
    return res.data
  }

  async function fetchCategoryBySlug(slug: string): Promise<Category> {
    const res = await $fetch<ApiResponse<Category>>(`${base}/categories/${slug}`)
    return res.data
  }

  async function fetchBrands(): Promise<Brand[]> {
    const res = await $fetch<ApiResponse<Brand[]>>(`${base}/brands`)
    return res.data
  }

  async function fetchBrandBySlug(slug: string): Promise<Brand> {
    const res = await $fetch<ApiResponse<Brand>>(`${base}/brands/${slug}`)
    return res.data
  }

  async function fetchCampaigns(): Promise<Campaign[]> {
    const res = await $fetch<ApiResponse<Campaign[]>>(`${base}/campaigns`)
    return res.data
  }

  async function fetchCampaignBySlug(
    slug: string
  ): Promise<Campaign & { products: Product[] }> {
    const res = await $fetch<ApiResponse<Campaign & { products: Product[] }>>(
      `${base}/campaigns/${slug}`
    )
    return res.data
  }

  async function fetchBanners(): Promise<HeroBanner[]> {
    const res = await $fetch<ApiResponse<HeroBanner[]>>(`${base}/banners`)
    return res.data
  }

  async function fetchSearchSuggestions(q = ''): Promise<SearchSuggestion[]> {
    const res = await $fetch<ApiResponse<SearchSuggestion[]>>(`${base}/search/suggestions`, {
      query: q ? { q } : undefined
    })
    return res.data
  }

  return {
    fetchProducts,
    fetchFeaturedProducts,
    fetchProductById,
    fetchRelatedProducts,
    fetchCategories,
    fetchCategoryBySlug,
    fetchBrands,
    fetchBrandBySlug,
    fetchCampaigns,
    fetchCampaignBySlug,
    fetchBanners,
    fetchSearchSuggestions
  }
}
