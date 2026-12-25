<!--
  ORGANISM #11: AddressModal (components/organisms/AddressModal.vue)
  Adres ekleme ve duzenleme icin istemci tarafli dogrulamali modal pencere.
  KULLANDIGI STORE: ui
  KULLANDIGI COMPOSABLE: useAuth, useFormValidation
  KULLANDIGI ATOM/MOLECULE: BaseIcon, BaseInput, BaseSelect, BaseTextarea,
                            BaseCheckbox, BaseButton, FormField
-->
<script setup lang="ts">
const uiStore = useUiStore()
const { saveUserAddress } = useAuth()

const cities = [
  'İstanbul',
  'Ankara',
  'İzmir',
  'Bursa',
  'Antalya',
  'Adana',
  'Konya',
  'Trabzon',
  'Gaziantep',
  'Eskişehir'
].map((c) => ({ label: c, value: c }))

const form = reactive({
  title: '',
  recipientName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  postalCode: '',
  fullAddress: ''
})
const isDefault = ref(false)
const saving = ref(false)

const validation = useFormValidation(form, {
  title: [(v) => (v.trim().length < 2 ? 'Adres başlığı zorunludur.' : null)],
  recipientName: [(v) => (v.trim().length < 3 ? 'Alıcı ad soyad zorunludur.' : null)],
  phone: [(v) => (!isValidPhone(v) ? 'Geçerli bir telefon numarası girin.' : null)],
  city: [(v) => (!v ? 'Şehir seçin.' : null)],
  district: [(v) => (v.trim().length < 2 ? 'İlçe zorunludur.' : null)],
  fullAddress: [(v) => (v.trim().length < 10 ? 'Açık adres en az 10 karakter olmalıdır.' : null)]
})

watch(
  () => uiStore.isAddressModalOpen,
  (open) => {
    if (!open) return
    validation.clearErrors()
    const target = uiStore.editingAddress
    if (target) {
      form.title = target.title
      form.recipientName = target.recipientName
      form.phone = target.phone
      form.city = target.city
      form.district = target.district
      form.postalCode = target.postalCode
      form.fullAddress = target.fullAddress
      isDefault.value = target.isDefault
    } else {
      form.title = ''
      form.recipientName = ''
      form.phone = ''
      form.city = 'İstanbul'
      form.district = ''
      form.postalCode = ''
      form.fullAddress = ''
      isDefault.value = false
    }
  }
)

async function onSubmit(): Promise<void> {
  if (!validation.validateAll()) return
  saving.value = true
  try {
    const saved = await saveUserAddress(
      {
        title: form.title.trim(),
        recipientName: form.recipientName.trim(),
        phone: form.phone.trim(),
        city: form.city,
        district: form.district.trim(),
        postalCode: form.postalCode.trim(),
        fullAddress: form.fullAddress.trim(),
        isDefault: isDefault.value
      },
      uiStore.editingAddress?.id
    )
    if (saved) uiStore.closeAddressModal()
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="uiStore.isAddressModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Adres ekle veya düzenle"
      >
        <div class="fixed inset-0 bg-black/55" @click="uiStore.closeAddressModal()" />
        <div class="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl">
          <div class="mb-5 flex items-center justify-between border-b border-gray-200 pb-3">
            <h2 class="text-base font-bold text-brand-navy">
              {{ uiStore.editingAddress ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}
            </h2>
            <button
              type="button"
              class="text-gray-400 hover:text-brand-ink"
              aria-label="Kapat"
              @click="uiStore.closeAddressModal()"
            >
              <BaseIcon name="close" :size="20" />
            </button>
          </div>

          <form class="space-y-4" @submit.prevent="onSubmit">
            <FormField label="Adres Başlığı" for-id="addr-title" :error="validation.errors.title" required>
              <BaseInput id="addr-title" v-model="form.title" placeholder="Örn: Ev, İş" :has-error="Boolean(validation.errors.title)" />
            </FormField>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Alıcı Ad Soyad" for-id="addr-name" :error="validation.errors.recipientName" required>
                <BaseInput id="addr-name" v-model="form.recipientName" placeholder="Ad Soyad" :has-error="Boolean(validation.errors.recipientName)" />
              </FormField>
              <FormField label="Telefon" for-id="addr-phone" :error="validation.errors.phone" required>
                <BaseInput id="addr-phone" v-model="form.phone" placeholder="0532 000 00 00" :has-error="Boolean(validation.errors.phone)" />
              </FormField>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="İl" for-id="addr-city" :error="validation.errors.city" required>
                <BaseSelect id="addr-city" v-model="form.city" :options="cities" />
              </FormField>
              <FormField label="İlçe" for-id="addr-dist" :error="validation.errors.district" required>
                <BaseInput id="addr-dist" v-model="form.district" placeholder="Kadıköy" :has-error="Boolean(validation.errors.district)" />
              </FormField>
              <FormField label="Posta Kodu" for-id="addr-zip">
                <BaseInput id="addr-zip" v-model="form.postalCode" placeholder="34710" />
              </FormField>
            </div>

            <FormField label="Açık Adres" for-id="addr-full" :error="validation.errors.fullAddress" required>
              <BaseTextarea id="addr-full" v-model="form.fullAddress" :rows="3" placeholder="Mahalle, sokak, bina ve daire bilgisi" :has-error="Boolean(validation.errors.fullAddress)" />
            </FormField>

            <BaseCheckbox v-model="isDefault" label="Varsayılan teslimat adresi olarak kaydet" />

            <div class="flex justify-end gap-2 border-t border-gray-100 pt-4">
              <BaseButton type="button" variant="outline" @click="uiStore.closeAddressModal()">
                İptal
              </BaseButton>
              <BaseButton type="submit" variant="primary" :loading="saving">
                Kaydet
              </BaseButton>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
