<!--
  SAYFA (SSG / Prerender): Iletisim (pages/contact.vue)
-->
<script setup lang="ts">
const toast = useToast()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})
const submitted = ref(false)

const validation = useFormValidation(form, {
  name: [(v) => (v.trim().length < 3 ? 'Ad soyad en az 3 karakter olmalıdır.' : null)],
  email: [
    (v) => (!v.trim() ? 'E-posta zorunludur.' : null),
    (v) => (!isValidEmail(v) ? 'Geçerli bir e-posta girin.' : null)
  ],
  subject: [(v) => (v.trim().length < 3 ? 'Konu başlığı zorunludur.' : null)],
  message: [(v) => (v.trim().length < 15 ? 'Mesajınız en az 15 karakter olmalıdır.' : null)]
})

function onSubmit(): void {
  if (!validation.validateAll()) return
  submitted.value = true
  toast.success('Mesajınız alındı', 'En kısa sürede dönüş yapılacaktır (simülasyon).')
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
}

useSeoMeta({
  title: 'İletişim',
  description: 'KRONO Saat müşteri hizmetleri ve destek iletişim bilgileri.'
})
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-10 sm:px-6">
    <Breadcrumb :items="[{ label: 'İletişim' }]" />
    <h1 class="text-3xl font-black text-brand-navy">İletişim</h1>
    <p class="mt-2 text-sm text-gray-500">
      Sorularınız, teknik destek veya sipariş yardımı için bize yazabilirsiniz.
    </p>

    <div class="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
      <div class="space-y-4 md:col-span-5">
        <div class="border border-gray-200 bg-brand-surface p-5 space-y-4 text-sm">
          <div class="flex items-start gap-3">
            <BaseIcon name="mail" :size="18" class="text-brand-blue mt-0.5" />
            <div>
              <p class="font-bold text-brand-navy">E-posta</p>
              <p class="text-gray-600">destek@krono-egitim.test</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <BaseIcon name="phone" :size="18" class="text-brand-blue mt-0.5" />
            <div>
              <p class="font-bold text-brand-navy">Müşteri Hattı</p>
              <p class="text-gray-600">0850 000 00 00 (Hafta içi 09:00–18:00)</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <BaseIcon name="map-pin" :size="18" class="text-brand-blue mt-0.5" />
            <div>
              <p class="font-bold text-brand-navy">Adres</p>
              <p class="text-gray-600">Örnek Teknoloji Kampüsü, Kadıköy / İstanbul</p>
            </div>
          </div>
        </div>
      </div>

      <div class="md:col-span-7">
        <div v-if="submitted" class="border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-800">
          Mesajınız başarıyla iletildi (eğitim amaçlı simülasyon). Teşekkür ederiz!
        </div>

        <form v-else class="border border-gray-200 bg-white p-6 space-y-4" @submit.prevent="onSubmit">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Ad Soyad" for-id="c-name" :error="validation.errors.name" required>
              <BaseInput id="c-name" v-model="form.name" placeholder="Ad Soyad" :has-error="Boolean(validation.errors.name)" />
            </FormField>
            <FormField label="E-posta" for-id="c-email" :error="validation.errors.email" required>
              <BaseInput id="c-email" v-model="form.email" type="email" placeholder="ornek@eposta.com" :has-error="Boolean(validation.errors.email)" />
            </FormField>
          </div>
          <FormField label="Konu" for-id="c-sub" :error="validation.errors.subject" required>
            <BaseInput id="c-sub" v-model="form.subject" placeholder="Konu başlığı" :has-error="Boolean(validation.errors.subject)" />
          </FormField>
          <FormField label="Mesajınız" for-id="c-msg" :error="validation.errors.message" required>
            <BaseTextarea id="c-msg" v-model="form.message" :rows="5" placeholder="Mesajınızı buraya yazın..." :has-error="Boolean(validation.errors.message)" />
          </FormField>
          <BaseButton type="submit" variant="primary" size="lg">
            Mesajı Gönder
          </BaseButton>
        </form>
      </div>
    </div>
  </div>
</template>
