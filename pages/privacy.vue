<!--
  SAYFA (SSG / Prerender): Gizlilik Politikasi (pages/privacy.vue)
-->
<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası',
  description: 'KRONO Saat eğitim projesi gizlilik ve veri işleme bilgilendirmesi.'
})
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
    <Breadcrumb :items="[{ label: 'Gizlilik Politikası' }]" />
    <h1 class="text-3xl font-black text-brand-navy">Gizlilik Politikası</h1>
    <div class="mt-6 space-y-5 text-sm leading-relaxed text-gray-700">
      <p>
        Bu web uygulaması yalnızca akademik eğitim amacıyla geliştirilmiştir ve gerçek
        kişisel veri, ödeme bilgisi veya ticari müşteri kaydı toplamaz.
      </p>
      <h2 class="text-lg font-bold text-brand-navy">1. Veri Depolama</h2>
      <p>
        Firebase yapılandırması etkinleştirildiğinde kullanıcı profili, sepet, favoriler,
        adresler, siparişler ve yorumlar Cloud Firestore güvenlik kuralları altında
        kullanıcıya özel olarak saklanır. Yerel demo modunda veriler yalnızca tarayıcınızın
        <code>localStorage</code> alanında tutulur.
      </p>
      <h2 class="text-lg font-bold text-brand-navy">2. Gizli Anahtarlar ve Güvenlik</h2>
      <p>
        API anahtarları ve Firebase yapılandırma değerleri kaynak kod deposunda
        bulundurulmaz; yalnızca yerel <code>.env</code> dosyasından okunur.
      </p>
      <h2 class="text-lg font-bold text-brand-navy">3. İletişim</h2>
      <p>
        Sorularınız için <NuxtLink to="/contact" class="font-semibold text-brand-blue hover:underline">İletişim</NuxtLink> sayfasını ziyaret edebilirsiniz.
      </p>
    </div>
  </div>
</template>
