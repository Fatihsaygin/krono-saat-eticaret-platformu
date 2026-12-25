<!--
  ============================================================================
  TEMPLATE / LAYOUT #3: checkout (layouts/checkout.vue)
  ----------------------------------------------------------------------------
  AMAC: Odeme adimi icin sade ust logo ve guvenli odeme bilgisi saglayan iskelet.
  KULLANILDIGI SAYFA: pages/checkout.vue
  ============================================================================
-->
<template>
  <div class="flex min-h-screen flex-col bg-brand-surface">
    <header class="border-b border-gray-200 bg-white">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <NuxtLink to="/" aria-label="KRONO Saat ana sayfa">
          <BaseLogo />
        </NuxtLink>
        <div class="flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <BaseIcon name="shield" :size="18" />
          <span class="hidden sm:inline">256-bit Güvenli Ödeme Simülasyonu</span>
        </div>
        <NuxtLink to="/cart" class="text-xs font-semibold text-gray-600 hover:text-brand-blue">
          Sepete Dön
        </NuxtLink>
      </div>
    </header>

    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
      <slot />
    </main>

    <footer class="border-t border-gray-200 bg-white py-5 text-center text-[11px] text-gray-400">
      Bu ödeme adımı eğitim amaçlı olarak simüle edilir; gerçek kart tahsilatı yapılmaz.
    </footer>

    <AddressModal />
    <ToastContainer />
  </div>
</template>
