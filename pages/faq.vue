<!--
  SAYFA (SSG / Prerender): SSS / Yardim (pages/faq.vue)
-->
<script setup lang="ts">
const faqs = [
  {
    q: 'Kargo ücreti ne kadar ve kaç günde teslim edilir?',
    a: '2.500 TL ve üzeri siparişlerde standart kargo ücretsizdir. Standart kargo ortalama 2–4 iş günü içinde teslim edilir; hızlı kurye seçeneğinde ertesi iş günü teslimat yapılır.'
  },
  {
    q: 'Ürünler kaç yıl garantilidir?',
    a: 'Tüm kol saatleri ve bilimsel hesap makineleri 2 yıl resmi garanti kapsamındadır. Kordon ve aksesuarlarda garanti süresi 1 yıldır.'
  },
  {
    q: 'İade ve değişim koşulları nelerdir?',
    a: 'Teslim tarihinden itibaren 14 gün içinde kullanılmamış, etiketi çıkarılmamış ve orijinal kutusunda olan ürünleri ücretsiz iade edebilir veya değiştirebilirsiniz.'
  },
  {
    q: 'Bu sitede gerçek ödeme yapılıyor mu?',
    a: 'Hayır. Bu uygulama Web Programlama dersi için hazırlanmış eğitim amaçlı bir klondur. Ödeme ve kargo adımları yalnızca simüle edilir.'
  },
  {
    q: 'Demo hesap ile nasıl giriş yapabilirim?',
    a: 'Giriş sayfasındaki "Otomatik doldur" butonuna tıklayabilir veya demo@krono.test / Krono123! bilgileriyle oturum açabilirsiniz.'
  }
]

const openIdx = ref<number | null>(0)

useSeoMeta({
  title: 'SSS / Yardım',
  description: 'Kargo, garanti, iade ve sipariş süreçleri hakkında sıkça sorulan sorular.'
})
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
    <Breadcrumb :items="[{ label: 'SSS / Yardım' }]" />
    <h1 class="text-3xl font-black text-brand-navy">Sıkça Sorulan Sorular</h1>
    <p class="mt-2 text-sm text-gray-500">
      Sipariş, kargo, garanti ve iade süreçleri hakkında en çok merak edilenler.
    </p>

    <div class="mt-8 border border-gray-200 divide-y divide-gray-200">
      <div v-for="(item, idx) in faqs" :key="item.q">
        <button
          type="button"
          class="flex w-full items-center justify-between gap-4 bg-white px-5 py-4 text-left text-sm font-bold text-brand-ink hover:bg-brand-surface"
          :aria-expanded="openIdx === idx"
          @click="openIdx = openIdx === idx ? null : idx"
        >
          <span>{{ item.q }}</span>
          <BaseIcon
            name="chevron-down"
            :size="18"
            :class="['transition-transform shrink-0', openIdx === idx ? 'rotate-180' : '']"
          />
        </button>
        <div v-show="openIdx === idx" class="bg-brand-surface px-5 py-4 text-sm leading-relaxed text-gray-600">
          {{ item.a }}
        </div>
      </div>
    </div>
  </div>
</template>
