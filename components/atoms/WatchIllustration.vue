<!--
  ATOM #18: WatchIllustration (components/atoms/WatchIllustration.vue)
  Store/API erisimi YOK. Telifsiz, keskin ve tum 108 urune ozel renkli SVG
  saat / hesap makinesi / kordon illüstrasyonu uretir.
  Dis gorsel linki olmadigi icin cevrimdisi ve sunumda sifir kirik gorsel!
-->
<script setup lang="ts">
import type { WatchStyle } from '~/types'

interface Props {
  watchStyle: WatchStyle
  caseHex?: string
  dialHex?: string
  accentHex?: string
  strapHex?: string
  brandLabel?: string
  sizeClass?: string
}

withDefaults(defineProps<Props>(), {
  caseHex: '#18181b',
  dialHex: '#0f172a',
  accentHex: '#ef4444',
  strapHex: '#111827',
  brandLabel: 'KRONO',
  sizeClass: 'h-48 w-48'
})
</script>

<template>
  <svg
    viewBox="0 0 220 220"
    :class="['select-none', sizeClass]"
    role="img"
    :aria-label="`${brandLabel} ürün illüstrasyonu`"
  >
    <!-- Yumusak alt golge -->
    <ellipse cx="110" cy="202" rx="44" ry="8" fill="#0f172a" opacity="0.08" />

    <!-- 1. HESAP MAKINESI -->
    <template v-if="watchStyle === 'calculator'">
      <rect x="60" y="22" width="100" height="170" rx="10" :fill="caseHex" stroke="#111827" stroke-width="2" />
      <rect x="70" y="34" width="80" height="36" rx="4" fill="#d1fae5" stroke="#374151" stroke-width="1.5" />
      <text x="142" y="58" text-anchor="end" font-family="monospace" font-size="14" font-weight="700" fill="#064e3b">
        12.480
      </text>
      <text x="75" y="45" font-family="sans-serif" font-size="6" font-weight="700" fill="#065f46">
        {{ brandLabel }}
      </text>
      <!-- Gunes paneli -->
      <rect x="116" y="77" width="34" height="9" rx="2" fill="#3f2e21" stroke="#6b7280" stroke-width="0.6" />
      <!-- Tus takimi -->
      <g>
        <rect v-for="i in 4" :key="`r1-${i}`" :x="70 + (i - 1) * 21" y="94" width="16" height="12" rx="2" fill="#374151" />
        <rect v-for="i in 4" :key="`r2-${i}`" :x="70 + (i - 1) * 21" y="112" width="16" height="12" rx="2" fill="#4b5563" />
        <rect v-for="i in 4" :key="`r3-${i}`" :x="70 + (i - 1) * 21" y="130" width="16" height="12" rx="2" fill="#e5e7eb" />
        <rect v-for="i in 4" :key="`r4-${i}`" :x="70 + (i - 1) * 21" y="148" width="16" height="12" rx="2" fill="#e5e7eb" />
        <rect x="70" y="166" width="37" height="13" rx="2" fill="#e5e7eb" />
        <rect x="112" y="166" width="16" height="13" rx="2" fill="#e5e7eb" />
        <rect x="133" y="166" width="17" height="13" rx="2" :fill="accentHex" />
      </g>
    </template>

    <!-- 2. YEDEK KORDON / AKSESUAR -->
    <template v-else-if="watchStyle === 'strap'">
      <g transform="rotate(-18 110 110)">
        <rect x="82" y="18" width="56" height="84" rx="5" :fill="strapHex" stroke="#1f2937" stroke-width="1.5" />
        <rect x="82" y="112" width="56" height="90" rx="18" :fill="strapHex" stroke="#1f2937" stroke-width="1.5" />
        <!-- Toka -->
        <rect x="78" y="12" width="64" height="16" rx="3" fill="none" :stroke="caseHex" stroke-width="5" />
        <line x1="110" y1="12" x2="110" y2="29" :stroke="caseHex" stroke-width="3" />
        <!-- Delikler -->
        <circle v-for="n in 6" :key="n" cx="110" :cy="126 + n * 11" r="2.6" fill="#0f172a" opacity="0.55" />
        <!-- Dikis cizgileri -->
        <line x1="90" y1="26" x2="90" y2="96" :stroke="accentHex" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" />
        <line x1="130" y1="26" x2="130" y2="96" :stroke="accentHex" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" />
      </g>
    </template>

    <!-- 3. SEKIZGEN DIJITAL / G-CORE -->
    <template v-else-if="watchStyle === 'octagon-digital' || watchStyle === 'outdoor-sensor'">
      <!-- Ust ve alt kordon -->
      <rect x="82" y="14" width="56" height="58" rx="4" :fill="strapHex" />
      <rect x="82" y="148" width="56" height="56" rx="4" :fill="strapHex" />
      <line v-for="y in [26, 38, 50, 162, 174, 186]" :key="y" x1="88" :y1="y" x2="132" :y2="y" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
      <!-- Yan tuslar -->
      <rect x="46" y="84" width="8" height="12" rx="2" :fill="accentHex" />
      <rect x="46" y="122" width="8" height="12" rx="2" fill="#6b7280" />
      <rect x="166" y="84" width="8" height="12" rx="2" fill="#6b7280" />
      <rect x="166" y="122" width="8" height="12" rx="2" :fill="accentHex" />
      <!-- Sekizgen dis govde -->
      <polygon
        points="82,56 138,56 168,82 168,138 138,164 82,164 52,138 52,82"
        :fill="caseHex"
        stroke="#0f172a"
        stroke-width="2"
      />
      <!-- Ic cerceve -->
      <polygon
        points="88,66 132,66 156,88 156,132 132,154 88,154 64,132 64,88"
        :fill="dialHex"
        stroke="#ffffff"
        stroke-opacity="0.14"
        stroke-width="1.5"
      />
      <text x="110" y="79" text-anchor="middle" font-family="sans-serif" font-size="7" font-weight="800" fill="#e5e7eb" letter-spacing="1.2">
        {{ brandLabel.slice(0, 8) }}
      </text>
      <!-- Dijital ekran -->
      <rect x="76" y="88" width="68" height="36" rx="3" fill="#9fb2a1" stroke="#111827" stroke-width="1.5" />
      <text x="110" y="112" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="#111827">
        10:58
      </text>
      <text x="110" y="121" text-anchor="middle" font-family="monospace" font-size="6.5" font-weight="700" fill="#1f2937">
        {{ watchStyle === 'outdoor-sensor' ? '1420m · NE' : 'SAL 22-12' }}
      </text>
      <!-- Alt bilgi -->
      <circle cx="92" cy="138" r="2.5" :fill="accentHex" />
      <circle cx="110" cy="138" r="2.5" fill="#94a3b8" />
      <circle cx="128" cy="138" r="2.5" :fill="accentHex" />
      <text x="110" y="149" text-anchor="middle" font-family="sans-serif" font-size="5.5" font-weight="700" fill="#94a3b8" letter-spacing="0.8">
        20 ATM · SHOCK
      </text>
    </template>

    <!-- 4. RETRO DIKDORTGEN / VINTAGE-X / AKILLI KARE -->
    <template v-else-if="watchStyle === 'retro-rect' || watchStyle === 'smart-square'">
      <!-- Kordon -->
      <rect x="85" y="14" width="50" height="58" :fill="strapHex" />
      <rect x="85" y="148" width="50" height="56" :fill="strapHex" />
      <line v-for="y in [24, 34, 44, 54, 158, 168, 178, 188]" :key="y" x1="85" :y1="y" x2="135" :y2="y" stroke="#000" stroke-opacity="0.18" stroke-width="1.5" />
      <!-- Dikdortgen kasa -->
      <rect x="64" y="62" width="92" height="96" rx="14" :fill="caseHex" stroke="#111827" stroke-width="2" />
      <rect x="74" y="72" width="72" height="76" rx="8" :fill="dialHex" />
      <!-- LCD ic alan -->
      <rect x="82" y="88" width="56" height="36" rx="3" :fill="watchStyle === 'smart-square' ? '#0f172a' : '#aebcaa'" />
      <text
        x="110"
        y="112"
        text-anchor="middle"
        font-family="monospace"
        font-size="14"
        font-weight="700"
        :fill="watchStyle === 'smart-square' ? '#38bdf8' : '#111827'"
      >
        {{ watchStyle === 'smart-square' ? '09:42' : '12:34' }}
      </text>
      <text
        x="110"
        y="121"
        text-anchor="middle"
        font-family="monospace"
        font-size="6"
        :fill="watchStyle === 'smart-square' ? '#93c5fd' : '#1f2937'"
      >
        {{ watchStyle === 'smart-square' ? '8.420 ADIM' : '22 DEC · ALM' }}
      </text>
      <text x="110" y="82" text-anchor="middle" font-family="sans-serif" font-size="6.5" font-weight="800" fill="#f8fafc" letter-spacing="1.2">
        {{ brandLabel.slice(0, 9) }}
      </text>
      <rect x="82" y="132" width="56" height="3" rx="1.5" :fill="accentHex" />
      <text x="110" y="143" text-anchor="middle" font-family="sans-serif" font-size="5" font-weight="700" fill="#cbd5e1" letter-spacing="0.8">
        ILLUMINATOR
      </text>
    </template>

    <!-- 5. YUVARLAK KRONOGRAF / ANALOG / SPORT / BABY COMPACT -->
    <template v-else>
      <!-- Ust ve alt kordon -->
      <rect x="84" y="14" width="52" height="58" rx="4" :fill="strapHex" />
      <rect x="84" y="148" width="52" height="56" rx="4" :fill="strapHex" />
      <!-- Orta celik baglanti cizgisi -->
      <line x1="100" y1="14" x2="100" y2="68" stroke="#000" stroke-opacity="0.14" stroke-width="2" />
      <line x1="120" y1="14" x2="120" y2="68" stroke="#000" stroke-opacity="0.14" stroke-width="2" />
      <line x1="100" y1="152" x2="100" y2="204" stroke="#000" stroke-opacity="0.14" stroke-width="2" />
      <line x1="120" y1="152" x2="120" y2="204" stroke="#000" stroke-opacity="0.14" stroke-width="2" />
      <!-- Tepe ve krono butonlari -->
      <rect x="166" y="103" width="10" height="14" rx="2" :fill="caseHex" stroke="#111827" stroke-width="1" />
      <rect v-if="watchStyle === 'round-chrono'" x="160" y="76" width="9" height="9" rx="2" transform="rotate(30 164 80)" :fill="accentHex" />
      <rect v-if="watchStyle === 'round-chrono'" x="160" y="135" width="9" height="9" rx="2" transform="rotate(-30 164 140)" :fill="caseHex" />
      <!-- Ana kasa -->
      <circle
        cx="110"
        cy="110"
        :r="watchStyle === 'baby-compact' ? 54 : 60"
        :fill="caseHex"
        stroke="#0f172a"
        stroke-width="2"
      />
      <!-- Kadran -->
      <circle
        cx="110"
        cy="110"
        :r="watchStyle === 'baby-compact' ? 43 : 49"
        :fill="dialHex"
      />
      <!-- Saat imleri -->
      <g v-for="n in 12" :key="n" :transform="`rotate(${n * 30} 110 110)`">
        <line
          x1="110"
          :y1="watchStyle === 'baby-compact' ? 70 : 65"
          x2="110"
          :y2="n % 3 === 0 ? 78 : 73"
          :stroke="n % 3 === 0 ? '#f8fafc' : '#94a3b8'"
          :stroke-width="n % 3 === 0 ? 2.6 : 1.4"
        />
      </g>
      <!-- Marka yazisi -->
      <text x="110" y="90" text-anchor="middle" font-family="sans-serif" font-size="6.5" font-weight="800" fill="#e2e8f0" letter-spacing="1.2">
        {{ brandLabel.slice(0, 9) }}
      </text>
      <!-- Kronograf alt kadranlari -->
      <template v-if="watchStyle === 'round-chrono'">
        <circle cx="91" cy="112" r="10" fill="none" stroke="#94a3b8" stroke-width="1" />
        <line x1="91" y1="112" x2="91" y2="104" :stroke="accentHex" stroke-width="1.4" />
        <circle cx="129" cy="112" r="10" fill="none" stroke="#94a3b8" stroke-width="1" />
        <line x1="129" y1="112" x2="135" y2="112" stroke="#f8fafc" stroke-width="1.4" />
        <circle cx="110" cy="133" r="9" fill="none" stroke="#94a3b8" stroke-width="1" />
        <line x1="110" y1="133" x2="114" y2="127" stroke="#f8fafc" stroke-width="1.2" />
      </template>
      <!-- Hibrit alt dijital pencere -->
      <rect v-if="watchStyle === 'sport-analog-digital'" x="94" y="122" width="32" height="14" rx="2" fill="#9fb2a1" />
      <text v-if="watchStyle === 'sport-analog-digital'" x="110" y="132" text-anchor="middle" font-family="monospace" font-size="8" font-weight="700" fill="#111827">
        22:12
      </text>
      <!-- Akrep, yelkovan, saniye -->
      <line x1="110" y1="110" x2="90" y2="96" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round" />
      <line x1="110" y1="110" x2="134" y2="86" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" />
      <line x1="110" y1="118" x2="126" y2="138" :stroke="accentHex" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="110" cy="110" r="3.2" :fill="accentHex" />
      <circle cx="110" cy="110" r="1.4" fill="#ffffff" />
    </template>
  </svg>
</template>
