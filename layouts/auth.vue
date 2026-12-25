<!--
  ============================================================================
  TEMPLATE / LAYOUT #2: auth (layouts/auth.vue)
  ----------------------------------------------------------------------------
  AMAC: Giris, kayit ve sifre sifirlama sayfalari icin sade, dikkat dagitmayan
        ortalanmis iskelet.
  KULLANILDIGI SAYFALAR: pages/login.vue, pages/register.vue, pages/forgot-password.vue
  ============================================================================
-->
<template>
  <div class="flex min-h-screen flex-col bg-brand-surface">
    <header class="border-b border-gray-200 bg-white">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <NuxtLink to="/" aria-label="Ana sayfaya dön">
          <BaseLogo />
        </NuxtLink>
        <NuxtLink to="/" class="text-xs font-semibold text-gray-600 hover:text-brand-blue">
          ← Mağazaya Dön
        </NuxtLink>
      </div>
    </header>

    <main class="flex flex-1 items-center justify-center px-4 py-12">
      <div class="w-full max-w-md border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <slot />
      </div>
    </main>

    <footer class="py-5 text-center text-[11px] text-gray-400">
      KRONO Saat — Güvenli Hesap İşlemleri (Eğitim Projesi)
    </footer>

    <ToastContainer />
  </div>
</template>
