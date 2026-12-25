<!--
  ============================================================================
  TEMPLATE / LAYOUT #1: default (layouts/default.vue)
  ----------------------------------------------------------------------------
  AMAC: Ana alisveris sayfalarinin ortak iskeleti (Header + slot + Footer).
  ICERDIGI ORGANISM'LER:
  - SiteHeader, SiteFooter
  - Global modal ve cekmeceler: MiniCartDrawer, MobileMenuDrawer,
    QuickViewModal, AuthModal, AddressModal, ToastContainer
  KULLANILDIGI SAYFALAR: Ana sayfa, kategori, marka, kampanya, arama, urun
                        detay, sepet, siparis onayi ve tum statik sayfalar.
  ============================================================================
-->
<template>
  <div class="flex min-h-screen flex-col bg-white">
    <SiteHeader />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />

    <!-- Global cekmece, modal ve bildirim katmanlari -->
    <MiniCartDrawer />
    <MobileMenuDrawer />
    <QuickViewModal />
    <AuthModal />
    <AddressModal />
    <ToastContainer />
  </div>
</template>
