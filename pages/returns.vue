<!--
  SAYFA (SSG / Prerender): Iade ve Degisim Kosullari (pages/returns.vue)
-->
<script setup lang="ts">
useSeoMeta({
  title: 'İade ve Değişim Koşulları',
  description: 'KRONO Saat 14 gün koşulsuz iade ve değişim süreci bilgileri.'
})
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
    <Breadcrumb :items="[{ label: 'İade ve Değişim Koşulları' }]" />
    <h1 class="text-3xl font-black text-brand-navy">İade ve Değişim Koşulları</h1>
    <div class="mt-6 space-y-5 text-sm leading-relaxed text-gray-700">
      <p>
        KRONO Saat üzerinden verdiğiniz siparişleri teslim tarihinden itibaren
        <strong>14 gün</strong> içerisinde koşulsuz olarak iade edebilir veya farklı
        bir varyant/model ile değiştirebilirsiniz.
      </p>
      <h2 class="text-lg font-bold text-brand-navy">İade Şartları</h2>
      <ul class="list-disc space-y-2 pl-5">
        <li>Ürünün kullanılmamış ve hasarsız olması gerekir.</li>
        <li>Orijinal kutu, koruyucu jelatin, garanti belgesi ve aksesuarlar eksiksiz gönderilmelidir.</li>
        <li>İade onayı sonrası tutar ortalama 3–5 iş günü içerisinde ödeme yönteminize aktarılır (simülasyon).</li>
      </ul>
      <h2 class="text-lg font-bold text-brand-navy">Garanti Kapsamı</h2>
      <p>
        Saat ve bilimsel hesap makinelerinde 2 yıl üretici hatası garantisi uygulanır.
        Kullanım kaynaklı darbe, çizik ve yetkisiz servis müdahalesi garanti dışıdır.
      </p>
    </div>
  </div>
</template>
