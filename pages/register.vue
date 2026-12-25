<!--
  SAYFA (CSR + guest middleware): Kayit Ol (pages/register.vue)
  TEMPLATE: layouts/auth.vue
-->
<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

const router = useRouter()
const authStore = useAuthStore()
const { registerWithEmail } = useAuth()

const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  password: '',
  passwordConfirm: ''
})

const validation = useFormValidation(form, {
  fullName: [(v) => (v.trim().length < 3 ? 'Ad soyad en az 3 karakter olmalıdır.' : null)],
  email: [
    (v) => (!v.trim() ? 'E-posta zorunludur.' : null),
    (v) => (!isValidEmail(v) ? 'Geçerli bir e-posta adresi girin.' : null)
  ],
  password: [(v) => (v.length < 6 ? 'Şifre en az 6 karakter olmalıdır.' : null)],
  passwordConfirm: [
    (v, all) => (v !== all.password ? 'Şifreler birbiriyle eşleşmiyor.' : null)
  ]
})

async function onSubmit(): Promise<void> {
  if (!validation.validateAll()) return
  const ok = await registerWithEmail(form.fullName, form.email, form.password, form.phone)
  if (ok) {
    router.push('/account')
  }
}

useSeoMeta({
  title: 'Kayıt Ol'
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-black text-brand-navy">Hesap Oluştur</h1>
      <p class="mt-1 text-sm text-gray-500">
        Hızlı sipariş ve kampanya avantajları için hemen katılın.
      </p>
    </div>

    <form class="space-y-4" @submit.prevent="onSubmit">
      <FormField label="Ad Soyad" for-id="reg-name" :error="validation.errors.fullName" required>
        <BaseInput id="reg-name" v-model="form.fullName" placeholder="Adınız Soyadınız" :has-error="Boolean(validation.errors.fullName)" />
      </FormField>

      <FormField label="E-posta" for-id="reg-email" :error="validation.errors.email" required>
        <BaseInput id="reg-email" v-model="form.email" type="email" placeholder="ornek@eposta.com" :has-error="Boolean(validation.errors.email)" />
      </FormField>

      <FormField label="Telefon (Opsiyonel)" for-id="reg-phone">
        <BaseInput id="reg-phone" v-model="form.phone" placeholder="0532 000 00 00" />
      </FormField>

      <FormField label="Şifre" for-id="reg-pass" :error="validation.errors.password" required>
        <BaseInput id="reg-pass" v-model="form.password" type="password" placeholder="En az 6 karakter" :has-error="Boolean(validation.errors.password)" />
      </FormField>

      <FormField label="Şifre Tekrar" for-id="reg-pass2" :error="validation.errors.passwordConfirm" required>
        <BaseInput id="reg-pass2" v-model="form.passwordConfirm" type="password" placeholder="Şifreyi tekrar girin" :has-error="Boolean(validation.errors.passwordConfirm)" />
      </FormField>

      <BaseButton type="submit" variant="primary" size="lg" block :loading="authStore.isLoading">
        Kayıt Ol
      </BaseButton>
    </form>

    <p class="border-t border-gray-100 pt-4 text-center text-xs text-gray-600">
      Zaten üye misiniz?
      <NuxtLink to="/login" class="font-bold text-brand-blue hover:underline">
        Giriş Yap
      </NuxtLink>
    </p>
  </div>
</template>
