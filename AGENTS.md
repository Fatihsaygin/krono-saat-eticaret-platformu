# AGENTS.md — KRONO Saat (Casio İlhamlı E-Ticaret Klonu)

Bu dosya, projede kullanılan yapay zeka kodlama ajanları için mimari kuralları, isimlendirme standartlarını ve yasakları tanımlar.

## Teknoloji Yığını
- **Framework:** Nuxt 3 (`^3.16.2`) + Vue 3 (`^3.5.13`) — yalnızca `<script setup lang="ts">`, Options API yasak.
- **Tip Sistemi:** TypeScript `strict: true`. Açık `any` kullanımı kesinlikle yasaktır. Tüm ortak tipler `types/index.ts` dosyasındadır.
- **Stil:** Tailwind CSS (`@nuxtjs/tailwindcss`) + `assets/css/main.css`.
- **Durum Yönetimi:** Pinia (`@pinia/nuxt`) — 5 store: `catalog`, `cart`, `favorites`, `auth`, `ui`.
- **Veri Katmanı:**
  - Katalog (herkese açık): `server-api/index.mjs` Express REST API + `server-api/data/*.json` (port `3001`). `json-server` kullanılmaz.
  - Kullanıcı verisi (özel): Firebase Auth + Cloud Firestore (`plugins/firebase.client.ts`, `firestore.rules`). Anahtarlar `.env` dosyasından okunur; `.env` dosyası repoya konmaz.

## Atomic Design Katman Kuralları
Bağımlılık yönü **yalnızca yukarı doğrudur**:
1. **`components/atoms/`**: En küçük, tek sorumlu arayüz parçaları (en az 15; projede 18). Store, API çağrısı veya molecule/organism import **yasak**.
2. **`components/molecules/`**: Atomların birleşimi (en az 12; projede 15). **Yalnızca `prop` ve `emit`** ile çalışır. Store veya composable/API erişimi **yasak**.
3. **`components/organisms/`**: Bağımsız arayüz bölümleri (en az 8; projede 14). Store ve composable kullanabilir.
4. **`layouts/` (Templates)**: Sayfa iskeletleri (`default`, `auth`, `checkout`, `account`). Veri çekmez, yalnızca yerleşim ve `<slot />` sağlar.
5. **`pages/`**: Rotaya karşılık gelir; `useAsyncData` / composable'lar ile veri çeker ve organism'leri bir araya getirir.

## Render Stratejisi (`routeRules`)
- **SSR:** `/`, `/category/**`, `/product/**`, `/search`, `/brand/**`, `/brands`, `/campaign/**`, `/campaigns`
- **SSG (prerender):** `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`
- **CSR (`ssr: false`):** `/cart`, `/checkout`, `/order-success`, `/login`, `/register`, `/forgot-password`, `/account/**`

## İsimlendirme ve Kod Kuralları
- Bileşen dosyaları `PascalCase.vue` (`BaseButton.vue`, `SearchBar.vue`, `SiteHeader.vue`).
- Composable'lar `useXxx.ts`, store'lar `stores/<name>.ts`, middleware'ler `kebab-case.ts`.
- Her katmanda sözlü sunuma yardımcı olacak Türkçe açıklama/yorum blokları bulunur.
- Değişiklikler küçük ve anlamlı commit'lere bölünür.
- Hedef sitenin logosu, ürün fotoğrafları veya gerçek API verileri kopyalanmaz; yalnızca eğitim amaçlı özgün marka adı (`KRONO`), SVG görseller ve sentetik JSON veri kullanılır.

## Yapılmaması Gerekenler
- Açık `any`, `// @ts-ignore` veya Options API kullanma.
- Atom veya molecule içine Pinia store veya API isteği ekleme.
- `json-server` kullanma.
- `.env` veya Firebase gizli anahtarlarını repoya ekleme.
- Gerçek ödeme/kargo entegrasyonu yapma (simüle edilir).
- Gerçek siteye scraping yapma.
