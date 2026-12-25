<!--
  ORGANISM #8: MobileMenuDrawer (components/organisms/MobileMenuDrawer.vue)
  Mobilde soldan acilan kategori, seri, arama ve hesap cekmecesi.
  KULLANDIGI STORE: catalog, auth, ui
  KULLANDIGI ATOM/MOLECULE: BaseLogo, BaseIcon, SearchBar
  KULLANILDIGI TEMPLATE: layouts/default.vue, layouts/account.vue
-->
<script setup lang="ts">
const router = useRouter()
const catalogStore = useCatalogStore()
const authStore = useAuthStore()
const uiStore = useUiStore()
const searchQuery = ref('')

function navigate(path: string): void {
  uiStore.closeMobileMenu()
  router.push(path)
}

function onSearch(q: string): void {
  if (!q) return
  uiStore.closeMobileMenu()
  router.push({ path: '/search', query: { q } })
  searchQuery.value = ''
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="uiStore.isMobileMenuOpen"
        class="fixed inset-0 z-50 flex lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Mobil menü"
      >
        <div class="fixed inset-0 bg-black/50" @click="uiStore.closeMobileMenu()" />
        <Transition name="slide-left" appear>
          <div class="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-2xl">
            <div class="flex items-center justify-between border-b border-gray-200 px-4 py-3.5">
              <BaseLogo size="sm" />
              <button
                type="button"
                class="p-1 text-gray-500 hover:text-brand-ink"
                aria-label="Menüyü kapat"
                @click="uiStore.closeMobileMenu()"
              >
                <BaseIcon name="close" :size="20" />
              </button>
            </div>

            <div class="border-b border-gray-100 p-4">
              <SearchBar
                v-model="searchQuery"
                placeholder="Saat veya seri ara..."
                @submit="onSearch"
              />
            </div>

            <nav class="flex-1 overflow-y-auto px-4 py-4 space-y-6">
              <div>
                <p class="mb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Kategoriler
                </p>
                <ul class="space-y-1">
                  <li v-for="cat in catalogStore.categories" :key="cat.slug">
                    <button
                      type="button"
                      class="flex w-full items-center justify-between py-2 text-left text-sm font-medium text-brand-ink hover:text-brand-blue"
                      @click="navigate(`/category/${cat.slug}`)"
                    >
                      <span>{{ cat.name }}</span>
                      <BaseIcon name="chevron-right" :size="15" class="text-gray-400" />
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p class="mb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Seriler / Markalar
                </p>
                <div class="flex flex-wrap gap-1.5">
                  <button
                    v-for="brand in catalogStore.brands"
                    :key="brand.slug"
                    type="button"
                    class="border border-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-700 hover:border-brand-navy"
                    @click="navigate(`/brand/${brand.slug}`)"
                  >
                    {{ brand.name }}
                  </button>
                </div>
              </div>

              <div class="border-t border-gray-100 pt-4 space-y-2 text-sm">
                <button type="button" class="block w-full text-left font-semibold text-brand-accent" @click="navigate('/campaigns')">
                  Kampanyalar
                </button>
                <button type="button" class="block w-full text-left text-gray-700" @click="navigate('/about')">
                  Hakkımızda
                </button>
                <button type="button" class="block w-full text-left text-gray-700" @click="navigate('/faq')">
                  SSS / Yardım
                </button>
                <button type="button" class="block w-full text-left text-gray-700" @click="navigate('/contact')">
                  İletişim
                </button>
              </div>
            </nav>

            <div class="border-t border-gray-200 p-4">
              <BaseButton
                v-if="authStore.isAuthenticated"
                variant="secondary"
                block
                @click="navigate('/account')"
              >
                Hesabım ({{ authStore.user?.fullName.split(' ')[0] }})
              </BaseButton>
              <BaseButton
                v-else
                variant="primary"
                block
                @click="uiStore.closeMobileMenu(); uiStore.openAuthModal('login')"
              >
                Giriş Yap / Kayıt Ol
              </BaseButton>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
