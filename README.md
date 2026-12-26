# KRONO Saat — Casio İlhamlı E-Ticaret Ön Yüz Klonu

Web Programlama dersi dönem projesi kapsamında **Casio**'nun sade, yüksek kontrastlı ve düzenli ürün vitrininden ilham alınarak geliştirilmiş Nuxt 3 + Vue 3 + TypeScript + Pinia + Atomic Design + Express JSON API + Firebase e-ticaret klonudur.

> **Telif ve Etik Notu:** Proje yalnızca eğitim amaçlıdır. Hedef sitenin logosu, ürün fotoğrafları ve ticari metinleri doğrudan kopyalanmamış; özgün marka adı (`KRONO Saat`), alt seri isimleri (`G-CORE`, `B-ACTIVE`, `EDILINE`, `PRO-PEAK`, `SHINE-S`, `VINTAGE-X`, `CLASSIC`, `ENTICER-M`), çevrimdışı çalışan SVG illüstrasyonlar ve sentetik JSON katalog verisi kullanılmıştır. Gerçek ödeme/kargo entegrasyonu yapılmaz; tüm işlemler simüle edilir.

## Hedef Site Seçim Gerekçesi (Casio)
- Minimal, keskin ve yüksek kontrastlı tasarım dili Atomic Design bileşenlerini net biçimde ayırmayı sağlar.
- Casio'nun gerçek alt serileri (G-SHOCK, BABY-G, EDIFICE, PRO TREK, SHEEN, VINTAGE vb.) **8 marka/seri** şartını doğal olarak karşılar.
- Saat, hesap makinesi ve kordon grupları **10 kategori** ve varyant yapısını (renk/kasa/kordon) sade ve anlaşılır tutar.

## Kurulum ve Çalıştırma
```bash
# 1. Bağımlılıkları yükle
npm install

# 2. (Opsiyonel) .env dosyasını oluştur ve kendi Firebase anahtarlarını ekle
cp .env.example .env

# 3. Katalog JSON verilerini yeniden üretmek istersen
npm run api:seed

# 4. Express API (port 3001) ve Nuxt 3 (port 3000) birlikte başlat
npm run start:all
```
Ayrı ayrı başlatmak için:
- Terminal 1: `npm run api` (`http://localhost:3001/api`)
- Terminal 2: `npm run dev` (`http://localhost:3000`)

**Üretim derleme ve statik üretim:**
```bash
npm run build
npm run generate
```

> **Demo Hesap (Firebase `.env` boşsa otomatik çalışır):**  
> E-posta: `demo@krono.test` · Şifre: `Krono123!`  
> **Örnek Kupon Kodları:** `KRONO10`, `RETRO15`, `PEAK20`, `KAMPUS10`

## Klasör Yapısı
```text
.
├── assets/css/main.css          # Global Tailwind ve geçiş stilleri
├── components/
│   ├── atoms/                   # 18 saf atom (store/API erişimi YOK)
│   ├── molecules/               # 15 molekül (yalnızca prop/emit, store YOK)
│   └── organisms/               # 14 organizma (store/composable kullanabilir)
├── composables/                 # 7 composable (useProducts, useCart, useAuth...)
├── layouts/                     # 4 template (default, auth, checkout, account)
├── middleware/                  # 3 route middleware (auth, guest, cart-not-empty)
├── pages/                       # 26 sayfa (SSR, SSG, CSR dağılımlı)
├── plugins/                     # firebase.client.ts, init.client.ts
├── server-api/                  # Express yerel JSON API + data/*.json
├── stores/                      # 5 Pinia store (catalog, cart, favorites, auth, ui)
├── types/index.ts               # 26 merkezi TypeScript tip ve arayüzü
├── utils/format.ts              # Fiyat, tarih ve durum biçimlendiriciler
├── firestore.rules              # Cloud Firestore güvenlik kuralları
├── AGENTS.md                    # Yapay zeka kodlama ajanı kuralları
└── AI-LOG.md                    # Yapay zeka kullanım günlüğü
```

