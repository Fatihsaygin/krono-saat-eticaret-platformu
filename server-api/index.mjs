/**
 * ============================================================================
 * EXPRESS YEREL JSON API SUNUCUSU (server-api/index.mjs)
 * ----------------------------------------------------------------------------
 * SUNUM NOTU:
 * - Hazir json-server KULLANILMADI; ogrenci tarafindan Express ile yazildi.
 * - Port: 3001 (process.env.API_PORT ile degistirilebilir)
 * - CORS etkin, tum yanitlar tutarli { success, data, meta? } zarfindadir.
 * - Toplam 16 GET endpoint (PDF asgari gereksinimi: 12):
 *     1.  GET /api/health
 *     2.  GET /api/products                  (filtre, siralama, sayfalama)
 *     3.  GET /api/products/featured
 *     4.  GET /api/products/:id
 *     5.  GET /api/products/:id/related
 *     6.  GET /api/categories
 *     7.  GET /api/categories/:slug
 *     8.  GET /api/categories/:slug/products (filtre, siralama, sayfalama)
 *     9.  GET /api/brands
 *     10. GET /api/brands/:slug
 *     11. GET /api/brands/:slug/products     (filtre, siralama, sayfalama)
 *     12. GET /api/campaigns
 *     13. GET /api/campaigns/:slug
 *     14. GET /api/banners
 *     15. GET /api/search                    (arama, siralama, sayfalama)
 *     16. GET /api/search/suggestions
 * ============================================================================
 */
import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, 'data')

function readJson(fileName) {
  const fullPath = path.join(dataDir, fileName)
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'))
}

const products = readJson('products.json')
const categories = readJson('categories.json')
const brands = readJson('brands.json')
const campaigns = readJson('campaigns.json')
const banners = readJson('banners.json')
const suggestions = readJson('suggestions.json')

const app = express()
const PORT = Number(process.env.API_PORT) || 3001

app.use(cors())
app.use(express.json())

/**
 * Ortak filtreleme, siralama ve sayfalama motoru
 */
function queryProducts(source, query) {
  let result = [...source]

  if (query.category) {
    const slug = String(query.category).toLowerCase()
    result = result.filter((p) => p.categorySlug === slug)
  }

  if (query.brand) {
    const slugs = String(query.brand)
      .toLowerCase()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    if (slugs.length > 0) {
      result = result.filter((p) => slugs.includes(p.brandSlug))
    }
  }

  if (query.campaign) {
    const slug = String(query.campaign).toLowerCase()
    result = result.filter((p) => p.campaignSlugs.includes(slug))
  }

  if (query.search || query.q) {
    const term = String(query.search || query.q).trim().toLocaleLowerCase('tr-TR')
    if (term) {
      result = result.filter((p) => {
        const haystack = [
          p.name,
          p.sku,
          p.brandName,
          p.categoryName,
          p.shortDescription,
          ...p.tags,
          ...p.variants.map((v) => v.colorName)
        ]
          .join(' ')
          .toLocaleLowerCase('tr-TR')
        return haystack.includes(term)
      })
    }
  }

  if (query.minPrice !== undefined && query.minPrice !== '') {
    const min = Number(query.minPrice)
    if (!Number.isNaN(min)) {
      result = result.filter((p) => p.price >= min)
    }
  }

  if (query.maxPrice !== undefined && query.maxPrice !== '') {
    const max = Number(query.maxPrice)
    if (!Number.isNaN(max) && max > 0) {
      result = result.filter((p) => p.price <= max)
    }
  }

  if (query.strap) {
    const strap = String(query.strap).toLowerCase()
    result = result.filter((p) => p.strapType === strap)
  }

  if (query.waterResistance) {
    const water = String(query.waterResistance)
    result = result.filter((p) => p.waterResistance === water)
  }

  if (query.inStock === 'true') {
    result = result.filter((p) => p.inStock)
  }

  if (query.featured === 'true') {
    result = result.filter((p) => p.isFeatured)
  }

  const sort = String(query.sort || 'featured')
  switch (sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating-desc':
      result.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
      break
    case 'newest':
      result.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.id.localeCompare(b.id))
      break
    case 'discount-desc':
      result.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0))
      break
    case 'featured':
    default:
      result.sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          Number(b.isBestseller) - Number(a.isBestseller) ||
          b.rating - a.rating
      )
      break
  }

  const page = Math.max(1, Number(query.page) || 1)
  const limit = Math.min(48, Math.max(1, Number(query.limit) || 12))
  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * limit
  const items = result.slice(start, start + limit)

  return {
    items,
    meta: {
      total,
      page: safePage,
      limit,
      totalPages,
      hasNext: safePage < totalPages,
      hasPrev: safePage > 1
    }
  }
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'krono-catalog-api',
      counts: {
        products: products.length,
        categories: categories.length,
        brands: brands.length,
        campaigns: campaigns.length,
        banners: banners.length
      }
    }
  })
})

// 2. Ürün listesi (filtre + sıralama + sayfalama)
app.get('/api/products', (req, res) => {
  const { items, meta } = queryProducts(products, req.query)
  res.json({ success: true, data: items, meta })
})

