<!--
  ============================================================================
  TEMPLATE / LAYOUT #4: account (layouts/account.vue)
  ----------------------------------------------------------------------------
  AMAC: Kullanici hesap alani icin sol yan menulu (nested layout) iskelet.
  KULLANILDIGI SAYFALAR:
  - pages/account/index.vue (Profilim)
  - pages/account/orders/index.vue (Siparislerim)
  - pages/account/orders/[id].vue (Siparis Detayi)
  - pages/account/addresses.vue (Adreslerim)
  - pages/account/favorites.vue (Favorilerim)
  - pages/account/reviews.vue (Yorumlarim)
  ============================================================================
-->
<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const { logoutUser } = useAuth()

const navItems: Array<{ label: string; to: string; icon: IconName }> = [
  { label: 'Profilim', to: '/account', icon: 'user' },
  { label: 'Siparişlerim', to: '/account/orders', icon: 'package' },
  { label: 'Adreslerim', to: '/account/addresses', icon: 'map-pin' },
  { label: 'Favorilerim', to: '/account/favorites', icon: 'heart' },
  { label: 'Yorumlarım', to: '/account/reviews', icon: 'star' }
]

function isActive(to: string): boolean {
  if (to === '/account') return route.path === '/account'
  return route.path.startsWith(to)
}

async function onLogout(): Promise<void> {
  await logoutUser()
  router.push('/')
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-brand-surface">
    <SiteHeader />

    <div class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Sol yan menu -->
        <aside class="lg:col-span-3">
          <div class="border border-gray-200 bg-white">
            <div class="flex items-center gap-3 border-b border-gray-200 p-5">
              <BaseAvatar :name="authStore.user?.fullName || 'KRONO'" size="md" />
              <div class="min-w-0">
                <p class="truncate text-sm font-bold text-brand-navy">
                  {{ authStore.user?.fullName || 'Hesabım' }}
                </p>
                <p class="truncate text-xs text-gray-500">
                  {{ authStore.user?.email || '' }}
                </p>
              </div>
            </div>

            <nav aria-label="Hesap menüsü" class="p-2">
              <NuxtLink
                v-for="item in navItems"
                :key="item.to"
                :to="item.to"
                :class="[
                  'flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium transition-colors',
                  isActive(item.to)
                    ? 'bg-brand-navy text-white'
                    : 'text-gray-700 hover:bg-brand-surface hover:text-brand-navy'
                ]"
              >
                <BaseIcon :name="item.icon" :size="17" />
                <span>{{ item.label }}</span>
              </NuxtLink>

              <button
                type="button"
                class="mt-2 flex w-full items-center gap-3 border-t border-gray-100 px-3.5 py-3 text-sm font-medium text-red-600 hover:bg-red-50"
                @click="onLogout"
              >
                <BaseIcon name="logout" :size="17" />
                <span>Çıkış Yap</span>
              </button>
            </nav>
          </div>
        </aside>

        <!-- Sag icerik alani -->
        <main class="min-w-0 lg:col-span-9">
          <div class="border border-gray-200 bg-white p-5 sm:p-8">
            <slot />
          </div>
        </main>
      </div>
    </div>

    <SiteFooter />
    <MiniCartDrawer />
    <MobileMenuDrawer />
    <QuickViewModal />
    <AuthModal />
    <AddressModal />
    <ToastContainer />
  </div>
</template>