## Sayfa & Render Modu Tablosu (`routeRules`)
| Sayfa / Rota | Dosya | Render Modu | Gerekçe |
|---|---|---|---|
| `/` | `pages/index.vue` | **SSR** | SEO ve güncel vitrin verisi |
| `/category/[slug]` | `pages/category/[slug].vue` | **SSR** | SEO ve dinamik filtreli liste |
| `/brand/[slug]` | `pages/brand/[slug].vue` | **SSR** | Seri bazlı SEO sayfası |
| `/brands` | `pages/brands.vue` | **SSR** | Tüm seriler dizini |
| `/campaign/[slug]` | `pages/campaign/[slug].vue` | **SSR** | Dinamik kampanya içeriği |
| `/campaigns` | `pages/campaigns.vue` | **SSR** | Güncel kampanyalar listesi |
| `/search` | `pages/search.vue` | **SSR** | Paylaşılabilir arama URL'leri |
| `/product/[id]` | `pages/product/[id].vue` | **SSR** | Ürün SEO ve Open Graph etiketleri |
| `/about` | `pages/about.vue` | **SSG (prerender)** | Nadir değişen kurumsal içerik |
| `/faq` | `pages/faq.vue` | **SSG (prerender)** | Statik yardım içeriği |
| `/contact` | `pages/contact.vue` | **SSG (prerender)** | Statik sayfa + istemci formu |
| `/privacy` | `pages/privacy.vue` | **SSG (prerender)** | Yasal metin |
| `/returns` | `pages/returns.vue` | **SSG (prerender)** | Yasal metin |
| `/terms` | `pages/terms.vue` | **SSG (prerender)** | Yasal metin |
| `/cart` | `pages/cart.vue` | **CSR** | Kullanıcıya özel sepet |
| `/checkout` | `pages/checkout.vue` | **CSR** | Korumalı çok adımlı ödeme |
| `/order-success` | `pages/order-success.vue` | **CSR** | İşlem sonrası onay |
| `/login` | `pages/login.vue` | **CSR** | Kimlik doğrulama |
| `/register` | `pages/register.vue` | **CSR** | Kimlik doğrulama |
| `/forgot-password` | `pages/forgot-password.vue` | **CSR** | Kimlik doğrulama |
| `/account` | `pages/account/index.vue` | **CSR** | Kişisel profil alanı |
| `/account/orders` | `pages/account/orders/index.vue` | **CSR** | Kişisel sipariş listesi |
| `/account/orders/[id]` | `pages/account/orders/[id].vue` | **CSR** | Kişisel sipariş detayı |
| `/account/addresses` | `pages/account/addresses.vue` | **CSR** | Kişisel adresler |
| `/account/favorites` | `pages/account/favorites.vue` | **CSR** | Kişisel favoriler |
| `/account/reviews` | `pages/account/reviews.vue` | **CSR** | Kişisel yorumlar |
| Hata / 404 | `error.vue` | Sistem | Genel hata ve 404 ekranı |

## Gereksinim Karşılama Özeti
- **Sayfa:** 26 (asgari 15) + `error.vue`
- **Layout / Template:** 4 (`default`, `auth`, `checkout`, `account`)
- **Atom:** 18 (asgari 15) · **Molecule:** 15 (asgari 12) · **Organism:** 14 (asgari 8)
- **Pinia Store:** 5 (`catalog`, `cart`, `favorites`, `auth`, `ui`)
- **Composable:** 7 (`useProducts`, `useCart`, `useAuth`, `useOrders`, `useDebounce`, `useFormValidation`, `useToast`)
- **Route Middleware:** 3 (`auth`, `guest`, `cart-not-empty`)
- **Express Endpoint:** 16 GET ucu (asgari 12; filtre/sıralama/sayfalama destekli)
- **Katalog Verisi:** 108 ürün, 10 kategori, 8 marka/seri, 4 kampanya, 4 banner, 12 arama önerisi
- **Firebase Koleksiyonu:** 6 (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) + `firestore.rules`
- **TypeScript Tip/Arayüz:** 26 (strict modu, sıfır açık `any`)
- **Modal / Çekmece:** MiniCartDrawer, MobileMenuDrawer, FilterSidebar (mobil), AddressModal, AuthModal, QuickViewModal, ToastContainer

## Bilinen Eksikler / Simüle Edilen Bölümler
- Gerçek kredi kartı tahsilatı, kargo takip entegrasyonu ve stok düşümü eğitim gereksinimi gereği simüle edilmektedir.
- Firebase `.env` anahtarları repoya dahil edilmediğinden varsayılan yerel çalıştırmada demo `localStorage` adaptörü devreye girer; gerçek Firebase projesi bilgileri `.env` içine eklendiğinde Auth + Firestore otomatik aktif olur.
