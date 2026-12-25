<!--
  ORGANISM #2: SiteFooter (components/organisms/SiteFooter.vue)
  KULLANDIGI ATOMLAR: BaseLogo, BaseIcon
  KULLANILDIGI TEMPLATE: layouts/default.vue, layouts/account.vue
-->
<script setup lang="ts">
const year = 2026
</script>

<template>
  <footer class="mt-16 bg-brand-navy text-slate-300">
    <!-- Ust avantaj bandi -->
    <div class="border-b border-white/10">
      <div class="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
        <div class="flex items-start gap-3">
          <BaseIcon name="truck" :size="22" class="text-sky-400" />
          <div>
            <p class="text-sm font-bold text-white">Ücretsiz Kargo</p>
            <p class="text-xs text-slate-400">2.500 TL üzeri tüm siparişlerde ücretsiz gönderim.</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <BaseIcon name="shield" :size="22" class="text-sky-400" />
          <div>
            <p class="text-sm font-bold text-white">2 Yıl Garanti</p>
            <p class="text-xs text-slate-400">Tüm saat ve hesap makinelerinde resmi garanti güvencesi.</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <BaseIcon name="refresh" :size="22" class="text-sky-400" />
          <div>
            <p class="text-sm font-bold text-white">14 Gün Kolay İade</p>
            <p class="text-xs text-slate-400">Kullanılmamış ürünlerde koşulsuz iade ve değişim.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Alt baglantilar -->
    <div class="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-4 sm:px-6">
      <div class="col-span-2 sm:col-span-1">
        <BaseLogo light />
        <p class="mt-4 text-xs leading-relaxed text-slate-400">
          Casio tasarım çizgisinden ilham alınarak Web Programlama dersi için
          geliştirilmiş eğitim amaçlı Nuxt 3 + Atomic Design e-ticaret klonu.
        </p>
      </div>

      <div>
        <h3 class="text-xs font-bold uppercase tracking-wider text-white">Alışveriş</h3>
        <ul class="mt-4 space-y-2.5 text-xs">
          <li><NuxtLink to="/category/erkek-saat" class="hover:text-white">Erkek Saat</NuxtLink></li>
          <li><NuxtLink to="/category/kadin-saat" class="hover:text-white">Kadın Saat</NuxtLink></li>
          <li><NuxtLink to="/category/dijital-saat" class="hover:text-white">Dijital Saat</NuxtLink></li>
          <li><NuxtLink to="/category/vintage-retro" class="hover:text-white">Vintage & Retro</NuxtLink></li>
          <li><NuxtLink to="/category/hesap-makinesi" class="hover:text-white">Hesap Makineleri</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="text-xs font-bold uppercase tracking-wider text-white">Seriler & Fırsatlar</h3>
        <ul class="mt-4 space-y-2.5 text-xs">
          <li><NuxtLink to="/brand/g-core" class="hover:text-white">G-CORE</NuxtLink></li>
          <li><NuxtLink to="/brand/ediline" class="hover:text-white">EDILINE</NuxtLink></li>
          <li><NuxtLink to="/brand/pro-peak" class="hover:text-white">PRO-PEAK</NuxtLink></li>
          <li><NuxtLink to="/brand/vintage-x" class="hover:text-white">VINTAGE-X</NuxtLink></li>
          <li><NuxtLink to="/campaigns" class="hover:text-white">Tüm Kampanyalar</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="text-xs font-bold uppercase tracking-wider text-white">Kurumsal</h3>
        <ul class="mt-4 space-y-2.5 text-xs">
          <li><NuxtLink to="/about" class="hover:text-white">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/faq" class="hover:text-white">SSS / Yardım</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-white">İletişim</NuxtLink></li>
          <li><NuxtLink to="/returns" class="hover:text-white">İade ve Değişim</NuxtLink></li>
          <li><NuxtLink to="/privacy" class="hover:text-white">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/terms" class="hover:text-white">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-slate-400 sm:flex-row sm:px-6">
        <p>© {{ year }} KRONO Saat Eğitim Projesi. Ticari kullanım amaçlı değildir.</p>
        <p>Nuxt 3 · Vue 3 · TypeScript · Pinia · Express API · Firebase</p>
      </div>
    </div>
  </footer>
</template>
