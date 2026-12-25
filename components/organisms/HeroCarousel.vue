<!--
  ORGANISM #3: HeroCarousel (components/organisms/HeroCarousel.vue)
  KULLANDIGI ATOMLAR: BaseButton, BaseIcon, WatchIllustration
  KULLANILDIGI SAYFA: pages/index.vue
-->
<script setup lang="ts">
import type { HeroBanner } from '~/types'

interface Props {
  banners: HeroBanner[]
}

const props = defineProps<Props>()

const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const currentBanner = computed(() => props.banners[activeIndex.value])

function next(): void {
  if (props.banners.length === 0) return
  activeIndex.value = (activeIndex.value + 1) % props.banners.length
}

function prev(): void {
  if (props.banners.length === 0) return
  activeIndex.value = (activeIndex.value - 1 + props.banners.length) % props.banners.length
}

function themeClasses(theme: HeroBanner['bgTheme']): string {
  switch (theme) {
    case 'blue':
      return 'bg-brand-blue text-white'
    case 'light':
      return 'bg-brand-surface text-brand-ink'
    case 'crimson':
      return 'bg-stone-900 text-white'
    case 'dark':
    default:
      return 'bg-brand-navy text-white'
  }
}

onMounted(() => {
  timer = setInterval(next, 6000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section
    v-if="currentBanner"
    :class="['relative overflow-hidden transition-colors duration-300', themeClasses(currentBanner.bgTheme)]"
    aria-label="Öne çıkan kampanyalar"
  >
    <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 md:py-16">
      <div class="space-y-5 md:col-span-7">
        <p
          :class="[
            'inline-block border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em]',
            currentBanner.bgTheme === 'light'
              ? 'border-brand-navy text-brand-navy'
              : 'border-white/30 text-sky-200'
          ]"
        >
          {{ currentBanner.eyebrow }}
        </p>

        <h1 class="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
          {{ currentBanner.title }}
        </h1>

        <p
          :class="[
            'max-w-xl text-sm leading-relaxed sm:text-base',
            currentBanner.bgTheme === 'light' ? 'text-gray-600' : 'text-slate-200'
          ]"
        >
          {{ currentBanner.subtitle }}
        </p>

        <div class="flex flex-wrap gap-3 pt-2">
          <NuxtLink :to="currentBanner.ctaLink">
            <BaseButton :variant="currentBanner.bgTheme === 'light' ? 'secondary' : 'accent'" size="lg">
              {{ currentBanner.ctaLabel }}
            </BaseButton>
          </NuxtLink>
          <NuxtLink :to="currentBanner.secondaryCtaLink">
            <BaseButton
              variant="outline"
              size="lg"
              :class="
                currentBanner.bgTheme === 'light'
                  ? ''
                  : '!bg-transparent !text-white !border-white/40 hover:!bg-white/10'
              "
            >
              {{ currentBanner.secondaryCtaLabel }}
            </BaseButton>
          </NuxtLink>
        </div>
      </div>

      <div class="flex justify-center md:col-span-5">
        <div class="relative flex h-64 w-64 items-center justify-center rounded-full bg-white/10 sm:h-80 sm:w-80">
          <WatchIllustration
            :watch-style="currentBanner.watchStyle"
            :case-hex="currentBanner.caseHex"
            :dial-hex="currentBanner.dialHex"
            :accent-hex="currentBanner.accentHex"
            :strap-hex="currentBanner.strapHex"
            brand-label="KRONO"
            size-class="h-56 w-56 sm:h-72 sm:w-72"
          />
        </div>
      </div>
    </div>

    <!-- Oklar ve noktalar -->
    <div v-if="banners.length > 1" class="mx-auto flex max-w-7xl items-center justify-between px-4 pb-6 sm:px-6">
      <div class="flex items-center gap-2">
        <button
          v-for="(banner, idx) in banners"
          :key="banner.id"
          type="button"
          :aria-label="`${idx + 1}. slayta geç`"
          :class="[
            'h-1.5 transition-all',
            idx === activeIndex
              ? currentBanner.bgTheme === 'light'
                ? 'w-8 bg-brand-navy'
                : 'w-8 bg-white'
              : currentBanner.bgTheme === 'light'
                ? 'w-3 bg-gray-400'
                : 'w-3 bg-white/35'
          ]"
          @click="activeIndex = idx"
        />
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="flex h-9 w-9 items-center justify-center border border-current/25 hover:bg-black/10"
          aria-label="Önceki slayt"
          @click="prev"
        >
          <BaseIcon name="chevron-left" :size="18" />
        </button>
        <button
          type="button"
          class="flex h-9 w-9 items-center justify-center border border-current/25 hover:bg-black/10"
          aria-label="Sonraki slayt"
          @click="next"
        >
          <BaseIcon name="chevron-right" :size="18" />
        </button>
      </div>
    </div>
  </section>
</template>
