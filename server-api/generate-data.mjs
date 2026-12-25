/**
 * ============================================================================
 * SENTETIK KATALOG VERI URETICISI (server-api/generate-data.mjs)
 * ----------------------------------------------------------------------------
 * SUNUM NOTU:
 * - Telif ve etik kurallari geregi gercek Casio API'sine istek (scraping)
 *   atilmaz; tum veriler egitim amacli olarak yerel .json dosyalarina uretilir.
 * - Cikti:
 *     * 10 kategori  (categories.json)
 *     * 8 marka/seri (brands.json)
 *     * 108 urun     (products.json) — her urunun varyanti, teknik ozelligi var
 *     * 4 kampanya   (campaigns.json)
 *     * 4 banner     (banners.json)
 *     * 12 oneri     (suggestions.json)
 * ============================================================================
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, 'data')

fs.mkdirSync(dataDir, { recursive: true })

const categories = [
  {
    slug: 'erkek-saat',
    name: 'Erkek Saat',
    shortLabel: 'Erkek',
    description: 'Dayanıklı, şık ve fonksiyonel erkek kol saatleri.',
    watchStyle: 'round-chrono',
    accentColor: '#0b2240'
  },
  {
    slug: 'kadin-saat',
    name: 'Kadın Saat',
    shortLabel: 'Kadın',
    description: 'Zarif kadranlar ve günlük kullanıma uygun kompakt modeller.',
    watchStyle: 'dress-analog',
    accentColor: '#8b4f6e'
  },
  {
    slug: 'dijital-saat',
    name: 'Dijital Saat',
    shortLabel: 'Dijital',
    description: 'Kronometre, alarm ve LED aydınlatmalı net LCD ekranlı modeller.',
    watchStyle: 'octagon-digital',
    accentColor: '#0032a0'
  },
  {
    slug: 'analog-saat',
    name: 'Analog Saat',
    shortLabel: 'Analog',
    description: 'Zamansız ibreli tasarım, çelik ve deri kordon seçenekleri.',
    watchStyle: 'dress-analog',
    accentColor: '#1f2937'
  },
  {
    slug: 'vintage-retro',
    name: 'Vintage & Retro',
    shortLabel: 'Vintage',
    description: '80’ler ve 90’lardan ilham alan ikonik köşeli dijital tasarımlar.',
    watchStyle: 'retro-rect',
    accentColor: '#b45309'
  },
  {
    slug: 'kronograf',
    name: 'Kronograf',
    shortLabel: 'Kronograf',
    description: 'Çoklu alt kadranlı, takimetreli hassas zaman ölçüm saatleri.',
    watchStyle: 'round-chrono',
    accentColor: '#0f172a'
  },
  {
    slug: 'outdoor-spor',
    name: 'Outdoor & Spor',
    shortLabel: 'Outdoor',
    description: 'Pusula, barometre ve 20 ATM suya dayanıklı macera saatleri.',
    watchStyle: 'outdoor-sensor',
    accentColor: '#14532d'
  },
  {
    slug: 'akilli-bluetooth',
    name: 'Bluetooth Bağlantılı',
    shortLabel: 'Bluetooth',
    description: 'Akıllı telefon eşleştirme, adım sayar ve otomatik saat ayarı.',
    watchStyle: 'smart-square',
    accentColor: '#1d4ed8'
  },
  {
    slug: 'hesap-makinesi',
    name: 'Hesap Makineleri',
    shortLabel: 'Hesap Mak.',
    description: 'Bilimsel, mühendislik ve ofis kullanımı için güvenilir modeller.',
    watchStyle: 'calculator',
    accentColor: '#374151'
  },
  {
    slug: 'aksesuar-kordon',
    name: 'Kordon & Aksesuar',
    shortLabel: 'Aksesuar',
    description: 'Yedek silikon, çelik ve kumaş kordonlar ile koruyucu aksesuarlar.',
    watchStyle: 'strap',
    accentColor: '#4b5563'
  }
]

const brands = [
  {
    slug: 'g-core',
    name: 'G-CORE',
    tagline: 'Darbeye dayanıklı ikon',
    description: 'Şok emici gövde yapısı ve 20 ATM su geçirmezliğiyle en zorlu koşullara hazır seri.',
    watchStyle: 'octagon-digital',
    primaryColor: '#111827',
    accentColor: '#d9261c'
  },
  {
    slug: 'b-active',
    name: 'B-ACTIVE',
    tagline: 'Kompakt, renkli, güçlü',
    description: 'Günlük spor stiline uygun hafif ve darbeye dayanıklı kompakt tasarımlar.',
    watchStyle: 'baby-compact',
    primaryColor: '#be185d',
    accentColor: '#f472b6'
  },
  {
    slug: 'ediline',
    name: 'EDILINE',
    tagline: 'Hız ve hassasiyet',
    description: 'Motor sporlarından ilham alan metal kronograf ve Bluetooth destekli modeller.',
    watchStyle: 'round-chrono',
    primaryColor: '#0b2240',
    accentColor: '#0284c7'
  },
  {
    slug: 'pro-peak',
    name: 'PRO-PEAK',
    tagline: 'Doğaya meydan oku',
    description: 'Üçlü sensör, altimetre, barometre ve pusula özellikli outdoor serisi.',
    watchStyle: 'outdoor-sensor',
    primaryColor: '#14532d',
    accentColor: '#eab308'
  },
  {
    slug: 'shine-s',
    name: 'SHINE-S',
    tagline: 'Zarif ışıltı',
    description: 'İnce kasa profili, safir cam ve minimalist kadranlarıyla zarif koleksiyon.',
    watchStyle: 'dress-analog',
    primaryColor: '#7c3a57',
    accentColor: '#d4af37'
  },
  {
    slug: 'vintage-x',
    name: 'VINTAGE-X',
    tagline: 'Zamansız retro çizgi',
    description: 'İkonik sekizgen ve dikdörtgen dijital kasa formunu modern detaylarla buluşturur.',
    watchStyle: 'retro-rect',
    primaryColor: '#78350f',
    accentColor: '#f59e0b'
  },
  {
    slug: 'classic',
    name: 'CLASSIC',
    tagline: 'Her gün, her an',
    description: 'Sade, ulaşılabilir ve uzun pil ömürlü günlük dijital/analog modeller.',
    watchStyle: 'calculator',
    primaryColor: '#374151',
    accentColor: '#0032a0'
  },
  {
    slug: 'enticer-m',
    name: 'ENTICER-M',
    tagline: 'Modern klasik analog',
    description: 'İş ve günlük kombinlere uyum sağlayan paslanmaz çelik ve deri kordonlu saatler.',
    watchStyle: 'sport-analog-digital',
    primaryColor: '#1e293b',
    accentColor: '#38bdf8'
  }
]

const campaigns = [
  {
    slug: 'kis-sezonu-indirimi',
    title: 'Kış Sezonu Fırsatları',
    subtitle: 'Seçili G-CORE ve EDILINE serilerinde %25’e varan indirim',
    description:
      'Yeni sezona özel seçili dayanıklı ve kronograf modellerde sepette geçerli indirimleri kaçırmayın. Ücretsiz kargo ve 2 yıl garanti dahildir.',
    badgeText: '%25 İndirim',
    discountLabel: '%25’e varan',
    couponCode: 'KRONO10',
    endsAt: '2026-12-31T23:59:59.000Z',
    bgColor: '#0b2240',
    accentColor: '#d9261c',
    watchStyle: 'octagon-digital'
  },
  {
    slug: 'vintage-ikonlar',
    title: 'Retro İkonlar Koleksiyonu',
    subtitle: 'VINTAGE-X serisinin altın, gümüş ve mat siyah klasikleri',
    description:
      '80’ler dijital mirasını bileğinizde taşıyın. Hafif çelik kordon ve uzun pil ömrüyle günlük stilin vazgeçilmez parçası.',
    badgeText: 'Özel Seri',
    discountLabel: '%15 İndirim',
    couponCode: 'RETRO15',
    endsAt: '2027-01-31T23:59:59.000Z',
    bgColor: '#1f2937',
    accentColor: '#f59e0b',
    watchStyle: 'retro-rect'
  },
  {
    slug: 'outdoor-macera',
    title: 'Outdoor & Keşif Haftası',
    subtitle: 'PRO-PEAK sensörlü modellerde ücretsiz yedek kordon fırsatı',
    description:
      'Doğa yürüyüşü, kamp ve su sporları için geliştirilmiş pusula, barometre ve termometre özellikli saatleri keşfedin.',
    badgeText: 'Outdoor',
    discountLabel: '%20 İndirim',
    couponCode: 'PEAK20',
    endsAt: '2027-02-15T23:59:59.000Z',
    bgColor: '#14532d',
    accentColor: '#facc15',
    watchStyle: 'outdoor-sensor'
  },
  {
    slug: 'ogrenci-teknoloji',
    title: 'Kampüs & Ofis Paketi',
    subtitle: 'Bilimsel hesap makineleri ve Bluetooth serilerde özel fiyat',
    description:
      'Mühendislik ve sınav dönemlerinin vazgeçilmez hesap makineleri ile Bluetooth bağlantılı akıllı saatlerde kampüs indirimi.',
    badgeText: 'Kampüs',
    discountLabel: '%10 Ekstra',
    couponCode: 'KAMPUS10',
    endsAt: '2027-03-01T23:59:59.000Z',
    bgColor: '#0032a0',
    accentColor: '#38bdf8',
    watchStyle: 'calculator'
  }
]

const banners = [
  {
    id: 'banner-1',
    eyebrow: 'YENİ G-CORE SERİSİ',
    title: 'Zorlu Koşullara Karşı Sekizgen Güç',
    subtitle:
      'Karbon çekirdek koruma, 20 ATM su geçirmezlik ve 3 yıllık pil ömrüyle şehirde ve doğada yanınızda.',
    ctaLabel: 'G-CORE Modellerini İncele',
    ctaLink: '/brand/g-core',
    secondaryCtaLabel: 'Tüm Dijital Saatler',
    secondaryCtaLink: '/category/dijital-saat',
    bgTheme: 'dark',
    watchStyle: 'octagon-digital',
    caseHex: '#18181b',
    dialHex: '#0f172a',
    accentHex: '#ef4444',
    strapHex: '#111827'
  },
  {
    id: 'banner-2',
    eyebrow: 'EDILINE KRONOGRAF',
    title: 'Hız ve Hassasiyetin Metal Yorumu',
    subtitle:
      'Safir cam, güneş enerjili mekanizma ve akıllı telefon eşleştirmesi ile her saniye kontrol altında.',
    ctaLabel: 'EDILINE Serisi',
    ctaLink: '/brand/ediline',
    secondaryCtaLabel: 'Kronografları Gör',
    secondaryCtaLink: '/category/kronograf',
    bgTheme: 'blue',
    watchStyle: 'round-chrono',
    caseHex: '#cbd5e1',
    dialHex: '#0b2240',
    accentHex: '#38bdf8',
    strapHex: '#94a3b8'
  },
  {
    id: 'banner-3',
    eyebrow: 'VINTAGE-X KOLEKSİYONU',
    title: '80’lerin İkonu Yeniden Doğuyor',
    subtitle:
      'Ultra ince çelik kordon, LED arka aydınlatma ve nostaljik dijital kadranla sade zarafet.',
    ctaLabel: 'Retro Seriyi Keşfet',
    ctaLink: '/category/vintage-retro',
    secondaryCtaLabel: 'Kampanyaya Git',
    secondaryCtaLink: '/campaign/vintage-ikonlar',
    bgTheme: 'light',
    watchStyle: 'retro-rect',
    caseHex: '#d4af37',
    dialHex: '#1e293b',
    accentHex: '#f59e0b',
    strapHex: '#c8a232'
  },
  {
    id: 'banner-4',
    eyebrow: 'PRO-PEAK OUTDOOR',
    title: 'Zirveye Çıkarken Güvenilir Rehberin',
    subtitle:
      'Altimetre, barometre, dijital pusula ve -10°C soğuğa dayanıklı ekran tek bir gövdede.',
    ctaLabel: 'Outdoor Saatleri',
    ctaLink: '/category/outdoor-spor',
    secondaryCtaLabel: 'PRO-PEAK Markası',
    secondaryCtaLink: '/brand/pro-peak',
    bgTheme: 'crimson',
    watchStyle: 'outdoor-sensor',
    caseHex: '#1f2937',
    dialHex: '#052e16',
    accentHex: '#eab308',
    strapHex: '#365314'
  }
]

const suggestions = [
  { query: 'G-CORE', label: 'G-CORE Darbeye Dayanıklı Seri', type: 'brand', targetUrl: '/brand/g-core' },
  { query: 'EDILINE', label: 'EDILINE Kronograf', type: 'brand', targetUrl: '/brand/ediline' },
  { query: 'VINTAGE-X', label: 'VINTAGE-X Retro Saatler', type: 'brand', targetUrl: '/brand/vintage-x' },
  { query: 'PRO-PEAK', label: 'PRO-PEAK Outdoor Sensörlü', type: 'brand', targetUrl: '/brand/pro-peak' },
  { query: 'dijital', label: 'Dijital Saat', type: 'category', targetUrl: '/category/dijital-saat' },
  { query: 'kronograf', label: 'Kronograf Modeller', type: 'category', targetUrl: '/category/kronograf' },
  { query: 'hesap', label: 'Bilimsel Hesap Makinesi', type: 'category', targetUrl: '/category/hesap-makinesi' },
  { query: 'kordon', label: 'Yedek Kordon & Aksesuar', type: 'category', targetUrl: '/category/aksesuar-kordon' },
  { query: 'çelik', label: 'Çelik Kordonlu Saatler', type: 'query', targetUrl: '/search?q=%C3%A7elik' },
  { query: 'altın', label: 'Altın Tonlu Modeller', type: 'query', targetUrl: '/search?q=alt%C4%B1n' },
  { query: 'bluetooth', label: 'Bluetooth Bağlantılı Saatler', type: 'query', targetUrl: '/search?q=bluetooth' },
  { query: 'siyah', label: 'Mat Siyah Koleksiyon', type: 'query', targetUrl: '/search?q=siyah' }
]

const colorPalettes = [
  { colorName: 'Mat Siyah', colorHex: '#18181b', dialHex: '#0f172a', accentHex: '#ef4444', strapHex: '#111827' },
  { colorName: 'Gece Laciverti', colorHex: '#0b2240', dialHex: '#0f294a', accentHex: '#38bdf8', strapHex: '#0b2240' },
  { colorName: 'Fırçalanmış Gümüş', colorHex: '#cbd5e1', dialHex: '#1e293b', accentHex: '#0032a0', strapHex: '#94a3b8' },
  { colorName: 'Altın', colorHex: '#d4af37', dialHex: '#1f2937', accentHex: '#f59e0b', strapHex: '#b89428' },
  { colorName: 'Haki Yeşil', colorHex: '#3f5233', dialHex: '#1a2e05', accentHex: '#eab308', strapHex: '#365314' },
  { colorName: 'Kutup Beyazı', colorHex: '#e2e8f0', dialHex: '#334155', accentHex: '#0ea5e9', strapHex: '#cbd5e1' },
  { colorName: 'Bordo', colorHex: '#7f1d1d', dialHex: '#450a0a', accentHex: '#f87171', strapHex: '#5c1414' },
  { colorName: 'Pembe Altın', colorHex: '#c0848a', dialHex: '#fdf2f8', accentHex: '#9d174d', strapHex: '#b8767d' },
  { colorName: 'Bakır Kahve', colorHex: '#7c4a2d', dialHex: '#1c1917', accentHex: '#d97706', strapHex: '#57331e' },
  { colorName: 'Buz Mavisi', colorHex: '#3b82f6', dialHex: '#0c4a6e', accentHex: '#bae6fd', strapHex: '#1d4ed8' }
]

const categoryConfig = {
  'erkek-saat': {
    prefixes: ['GA-21', 'EFR-S', 'MTP-V', 'DW-56', 'MTG-B', 'EFB-7', 'PRW-6', 'AW-50', 'MRG-B', 'GMA-S', 'MDV-1'],
    models: ['Karbon Seri', 'Klasik Çelik', 'Urban Chronos', 'Gece Edition', 'Sport Line', 'Slim Steel', 'Titan Force', 'Apex Dial', 'Heritage', 'Stealth', 'Horizon'],
    brands: ['g-core', 'ediline', 'enticer-m', 'pro-peak', 'classic'],
    styles: ['round-chrono', 'sport-analog-digital', 'octagon-digital', 'dress-analog'],
    straps: ['paslanmaz-celik', 'silikon', 'deri', 'recine'],
    waters: ['10 ATM', '20 ATM', '5 ATM'],
    basePrice: 3490,
    diameter: [41, 45]
  },
  'kadin-saat': {
    prefixes: ['SHE-4', 'LTP-V', 'BGD-5', 'BGA-2', 'LA-67', 'SHE-3', 'LTP-B', 'GMD-S', 'LA-20', 'BGA-3', 'SHE-5'],
    models: ['Pearl Shine', 'Rose Classic', 'Mini Octagon', 'Petal Quartz', 'Satin Dial', 'Grace Slim', 'Soft Tone', 'Aura Steel', 'Silk Edge', 'Lumi Compact', 'Velvet'],
    brands: ['shine-s', 'b-active', 'vintage-x', 'enticer-m'],
    styles: ['dress-analog', 'baby-compact', 'retro-rect'],
    straps: ['paslanmaz-celik', 'deri', 'silikon'],
    waters: ['3 ATM', '5 ATM', '10 ATM'],
    basePrice: 2890,
    diameter: [28, 36]
  },
  'dijital-saat': {
    prefixes: ['DW-56', 'GW-M5', 'AE-12', 'W-218', 'F-91W', 'GD-35', 'DB-36', 'W-800', 'GBD-2', 'BGD-5', 'SGW-1'],
    models: ['Solar Square', 'Dual Time', 'LED Matrix', 'Chrono Alarm', 'Tough LCD', 'World Timer', 'Stealth Digi', 'Wave Ceptor', 'Retro Block', 'Step Track', 'Pulse LED'],
    brands: ['g-core', 'b-active', 'classic', 'vintage-x'],
    styles: ['octagon-digital', 'retro-rect', 'smart-square'],
    straps: ['recine', 'silikon', 'paslanmaz-celik'],
    waters: ['5 ATM', '10 ATM', '20 ATM'],
    basePrice: 1490,
    diameter: [36, 44]
  },
  'analog-saat': {
    prefixes: ['MTP-1', 'LTP-1', 'EFV-1', 'SHE-4', 'MTP-E', 'BEM-S', 'MTP-B', 'LTP-E', 'MTS-1', 'EFB-1', 'MTP-M'],
    models: ['Minimal Index', 'Roman Classic', 'Sapphire Flat', 'Sunray Blue', 'Leather Dress', 'Executive', 'Clear View', 'Office Slim', 'Clean Bezel', 'Steel Mesh', 'Timeless'],
    brands: ['enticer-m', 'shine-s', 'classic', 'ediline'],
    styles: ['dress-analog'],
    straps: ['deri', 'paslanmaz-celik', 'titanyum'],
    waters: ['3 ATM', '5 ATM', '10 ATM'],
    basePrice: 2690,
    diameter: [34, 42]
  },
  'vintage-retro': {
    prefixes: ['A-168', 'A-158', 'LA-67', 'AQ-23', 'CA-53', 'A-700', 'B-640', 'A-100', 'DBC-3', 'A-500', 'AQ-80'],
    models: ['Gold Icon', 'Silver Mesh', 'Calc Watch', 'Dual Retro', 'Micro Thin', 'Chrome 80s', 'Illuminator', 'World Map', 'Data Bank', 'Arcade', 'Classic Edge'],
    brands: ['vintage-x', 'classic'],
    styles: ['retro-rect'],
    straps: ['paslanmaz-celik', 'recine'],
    waters: ['3 ATM', '5 ATM'],
    basePrice: 1790,
    diameter: [33, 37]
  },
  'kronograf': {
    prefixes: ['EFV-6', 'EFS-S', 'EQB-2', 'EFR-5', 'ECB-9', 'EFB-7', 'EFS-5', 'EQS-9', 'EFR-S', 'ECB-2', 'EQB-1'],
    models: ['Tachymeter GT', 'Solar Drive', 'Carbon Dial', 'Pit Lane', 'Speed Master', 'Aero Chrono', 'Motorsport', 'Apex Racer', 'Three-Eye', 'Titanium Pro', 'Circuit'],
    brands: ['ediline', 'enticer-m'],
    styles: ['round-chrono', 'sport-analog-digital'],
    straps: ['paslanmaz-celik', 'deri', 'titanyum', 'silikon'],
    waters: ['10 ATM', '20 ATM'],
    basePrice: 5490,
    diameter: [42, 46]
  },
  'outdoor-spor': {
    prefixes: ['PRG-3', 'PRW-6', 'PRT-B', 'GG-B1', 'SGW-4', 'GPR-H', 'PRO-5', 'PRG-2', 'GWG-2', 'PRW-3', 'DW-H5'],
    models: ['Alti Compass', 'Triple Sensor', 'Mud Resist', 'Trail Solar', 'Summit X', 'Ranger Pro', 'Canyon LED', 'Trek Field', 'Alpine Master', 'Baro Track', 'Basecamp'],
    brands: ['pro-peak', 'g-core'],
    styles: ['outdoor-sensor', 'octagon-digital'],
    straps: ['silikon', 'kumas', 'recine'],
    waters: ['10 ATM', '20 ATM'],
    basePrice: 6890,
    diameter: [45, 50]
  },
  'akilli-bluetooth': {
    prefixes: ['GBD-2', 'ECB-2', 'PRT-B', 'DW-H5', 'BSA-B', 'ABL-1', 'GBA-9', 'EQB-1', 'GBD-H', 'WSB-1', 'GAB-2'],
    models: ['Sync Pulse', 'Step Link', 'Mobile Time', 'Run Coach', 'Smart Octagon', 'Auto Adjust', 'Phone Finder', 'Fit Tracker', 'Active Link', 'Solar Sync', 'Connect'],
    brands: ['g-core', 'ediline', 'pro-peak', 'b-active'],
    styles: ['smart-square', 'octagon-digital', 'round-chrono'],
    straps: ['silikon', 'paslanmaz-celik', 'recine'],
    waters: ['10 ATM', '20 ATM'],
    basePrice: 5990,
    diameter: [41, 46]
  },
  'hesap-makinesi': {
    prefixes: ['FX-99', 'FX-82', 'FX-57', 'MS-20', 'JW-20', 'DJ-12', 'FX-CG', 'SL-31', 'MX-12', 'DH-12'],
    models: ['ClassWiz Pro', 'Bilimsel Plus', 'Mühendis FX', 'Masaüstü Ofis', 'Check & Correct', 'Grafik Ekran', 'Solar Cep', '12 Hane Büyük', 'Matris Seri', 'Sınav Onaylı'],
    brands: ['classic'],
    styles: ['calculator'],
    straps: ['recine'],
    waters: ['Yok'],
    basePrice: 590,
    diameter: [78, 120]
  },
  'aksesuar-kordon': {
    prefixes: ['KRD-2', 'STR-1', 'SLK-2', 'CLB-2', 'NTO-2', 'DRI-2', 'KLP-1', 'KOR-1', 'STD-1', 'TRV-1'],
    models: ['22mm Silikon Kordon', 'Çelik Hasır Kordon', 'NATO Kumaş Kayış', 'Deri Klasik Kordon', '20mm Reçine Yedek', 'Titanyum Toka Seti', 'Kasa Koruyucu', 'Saat Kutusu', 'Seyahat Kılıfı', 'Yaylı Pim Seti'],
    brands: ['classic', 'g-core', 'ediline', 'vintage-x'],
    styles: ['strap'],
    straps: ['silikon', 'paslanmaz-celik', 'kumas', 'deri', 'titanyum'],
    waters: ['Yok'],
    basePrice: 490,
    diameter: [20, 22]
  }
}

const brandMap = Object.fromEntries(brands.map((b) => [b.slug, b]))
const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c]))

const products = []
let seq = 1

for (const category of categories) {
  const cfg = categoryConfig[category.slug]
  const count = cfg.prefixes.length // 11 * 8 + 10 * 2 = 108 products!

  for (let i = 0; i < count; i++) {
    const id = `prd-${String(seq).padStart(3, '0')}`
    const brandSlug = cfg.brands[i % cfg.brands.length]
    const brand = brandMap[brandSlug]
    const style = cfg.styles[i % cfg.styles.length]
    const strap = cfg.straps[i % cfg.straps.length]
    const water = cfg.waters[i % cfg.waters.length]
    const prefix = cfg.prefixes[i]
    const modelName = cfg.models[i]
    const sku = `${prefix}${i + 1}-${(seq % 9) + 1}ER`
    const name = `${brand.name} ${modelName} ${prefix}${i + 1}`

    const priceStep = (i * 340 + (seq % 5) * 180)
    const rawPrice = cfg.basePrice + priceStep
    const price = Math.round(rawPrice / 10) * 10

    const hasDiscount = i % 3 === 0 || i % 7 === 0
    const discountPercent = hasDiscount ? [10, 15, 20, 25][i % 4] : undefined
    const originalPrice = discountPercent
      ? Math.round((price / (1 - discountPercent / 100)) / 10) * 10
      : undefined

    const diameter =
      cfg.diameter[0] + Math.round(((cfg.diameter[1] - cfg.diameter[0]) * (i % 5)) / 4)
    const weight =
      category.slug === 'hesap-makinesi'
        ? 95 + (i % 4) * 35
        : category.slug === 'aksesuar-kordon'
          ? 22 + (i % 5) * 8
          : 44 + (i % 6) * 14

    const variantCount = category.slug === 'hesap-makinesi' ? 2 : 3
    const variants = Array.from({ length: variantCount }, (_, vIdx) => {
      const palette = colorPalettes[(seq + vIdx * 3) % colorPalettes.length]
      return {
        id: `${id}-v${vIdx + 1}`,
        colorName: palette.colorName,
        colorHex: palette.colorHex,
        dialHex: palette.dialHex,
        accentHex: palette.accentHex,
        strapHex: palette.strapHex,
        stock: vIdx === 0 && seq % 19 === 0 ? 0 : 4 + ((seq + vIdx * 5) % 18),
        priceDelta: vIdx === 2 && category.slug !== 'aksesuar-kordon' ? 250 : 0
      }
    })

    const inStock = variants.some((v) => v.stock > 0)
    const isNew = i < 3
    const isFeatured = i === 0 || i === 3 || (seq % 10 === 0)
    const isBestseller = i === 1 || i === 4 || (seq % 8 === 0)

    const campaignSlugs = []
    if (hasDiscount && (brandSlug === 'g-core' || brandSlug === 'ediline')) {
      campaignSlugs.push('kis-sezonu-indirimi')
    }
    if (category.slug === 'vintage-retro' || brandSlug === 'vintage-x') {
      campaignSlugs.push('vintage-ikonlar')
    }
    if (category.slug === 'outdoor-spor' || brandSlug === 'pro-peak') {
      campaignSlugs.push('outdoor-macera')
    }
    if (category.slug === 'hesap-makinesi' || category.slug === 'akilli-bluetooth') {
      campaignSlugs.push('ogrenci-teknoloji')
    }

    const strapLabelMap = {
      silikon: 'Silikon',
      'paslanmaz-celik': 'Paslanmaz Çelik',
      deri: 'Hakiki Deri',
      kumas: 'NATO Kumaş',
      titanyum: 'Titanyum',
      recine: 'Dayanıklı Reçine'
    }

    const specs =
      category.slug === 'hesap-makinesi'
        ? [
            { label: 'Ekran', value: 'Doğal Ders Kitabı Görünümü (LCD)' },
            { label: 'Fonksiyon Sayısı', value: `${252 + i * 24} Fonksiyon` },
            { label: 'Güç Kaynağı', value: 'Güneş Enerjisi + Pil' },
            { label: 'Boyutlar', value: `${diameter} × 165 × 11 mm` },
            { label: 'Ağırlık', value: `${weight} g` },
            { label: 'Garanti', value: '2 Yıl Resmi Garanti' }
          ]
        : category.slug === 'aksesuar-kordon'
          ? [
              { label: 'Malzeme', value: strapLabelMap[strap] },
              { label: 'Genişlik', value: `${diameter} mm` },
              { label: 'Uyumluluk', value: 'Standart yaylı pimli tüm kasalar' },
              { label: 'Toka Tipi', value: 'Paslanmaz çelik pim toka' },
              { label: 'Ağırlık', value: `${weight} g` },
              { label: 'Garanti', value: '1 Yıl Garanti' }
            ]
          : [
              { label: 'Seri / Marka', value: brand.name },
              { label: 'Kasa Çapı', value: `${diameter} mm` },
              { label: 'Kordon Malzemesi', value: strapLabelMap[strap] },
              { label: 'Su Geçirmezlik', value: water },
              { label: 'Cam Tipi', value: i % 3 === 0 ? 'Safir Kristal Cam' : 'Mineral Cam' },
              { label: 'Pil Ömrü', value: i % 4 === 0 ? 'Güneş Enerjili (Tough Solar)' : `${2 + (i % 4)} Yıl` },
              { label: 'Ağırlık', value: `${weight} g` },
              { label: 'Garanti', value: '2 Yıl KRONO Türkiye Garantili' }
            ]

    const rating = Number((4.1 + ((seq * 7) % 9) * 0.1).toFixed(1))
    const reviewCount = 6 + ((seq * 13) % 84)

    products.push({
      id,
      sku,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      shortDescription: `${brand.tagline}. ${strapLabelMap[strap]} yapısı ve ${water === 'Yok' ? 'uzun ömürlü malzeme' : `${water} su dayanımı`} ile günlük kullanıma hazır.`,
      description: `${brand.name} koleksiyonunun öne çıkan üyesi ${modelName}, modern tasarım çizgisini yüksek dayanıklılıkla birleştirir. Hassas mekanizması, okunabilir kadran düzeni ve ergonomik gövde yapısı sayesinde hem şehir yaşamında hem de hareketli günlerde konforlu bir deneyim sunar. Eğitim amaçlı hazırlanan bu katalogda tüm teknik veriler örnekleme amacıyla üretilmiştir.`,
      price,
      ...(originalPrice ? { originalPrice, discountPercent } : {}),
      categorySlug: category.slug,
      categoryName: categoryMap[category.slug].name,
      brandSlug: brand.slug,
      brandName: brand.name,
      campaignSlugs,
      watchStyle: style,
      strapType: strap,
      waterResistance: water,
      caseDiameterMm: diameter,
      weightGrams: weight,
      rating,
      reviewCount,
      inStock,
      isNew,
      isFeatured,
      isBestseller,
      tags: [
        category.shortLabel.toLowerCase(),
        brand.name.toLowerCase(),
        strap,
        water !== 'Yok' ? water.toLowerCase() : 'aksesuar',
        ...(isNew ? ['yeni'] : []),
        ...(hasDiscount ? ['indirim'] : [])
      ],
      variants,
      specs
    })

    seq++
  }
}

const categoriesWithCount = categories.map((cat) => ({
  ...cat,
  productCount: products.filter((p) => p.categorySlug === cat.slug).length
}))

const brandsWithCount = brands.map((br) => ({
  ...br,
  productCount: products.filter((p) => p.brandSlug === br.slug).length
}))

const campaignsWithCount = campaigns.map((cmp) => ({
  ...cmp,
  productCount: products.filter((p) => p.campaignSlugs.includes(cmp.slug)).length
}))

fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categoriesWithCount, null, 2))
fs.writeFileSync(path.join(dataDir, 'brands.json'), JSON.stringify(brandsWithCount, null, 2))
fs.writeFileSync(path.join(dataDir, 'campaigns.json'), JSON.stringify(campaignsWithCount, null, 2))
fs.writeFileSync(path.join(dataDir, 'banners.json'), JSON.stringify(banners, null, 2))
fs.writeFileSync(path.join(dataDir, 'suggestions.json'), JSON.stringify(suggestions, null, 2))
fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2))

console.log(
  `Uretildi: ${products.length} urun, ${categoriesWithCount.length} kategori, ${brandsWithCount.length} marka, ${campaignsWithCount.length} kampanya, ${banners.length} banner, ${suggestions.length} oneri.`
)
