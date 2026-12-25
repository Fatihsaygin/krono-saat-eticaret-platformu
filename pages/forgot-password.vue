<!--
  SAYFA (CSR + guest middleware): Sifre Sifirlama (pages/forgot-password.vue)
  TEMPLATE: layouts/auth.vue
-->
<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

const { requestPasswordReset } = useAuth()
const form = reactive({ email: '' })
const sent = ref(false)

const validation = useFormValidation(form, {
  email: [
    (v) => (!v.trim() ? 'E-posta zorunludur.' : null),
    (v) => (!isValidEmail(v) ? 'Geçerli bir e-posta adresi girin.' : null)
  ]
})

async function onSubmit(): Promise<void> {
  if (!validation.validateAll()) return
  const ok = await requestPasswordReset(form.email)
  if (ok) sent.value = true
}

useSeoMeta({
  title: 'Şifre Sıfırlama'
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-black text-brand-navy">Şifre Sıfırlama</h1>
      <p class="mt-1 text-sm text-gray-500">
        Kayıtlı e-posta adresinizi girin, sıfırlama bağlantısını gönderelim.
      </p>
    </div>

    <div v-if="sent" class="border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
      Şifre sıfırlama bağlantısı <strong>{{ form.email }}</strong> adresine gönderildi (simülasyon).
    </div>

    <form v-else class="space-y-4" @submit.prevent="onSubmit">
      <FormField label="E-posta" for-id="fp-email" :error="validation.errors.email" required>
        <BaseInput id="fp-email" v-model="form.email" type="email" placeholder="ornek@eposta.com" :has-error="Boolean(validation.errors.email)" />
      </FormField>

      <BaseButton type="submit" variant="primary" size="lg" block>
        Sıfırlama Bağlantısı Gönder
      </BaseButton>
    </form>

    <p class="border-t border-gray-100 pt-4 text-center text-xs text-gray-600">
      <NuxtLink to="/login" class="font-bold text-brand-blue hover:underline">
        ← Giriş sayfasına dön
      </NuxtLink>
    </p>
  </div>
</template>
