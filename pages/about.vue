<!--
  SAYFA (SSG / Prerender): Hakkimizda (pages/about.vue)
  RENDER MODU: SSG (routeRules: '/about' -> prerender: true)
-->
<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda',
  description: 'KRONO Saat — Casio ilhamlı eğitim amaçlı Nuxt 3 e-ticaret klonu hakkında bilgiler.'
})
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
    <Breadcrumb :items="[{ label: 'Hakkımızda' }]" />
    <h1 class="text-3xl font-black text-brand-navy">Hakkımızda</h1>
    <div class="mt-6 space-y-5 text-sm leading-relaxed text-gray-700">
      <p>
        <strong>KRONO Saat</strong>, Web Programlama dersi dönem projesi kapsamında
        <strong>Casio</strong>'nun sade, yüksek kontrastlı ve düzenli ürün vitrininden
        ilham alınarak geliştirilmiş eğitim amaçlı bir e-ticaret ön yüz klonudur.
      </p>
      <p>
        Telif hakları ve etik kurallar gereği hedef sitenin logosu, ürün fotoğrafları veya
        metinleri doğrudan kopyalanmamış; tüm ürünler için özgün SVG illüstrasyonlar,
        sentetik JSON katalog verisi ve özgün alt seri isimleri (<em>G-CORE, B-ACTIVE,
        EDILINE, PRO-PEAK, SHINE-S, VINTAGE-X, CLASSIC, ENTICER-M</em>) kullanılmıştır.
      </p>

      <div class="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
        <div class="border border-gray-200 bg-brand-surface p-5">
          <p class="text-2xl font-black text-brand-blue">108+</p>
          <p class="mt-1 text-xs font-semibold text-gray-600">Katalog Ürünü (Express JSON API)</p>
        </div>
        <div class="border border-gray-200 bg-brand-surface p-5">
          <p class="text-2xl font-black text-brand-blue">47+</p>
          <p class="mt-1 text-xs font-semibold text-gray-600">Atomic Design Bileşeni</p>
        </div>
        <div class="border border-gray-200 bg-brand-surface p-5">
          <p class="text-2xl font-black text-brand-blue">SSR/SSG/CSR</p>
          <p class="mt-1 text-xs font-semibold text-gray-600">Sayfa Bazlı Render Stratejisi</p>
        </div>
      </div>

      <p>
        Proje; Nuxt 3, Vue 3 Composition API (<code>&lt;script setup lang="ts"&gt;</code>),
        TypeScript strict modu, Pinia global durum yönetimi, özel Express REST API ve
        Firebase Auth / Cloud Firestore mimarisini tek bir yapıda birleştirir.
      </p>
    </div>
  </div>
</template>
