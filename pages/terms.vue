<!--
  SAYFA (SSG / Prerender): Kullanim Kosullari (pages/terms.vue)
-->
<script setup lang="ts">
useSeoMeta({
  title: 'Kullanım Koşulları',
  description: 'KRONO Saat eğitim amaçlı e-ticaret klonu kullanım koşulları.'
})
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
    <Breadcrumb :items="[{ label: 'Kullanım Koşulları' }]" />
    <h1 class="text-3xl font-black text-brand-navy">Kullanım Koşulları</h1>
    <div class="mt-6 space-y-5 text-sm leading-relaxed text-gray-700">
      <p>
        Bu platform Web Programlama dersi dönem ödevi kapsamında oluşturulmuş eğitim amaçlı
        bir örnektir. Hiçbir ürün satışı, gerçek kargo gönderimi veya kart tahsilatı
        gerçekleştirilmez.
      </p>
      <h2 class="text-lg font-bold text-brand-navy">1. Telif ve İçerik Bildirimi</h2>
      <p>
        Sayfa yerleşimi ve görsel ritim Casio e-ticaret deneyiminden ilham alınarak
        tasarlanmıştır. Gerçek marka logosu, ürün fotoğrafları ve ticari metinler
        kopyalanmamıştır.
      </p>
      <h2 class="text-lg font-bold text-brand-navy">2. Fiyat ve Stok Bilgileri</h2>
      <p>
        Tüm fiyat, indirim, kupon kodu ve stok değerleri Express yerel JSON API üzerinden
        sunulan sentetik test verileridir.
      </p>
      <h2 class="text-lg font-bold text-brand-navy">3. Akademik Kullanım</h2>
      <p>
        Proje mimarisi, bileşen hiyerarşisi ve yapay zeka kullanım günlüğü
        <code>README.md</code>, <code>AGENTS.md</code> ve <code>AI-LOG.md</code> dosyalarında
        şeffaf biçimde belgelenmiştir.
      </p>
    </div>
  </div>
</template>
