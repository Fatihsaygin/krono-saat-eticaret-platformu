<!--
  SAYFA (CSR + guest middleware): Giris Yap (pages/login.vue)
  TEMPLATE: layouts/auth.vue
-->
<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const { loginWithEmail } = useAuth()

const form = reactive({ email: '', password: '' })
const validation = useFormValidation(form, {
  email: [
    (v) => (!v.trim() ? 'E-posta zorunludur.' : null),
    (v) => (!isValidEmail(v) ? 'Geçerli bir e-posta adresi girin.' : null)
  ],
  password: [(v) => (v.length < 6 ? 'Şifre en az 6 karakter olmalıdır.' : null)]
})

function fillDemo(): void {
  form.email = 'demo@krono.test'
  form.password = 'Krono123!'
  validation.clearErrors()
}

async function onSubmit(): Promise<void> {
  if (!validation.validateAll()) return
  const ok = await loginWithEmail(form.email, form.password)
  if (ok) {
    const redirect = String(route.query.redirect || '/account')
    router.push(redirect)
  }
}

useSeoMeta({
  title: 'Giriş Yap'
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-black text-brand-navy">Giriş Yap</h1>
      <p class="mt-1 text-sm text-gray-500">
        Siparişlerinizi, favorilerinizi ve adreslerinizi yönetin.
      </p>
    </div>

    <div class="border border-blue-200 bg-blue-50 p-3 text-xs text-blue-900">
      <strong>Demo Hesap:</strong> demo@krono.test / Krono123!
      <button type="button" class="ml-2 font-bold underline" @click="fillDemo">
        Otomatik doldur
      </button>
    </div>

    <form class="space-y-4" @submit.prevent="onSubmit">
      <FormField label="E-posta" for-id="login-email" :error="validation.errors.email" required>
        <BaseInput id="login-email" v-model="form.email" type="email" autocomplete="email" placeholder="ornek@eposta.com" :has-error="Boolean(validation.errors.email)" />
      </FormField>

      <FormField label="Şifre" for-id="login-password" :error="validation.errors.password" required>
        <BaseInput id="login-password" v-model="form.password" type="password" autocomplete="current-password" placeholder="••••••" :has-error="Boolean(validation.errors.password)" />
      </FormField>

      <div class="flex justify-end">
        <NuxtLink to="/forgot-password" class="text-xs font-semibold text-brand-blue hover:underline">
          Şifremi unuttum
        </NuxtLink>
      </div>

      <BaseButton type="submit" variant="primary" size="lg" block :loading="authStore.isLoading">
        Giriş Yap
      </BaseButton>
    </form>

    <p class="border-t border-gray-100 pt-4 text-center text-xs text-gray-600">
      Hesabınız yok mu?
      <NuxtLink to="/register" class="font-bold text-brand-blue hover:underline">
        Kayıt Ol
      </NuxtLink>
    </p>
  </div>
</template>
