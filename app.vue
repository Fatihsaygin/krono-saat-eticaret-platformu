<!--
  ============================================================================
  KOK UYGULAMA BILESENI (app.vue)
  ----------------------------------------------------------------------------
  SUNUM NOTU:
  - NuxtLayout aktif template/layout dosyasini (default, auth, checkout, account)
    sarar.
  - NuxtPage aktif rotaya karsilik gelen pages/*.vue dosyasini render eder.
  - NuxtLoadingIndicator sayfa gecislerinde ustte ince marka rengi ilerleme
    cubugu gosterir.
  ============================================================================
-->
<template>
  <div>
    <NuxtLoadingIndicator color="#0032a0" :height="3" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