// 3. Öne çıkan ürünler
app.get('/api/products/featured', (req, res) => {
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 8))
  const items = products.filter((p) => p.isFeatured || p.isBestseller).slice(0, limit)
  res.json({ success: true, data: items })
})

// 4. Tekil ürün detay
app.get('/api/products/:id', (req, res) => {
  const item = products.find(
    (p) => p.id === req.params.id || p.slug === req.params.id
  )
  if (!item) {
    return res.status(404).json({ success: false, message: 'Ürün bulunamadı.' })
  }
  return res.json({ success: true, data: item })
})

// 5. Benzer ürünler
app.get('/api/products/:id/related', (req, res) => {
  const current = products.find((p) => p.id === req.params.id)
  if (!current) {
    return res.status(404).json({ success: false, message: 'Ürün bulunamadı.' })
  }
  const limit = Math.min(12, Math.max(1, Number(req.query.limit) || 4))
  const related = products
    .filter(
      (p) =>
        p.id !== current.id &&
        (p.categorySlug === current.categorySlug || p.brandSlug === current.brandSlug)
    )
    .slice(0, limit)
  return res.json({ success: true, data: related })
})

// 6. Tüm kategoriler
app.get('/api/categories', (_req, res) => {
  res.json({ success: true, data: categories })
})

// 7. Tekil kategori bilgisi
app.get('/api/categories/:slug', (req, res) => {
  const category = categories.find((c) => c.slug === req.params.slug)
  if (!category) {
    return res.status(404).json({ success: false, message: 'Kategori bulunamadı.' })
  }
  return res.json({ success: true, data: category })
})

// 8. Kategoriye ait ürünler (filtre + sıralama + sayfalama)
app.get('/api/categories/:slug/products', (req, res) => {
  const category = categories.find((c) => c.slug === req.params.slug)
  if (!category) {
    return res.status(404).json({ success: false, message: 'Kategori bulunamadı.' })
  }
  const { items, meta } = queryProducts(products, {
    ...req.query,
    category: req.params.slug
  })
  return res.json({ success: true, data: items, meta })
})

// 9. Tüm markalar / alt seriler
app.get('/api/brands', (_req, res) => {
  res.json({ success: true, data: brands })
})

// 10. Tekil marka bilgisi
app.get('/api/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) {
    return res.status(404).json({ success: false, message: 'Marka bulunamadı.' })
  }
  return res.json({ success: true, data: brand })
})

// 11. Markaya ait ürünler (filtre + sıralama + sayfalama)
app.get('/api/brands/:slug/products', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) {
    return res.status(404).json({ success: false, message: 'Marka bulunamadı.' })
  }
  const { items, meta } = queryProducts(products, {
    ...req.query,
    brand: req.params.slug
  })
  return res.json({ success: true, data: items, meta })
})

// 12. Tüm kampanyalar
app.get('/api/campaigns', (_req, res) => {
  res.json({ success: true, data: campaigns })
})

// 13. Tekil kampanya detayı
app.get('/api/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) {
    return res.status(404).json({ success: false, message: 'Kampanya bulunamadı.' })
  }
  const related = products.filter((p) => p.campaignSlugs.includes(campaign.slug))
  return res.json({ success: true, data: { ...campaign, products: related } })
})

// 14. Ana sayfa hero bannerları
app.get('/api/banners', (_req, res) => {
  res.json({ success: true, data: banners })
})

// 15. Arama uç noktası (filtre + sıralama + sayfalama)
app.get('/api/search', (req, res) => {
  const { items, meta } = queryProducts(products, req.query)
  res.json({ success: true, data: items, meta })
})

// 16. Arama önerileri
app.get('/api/search/suggestions', (req, res) => {
  const q = String(req.query.q || '').trim().toLocaleLowerCase('tr-TR')
  if (!q) {
    return res.json({ success: true, data: suggestions.slice(0, 8) })
  }
  const matchedSuggestions = suggestions.filter(
    (s) =>
      s.label.toLocaleLowerCase('tr-TR').includes(q) ||
      s.query.toLocaleLowerCase('tr-TR').includes(q)
  )
  const matchedProducts = products
    .filter((p) => p.name.toLocaleLowerCase('tr-TR').includes(q))
    .slice(0, 5)
    .map((p) => ({
      query: p.name,
      label: `${p.name} (${p.categoryName})`,
      type: 'query',
      targetUrl: `/product/${p.id}`
    }))

  return res.json({
    success: true,
    data: [...matchedSuggestions, ...matchedProducts].slice(0, 8)
  })
})

// 404 Yakalayıcı
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'İstenen API ucu bulunamadı.' })
})

// Genel hata yakalayıcı
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err)
  res.status(500).json({ success: false, message: 'Sunucu içi bir hata oluştu.' })
})

app.listen(PORT, () => {
  console.log(`KRONO Express API calisiyor: http://localhost:${PORT}/api`)
  console.log(`Katalog: ${products.length} urun, ${categories.length} kategori, ${brands.length} marka`)
})
