<!--
  ============================================================================
  ORGANISM #1: SiteHeader (components/organisms/SiteHeader.vue)
  ----------------------------------------------------------------------------
  KULLANDIGI STORE'LAR: catalog (kategoriler/markalar), cart (sepet sayisi),
                        favorites (favori sayisi), auth (giris durumu),
                        ui (mini sepet, mobil menu, giris modali)
  KULLANDIGI COMPOSABLE: useProducts (canli arama onerileri), useDebounce
  KULLANDIGI ATOM/MOLECULE: BaseLogo, BaseIcon, SearchBar
  KULLANILDIGI TEMPLATE: layouts/default.vue, layouts/account.vue
  ============================================================================
-->
<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

const router = useRouter()
const catalogStore = useCatalogStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const authStore = useAuthStore()
const uiStore = useUiStore()
const { fetchSearchSuggestions } = useProducts()

const searchQuery = ref('')
const debouncedQuery = useDebounce(searchQuery, 260)
const suggestions = ref<SearchSuggestion[]>([])

watch(
  debouncedQuery,
  async (val) => {
    try {
      suggestions.value = await fetchSearchSuggestions(val)
    } catch {
      suggestions.value = catalogStore.suggestions.slice(0, 6)
    }
  },
  { immediate: false }
)

onMounted(async () => {
  await catalogStore.fetchCatalogMeta()
  suggestions.value = catalogStore.suggestions.slice(0, 6)
})

function onSearchSubmit(q: string): void {
  if (!q) return
  router.push({ path: '/search', query: { q } })
}

function onSelectSuggestion(suggestion: SearchSuggestion): void {
  searchQuery.value = ''
  router.push(suggestion.targetUrl)
}

const topCategories = computed(() => catalogStore.categories.slice(0, 6))
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-gray-200 bg-white">
    <!-- Ust duyuru seridi -->
    <div class="bg-brand-navy text-white">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6">
        <p class="truncate">
          2.500 TL üzeri siparişlerde <strong>ücretsiz kargo</strong> · Kupon:
          <strong class="text-sky-300">KRONO10</strong>
        </p>
        <div class="hidden items-center gap-4 md:flex">
          <NuxtLink to="/campaigns" class="hover:text-sky-300">Kampanyalar</NuxtLink>
          <NuxtLink to="/brands" class="hover:text-sky-300">Tüm Seriler</NuxtLink>
          <NuxtLink to="/about" class="hover:text-sky-300">Hakkımızda</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-sky-300">Destek</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Ana satir -->
    <div class="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6">
      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center border border-gray-200 text-brand-navy lg:hidden"
        aria-label="Menüyü aç"
        @click="uiStore.openMobileMenu()"
      >
        <BaseIcon name="menu" :size="20" />
      </button>

      <NuxtLink to="/" class="shrink-0" aria-label="KRONO Saat ana sayfa">
        <BaseLogo />
      </NuxtLink>

      <!-- Masaustu arama cubugu -->
      <div class="hidden flex-1 max-w-xl md:block">
        <SearchBar
          v-model="searchQuery"
          :suggestions="suggestions"
          show-suggestions
          @submit="onSearchSubmit"
          @select-suggestion="onSelectSuggestion"
        />
      </div>

      <!-- Sag ikon aksiyonlari -->
      <div class="ml-auto flex items-center gap-1.5 sm:gap-2">
        <NuxtLink
          v-if="authStore.isAuthenticated"
          to="/account"
          class="inline-flex items-center gap-2 px-2.5 py-2 text-xs font-semibold text-brand-ink hover:bg-brand-surface"
        >
          <BaseIcon name="user" :size="19" />
          <span class="hidden sm:inline">{{ authStore.user?.fullName.split(' ')[0] }}</span>
        </NuxtLink>
        <button
          v-else
          type="button"
          class="inline-flex items-center gap-2 px-2.5 py-2 text-xs font-semibold text-brand-ink hover:bg-brand-surface"
          @click="uiStore.openAuthModal('login')"
        >
          <BaseIcon name="user" :size="19" />
          <span class="hidden sm:inline">Giriş Yap</span>
        </button>

        <NuxtLink
          to="/account/favorites"
          class="relative inline-flex h-10 w-10 items-center justify-center text-brand-ink hover:bg-brand-surface"
          aria-label="Favorilerim"
        >
          <BaseIcon name="heart" :size="19" />
          <ClientOnly>
            <span
              v-if="favoritesStore.count > 0"
              class="absolute right-1 top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-brand-navy px-1 text-[10px] font-bold text-white"
            >
              {{ favoritesStore.count }}
            </span>
          </ClientOnly>
        </NuxtLink>

        <button
          type="button"
          class="relative inline-flex items-center gap-2 bg-brand-navy px-3 py-2 text-xs font-semibold text-white hover:bg-brand-blue transition-colors"
          aria-label="Mini sepeti aç"
          @click="uiStore.openMiniCart()"
        >
          <BaseIcon name="cart" :size="18" />
          <span class="hidden sm:inline">Sepet</span>
          <ClientOnly>
            <span
              v-if="cartStore.itemCount > 0"
              class="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand-accent px-1 text-[10px] font-bold text-white"
            >
              {{ cartStore.itemCount }}
            </span>
          </ClientOnly>
        </button>
      </div>
    </div>

    <!-- Masaustu kategori navigasyonu -->
    <nav
      aria-label="Ana kategoriler"
      class="hidden border-t border-gray-100 bg-white lg:block"
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6">
        <ul class="flex items-center gap-6">
          <li v-for="cat in topCategories" :key="cat.slug">
            <NuxtLink
              :to="`/category/${cat.slug}`"
              class="block border-b-2 border-transparent py-3 text-xs font-bold uppercase tracking-wider text-gray-800 hover:border-brand-blue hover:text-brand-blue transition-colors"
            >
              {{ cat.name }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/category/hesap-makinesi"
              class="block border-b-2 border-transparent py-3 text-xs font-bold uppercase tracking-wider text-gray-800 hover:border-brand-blue hover:text-brand-blue transition-colors"
            >
              Hesap Makineleri
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/brands"
              class="block border-b-2 border-transparent py-3 text-xs font-bold uppercase tracking-wider text-brand-blue hover:border-brand-blue transition-colors"
            >
              Seriler
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink
          to="/campaign/kis-sezonu-indirimi"
          class="py-3 text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline"
        >
          %25 Kış Fırsatları
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
