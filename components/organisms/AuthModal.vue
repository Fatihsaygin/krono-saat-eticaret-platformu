<!--
  ORGANISM #10: AuthModal (components/organisms/AuthModal.vue)
  Sayfadan cikmadan giris / kayit yapmayi saglayan dogrulamali modal pencere.
  KULLANDIGI STORE: ui, auth
  KULLANDIGI COMPOSABLE: useAuth, useFormValidation
  KULLANDIGI ATOM/MOLECULE: BaseLogo, BaseIcon, BaseInput, BaseButton, FormField
-->
<script setup lang="ts">
const uiStore = useUiStore()
const authStore = useAuthStore()
const { loginWithEmail, registerWithEmail } = useAuth()

const loginForm = reactive({ email: '', password: '' })
const registerForm = reactive({ fullName: '', email: '', password: '' })

const loginValidation = useFormValidation(loginForm, {
  email: [
    (v) => (!v.trim() ? 'E-posta zorunludur.' : null),
    (v) => (!isValidEmail(v) ? 'Geçerli bir e-posta girin.' : null)
  ],
  password: [(v) => (v.length < 6 ? 'Şifre en az 6 karakter olmalıdır.' : null)]
})

const registerValidation = useFormValidation(registerForm, {
  fullName: [(v) => (v.trim().length < 3 ? 'Ad soyad en az 3 karakter olmalıdır.' : null)],
  email: [
    (v) => (!v.trim() ? 'E-posta zorunludur.' : null),
    (v) => (!isValidEmail(v) ? 'Geçerli bir e-posta girin.' : null)
  ],
  password: [(v) => (v.length < 6 ? 'Şifre en az 6 karakter olmalıdır.' : null)]
})

async function onLogin(): Promise<void> {
  if (!loginValidation.validateAll()) return
  const ok = await loginWithEmail(loginForm.email, loginForm.password)
  if (ok) {
    uiStore.closeAuthModal()
    loginForm.password = ''
  }
}

async function onRegister(): Promise<void> {
  if (!registerValidation.validateAll()) return
  const ok = await registerWithEmail(
    registerForm.fullName,
    registerForm.email,
    registerForm.password
  )
  if (ok) {
    uiStore.closeAuthModal()
    registerForm.password = ''
  }
}

function fillDemo(): void {
  loginForm.email = 'demo@krono.test'
  loginForm.password = 'Krono123!'
  loginValidation.clearErrors()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="uiStore.isAuthModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Giriş veya kayıt penceresi"
      >
        <div class="fixed inset-0 bg-black/55" @click="uiStore.closeAuthModal()" />
        <div class="relative z-10 w-full max-w-md bg-white p-6 shadow-2xl">
          <button
            type="button"
            class="absolute right-4 top-4 text-gray-400 hover:text-brand-ink"
            aria-label="Pencereyi kapat"
            @click="uiStore.closeAuthModal()"
          >
            <BaseIcon name="close" :size="20" />
          </button>

          <div class="mb-5 text-center">
            <BaseLogo size="sm" />
            <p class="mt-2 text-xs text-gray-500">
              Favorilerinizi, adreslerinizi ve siparişlerinizi senkronize edin.
            </p>
          </div>

          <div class="mb-5 grid grid-cols-2 border border-gray-200">
            <button
              type="button"
              :class="[
                'py-2.5 text-xs font-bold uppercase tracking-wider transition-colors',
                uiStore.authModalMode === 'login'
                  ? 'bg-brand-navy text-white'
                  : 'bg-white text-gray-600'
              ]"
              @click="uiStore.authModalMode = 'login'"
            >
              Giriş Yap
            </button>
            <button
              type="button"
              :class="[
                'py-2.5 text-xs font-bold uppercase tracking-wider transition-colors',
                uiStore.authModalMode === 'register'
                  ? 'bg-brand-navy text-white'
                  : 'bg-white text-gray-600'
              ]"
              @click="uiStore.authModalMode = 'register'"
            >
              Kayıt Ol
            </button>
          </div>

          <form v-if="uiStore.authModalMode === 'login'" class="space-y-4" @submit.prevent="onLogin">
            <FormField label="E-posta" for-id="modal-login-email" :error="loginValidation.errors.email" required>
              <BaseInput
                id="modal-login-email"
                v-model="loginForm.email"
                type="email"
                placeholder="ornek@eposta.com"
                :has-error="Boolean(loginValidation.errors.email)"
              />
            </FormField>

            <FormField label="Şifre" for-id="modal-login-pass" :error="loginValidation.errors.password" required>
              <BaseInput
                id="modal-login-pass"
                v-model="loginForm.password"
                type="password"
                placeholder="En az 6 karakter"
                :has-error="Boolean(loginValidation.errors.password)"
              />
            </FormField>

            <div class="flex items-center justify-between text-xs">
              <button type="button" class="font-semibold text-brand-blue hover:underline" @click="fillDemo">
                Demo hesabı doldur
              </button>
              <NuxtLink
                to="/forgot-password"
                class="text-gray-500 hover:text-brand-ink"
                @click="uiStore.closeAuthModal()"
              >
                Şifremi unuttum
              </NuxtLink>
            </div>

            <BaseButton type="submit" variant="primary" block :loading="authStore.isLoading">
              Giriş Yap
            </BaseButton>
          </form>

          <form v-else class="space-y-4" @submit.prevent="onRegister">
            <FormField label="Ad Soyad" for-id="modal-reg-name" :error="registerValidation.errors.fullName" required>
              <BaseInput
                id="modal-reg-name"
                v-model="registerForm.fullName"
                placeholder="Adınız Soyadınız"
                :has-error="Boolean(registerValidation.errors.fullName)"
              />
            </FormField>

            <FormField label="E-posta" for-id="modal-reg-email" :error="registerValidation.errors.email" required>
              <BaseInput
                id="modal-reg-email"
                v-model="registerForm.email"
                type="email"
                placeholder="ornek@eposta.com"
                :has-error="Boolean(registerValidation.errors.email)"
              />
            </FormField>

            <FormField label="Şifre" for-id="modal-reg-pass" :error="registerValidation.errors.password" required>
              <BaseInput
                id="modal-reg-pass"
                v-model="registerForm.password"
                type="password"
                placeholder="En az 6 karakter"
                :has-error="Boolean(registerValidation.errors.password)"
              />
            </FormField>

            <BaseButton type="submit" variant="primary" block :loading="authStore.isLoading">
              Hesap Oluştur
            </BaseButton>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
