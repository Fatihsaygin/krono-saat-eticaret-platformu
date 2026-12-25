<!--
  ============================================================================
  GLOBAL HATA & 404 SAYFASI (error.vue)
  ----------------------------------------------------------------------------
  Hem 404 (Sayfa Bulunamadi) hem de genel sunucu/uygulama hatalarini
  kullanici dostu sekilde gosterir.
  ============================================================================
-->
<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()

const isNotFound = computed(() => props.error.statusCode === 404)

function handleClearError(): void {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-brand-surface px-4 text-center">
    <BaseLogo size="lg" />
    <p class="mt-8 text-7xl font-black tracking-tight text-brand-navy tabular-nums">
      {{ error.statusCode || 500 }}
    </p>
    <h1 class="mt-3 text-2xl font-bold text-brand-ink">
      {{ isNotFound ? 'Aradığınız sayfa bulunamadı' : 'Beklenmeyen bir hata oluştu' }}
    </h1>
    <p class="mt-2 max-w-md text-sm text-gray-500">
      {{
        isNotFound
          ? 'Sayfa kaldırılmış, adı değiştirilmiş veya geçici olarak ulaşılamıyor olabilir.'
          : error.message || 'Lütfen birkaç dakika sonra tekrar deneyin.'
      }}
    </p>
    <div class="mt-7 flex flex-wrap justify-center gap-3">
      <BaseButton variant="primary" size="lg" @click="handleClearError">
        Ana Sayfaya Dön
      </BaseButton>
      <NuxtLink to="/search">
        <BaseButton variant="outline" size="lg">
          Ürün Ara
        </BaseButton>
      </NuxtLink>
    </div>
  </div>
</template>
