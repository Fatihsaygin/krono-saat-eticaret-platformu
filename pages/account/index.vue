<!--
  SAYFA (CSR + Protected): Profilim (pages/account/index.vue)
  TEMPLATE: layouts/account.vue | MIDDLEWARE: auth
-->
<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const authStore = useAuthStore()
const favoritesStore = useFavoritesStore()
const toast = useToast()

const form = reactive({
  fullName: authStore.user?.fullName || '',
  phone: authStore.user?.phone || ''
})
const saving = ref(false)

watch(
  () => authStore.user,
  (u) => {
    if (u) {
      form.fullName = u.fullName
      form.phone = u.phone
    }
  },
  { immediate: true }
)

const validation = useFormValidation(form, {
  fullName: [(v) => (v.trim().length < 3 ? 'Ad soyad en az 3 karakter olmalıdır.' : null)],
  phone: [(v) => (v && !isValidPhone(v) ? 'Geçerli bir telefon numarası girin.' : null)]
})

async function onSave(): Promise<void> {
  if (!validation.validateAll()) return
  saving.value = true
  try {
    await authStore.updateUserProfile({ fullName: form.fullName, phone: form.phone })
    toast.success('Profil güncellendi')
  } finally {
    saving.value = false
  }
}

useSeoMeta({ title: 'Profilim' })
</script>

<template>
  <div class="space-y-8">
    <div class="border-b border-gray-200 pb-4">
      <h1 class="text-2xl font-black text-brand-navy">Profilim</h1>
      <p class="mt-1 text-xs text-gray-500">Hesap özetiniz ve kişisel bilgileriniz.</p>
    </div>

    <!-- Ozet kartlar -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div class="border border-gray-200 bg-brand-surface p-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-gray-500">Siparişlerim</p>
        <p class="mt-1 text-2xl font-black text-brand-navy tabular-nums">{{ authStore.orders.length }}</p>
      </div>
      <div class="border border-gray-200 bg-brand-surface p-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-gray-500">Adreslerim</p>
        <p class="mt-1 text-2xl font-black text-brand-navy tabular-nums">{{ authStore.addresses.length }}</p>
      </div>
      <div class="border border-gray-200 bg-brand-surface p-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-gray-500">Favorilerim</p>
        <p class="mt-1 text-2xl font-black text-brand-navy tabular-nums">{{ favoritesStore.count }}</p>
      </div>
    </div>

    <form class="max-w-lg space-y-4" @submit.prevent="onSave">
      <FormField label="Ad Soyad" for-id="prof-name" :error="validation.errors.fullName" required>
        <BaseInput id="prof-name" v-model="form.fullName" :has-error="Boolean(validation.errors.fullName)" />
      </FormField>

      <FormField label="E-posta" for-id="prof-email" hint="E-posta adresi değiştirilemez.">
        <BaseInput id="prof-email" :model-value="authStore.user?.email || ''" disabled />
      </FormField>

      <FormField label="Telefon" for-id="prof-phone" :error="validation.errors.phone">
        <BaseInput id="prof-phone" v-model="form.phone" placeholder="0532 000 00 00" :has-error="Boolean(validation.errors.phone)" />
      </FormField>

      <BaseButton type="submit" variant="primary" :loading="saving">
        Bilgileri Güncelle
      </BaseButton>
    </form>
  </div>
</template>
