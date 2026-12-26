# Kısa Proje Raporu — KRONO Saat (Casio İlhamlı E-Ticaret Ön Yüz Klonu)

**Ders:** Web Programlama – Dönem Projesi  
**Öğrenci:** Fatih Saygın  
**Proje:** KRONO Saat (Nuxt 3 · Vue 3 · TypeScript · Pinia · SSR/SSG/CSR · Express API · Firebase · Atomic Design)

---

## 1. Proje Özeti ve Mimari Yaklaşım
Bu projede, **Casio**'nun sade ve yüksek kontrastlı e-ticaret arayüzünden ilham alınarak eğitim amaçlı **KRONO Saat** ön yüz klonu geliştirildi. Telif ve etik kuralları gereği gerçek marka logosu, ürün fotoğrafları ve API verileri kullanılmadı; bunun yerine 108 sentetik ürünlük yerel Express JSON API, 8 alt seri (`G-CORE`, `B-ACTIVE`, `EDILINE`, `PRO-PEAK`, `SHINE-S`, `VINTAGE-X`, `CLASSIC`, `ENTICER-M`), 10 kategori ve her ürüne özel telifsiz SVG saat illüstrasyonları (`WatchIllustration.vue`) oluşturuldu.

Mimari, **Atomic Design** ilkelerine göre sıkı yukarı doğru bağımlılık kuralıyla kurgulandı:
- **18 Atom** (yalnızca prop/emit; store ve API erişimi yok)
- **15 Molekül** (yalnızca prop/emit; store ve API erişimi yok)
- **14 Organizma** (Pinia store ve composable kullanımı bu katmanda)
- **4 Layout/Template** (`default`, `auth`, `checkout`, `account`) ve **26 Sayfa** + `error.vue`
- **Render Stratejisi (`routeRules`):** 8 SSR rota (SEO ve katalog), 6 SSG/prerender rota (statik bilgilendirme), 12 CSR rota (sepet, ödeme, kimlik, hesap)

---

## 2. Karşılaşılan Zorluklar ve Çözümler
1. **Atomic Design Katman Disiplini:**  
   Başlangıçta `ProductPrice`, `CartItemRow` ve `SearchBar` gibi bileşenlere doğrudan store ekleme eğilimi oluştu. Bunun önüne geçmek için tüm store ve API erişimleri `organisms/` katmanına taşındı; moleküllerin yalnızca `prop/emit` ile çalıştığı düzenli grep kontrolleriyle doğrulandı.
2. **SSR ve Hidrasyon Uyuşmazlıkları:**  
   `localStorage` tabanlı sepet ve favori sayıları sunucu tarafında `0`, istemcide gerçek değer olarak render edildiğinde hidrasyon uyarısı riski doğdu. Çözüm olarak `init.client.ts` eklentisi oluşturuldu, `middleware/` dosyalarına `import.meta.server` koruması eklendi ve header sayaç rozetleri `<ClientOnly>` ile sarmalandı.
3. **Bağımlılık Sürüm Çakışması ve Etkileşimli Kurulum:**  
   `npm install` aşamasında `@pinia/nuxt@0.10.1` paketi `pinia@^3.0.1` istediği için `ERESOLVE` hatası alındı; `pinia` sürümü güncellendi. Ayrıca `nuxt prepare` sırasında telemetri sorusunun temiz kurulumu bekletmemesi için `nuxt.config.ts` içine `telemetry: false` eklendi.
4. **Firebase Anahtarı Olmadan Temiz Kurulum Şartı:**  
   Gizli anahtarların repoya konmaması gerektiğinden `.env` boş bırakıldığında uygulamanın kırılmaması için `plugins/firebase.client.ts` içinde güvenli kontrol ve `localStorage` tabanlı demo adaptörü kurgulandı (`demo@krono.test` / `Krono123!`).

---

## 3. Yapay Zeka Araçlarının Katkısı
Yapay zeka kodlama ajanı (`Antigravity`), proje boyunca kontrollü ve belgeli (`AGENTS.md`, `AI-LOG.md`) biçimde şu alanlarda hız ve tutarlılık sağladı:
- **Şablon ve Bileşen Üretimi:** Tekrarlı Atomic Design bileşen iskeletlerinin, strict TypeScript tip tanımlarının (`types/index.ts`) ve sunum amaçlı Türkçe açıklama yorumlarının hızlıca üretilmesi.
- **Deterministik Katalog Verisi:** `server-api/generate-data.mjs` betiğiyle 108 ürün, 10 kategori, 8 seri, kampanya, banner ve arama önerilerinin tutarlı şekilde üretilmesi.
- **Dokümantasyon ve Kontrol:** `README.md`, `AGENTS.md`, `AI-LOG.md` ve doğrulama komutlarının (typecheck, build, generate, Express API duman testi) düzenli yürütülmesi.

---

## 4. Yapay Zekanın Yetersiz Kaldığı Noktalar ve Öğrenci Müdahalesi
- **Hedef Site ve Sınıf Çakışması:** İlk önerilen e-ticaret siteleri (SuperStep, Teknosa) başka öğrenciler tarafından seçildiği için sınıf koşullarına göre **Casio** seçimi öğrenci yönlendirmesiyle yapıldı.
- **Paket Uyumluluğu ve Çalışma Ortamı Sınırları:** `pinia` peer dependency çakışması ve `nuxt prepare` telemetri beklemesi gibi gerçek kurulum sorunları yalnızca terminalde test edilip elle müdahaleyle giderildi.
- **Görsel Tutarlılık ve Mimari Sorumluluk:** Telifsiz ürün görsellerinin tasarım dili, SVG kasa/kadran oranları, sayfa bazlı render modu gerekçeleri ve sunumda savunulacak kod yorumlarının denetimi öğrenci tarafından gözden geçirilip onaylandı.

---

## 5. Doğrulama Sonuçları
- `npm run typecheck`: Başarılı (TypeScript `strict: true`, sıfır açık `any`)
- `npm run build`: Başarılı (SSR üretim derlemesi)
- `npm run generate`: Başarılı (6 SSG rotası + `200.html` / `404.html` prerender edildi)
- Express API Testi: **15/15** uç nokta doğrulandı (200/404, filtreleme, sıralama, sayfalama)
