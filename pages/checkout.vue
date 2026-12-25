<!--
  ============================================================================
  SAYFA (CSR + Protected): Cok Adimli Odeme (pages/checkout.vue)
  ----------------------------------------------------------------------------
  RENDER MODU: CSR (routeRules: '/checkout' -> ssr: false)
  TEMPLATE: layouts/checkout.vue
  MIDDLEWARE: ['auth', 'cart-not-empty']
  ADIMLAR: 1. Adres -> 2. Kargo -> 3. Odeme (Istemci tarafli dogrulamali)
  KULLANDIGI STORE: auth, cart, ui
  KULLANDIGI COMPOSABLE: useOrders, useFormValidation
  KULLANDIGI ORGANISM: CheckoutSummary
  KULLANDIGI MOLECULE: StepIndicator, FormField
  ============================================================================
-->
<script setup lang="ts">
import type { PaymentMethod } from '~/types'

definePageMeta({
  layout: 'checkout',
  middleware: ['auth', 'cart-not-empty']
})

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const uiStore = useUiStore()
const toast = useToast()
const { placeOrder } = useOrders()

const steps = [
  { number: 1, label: 'Adres' },
  { number: 2, label: 'Kargo' },
  { number: 3, label: 'Ödeme' }
]
const currentStep = ref(1)
const selectedAddressId = ref(
  authStore.addresses.find((a) => a.isDefault)?.id || authStore.addresses[0]?.id || ''
)
const paymentMethod = ref<PaymentMethod>('credit-card')
const submitting = ref(false)

watch(
  () => authStore.addresses,
  (list) => {
    if (!selectedAddressId.value && list.length > 0) {
      selectedAddressId.value = list[0].id
    }
  },
  { deep: true }
)

const cardForm = reactive({
  cardHolder: authStore.user?.fullName || '',
  cardNumber: '',
  expiry: '',
  cvv: ''
})

const cardValidation = useFormValidation(cardForm, {
  cardHolder: [(v) => (v.trim().length < 3 ? 'Kart üzerindeki isim zorunludur.' : null)],
  cardNumber: [(v) => (!isValidCardNumber(v) ? '16 haneli kart numarası girin.' : null)],
  expiry: [(v) => (!isValidExpiry(v) ? 'AA/YY formatında girin (örn: 08/29).' : null)],
  cvv: [(v) => (!/^\d{3,4}$/.test(v.trim()) ? '3 veya 4 haneli güvenlik kodu girin.' : null)]
})

const selectedAddress = computed(() =>
  authStore.addresses.find((a) => a.id === selectedAddressId.value)
)

function nextFromAddress(): void {
  if (!selectedAddress.value) {
    toast.warning('Adres seçin', 'Devam etmek için bir teslimat adresi seçin veya ekleyin.')
    return
  }
  currentStep.value = 2
}

async function onCompleteOrder(): Promise<void> {
  if (!selectedAddress.value) {
    currentStep.value = 1
    return
  }
  if (paymentMethod.value === 'credit-card' && !cardValidation.validateAll()) {
    toast.error('Kart bilgileri eksik', 'Lütfen işaretli alanları kontrol edin.')
    return
  }
  submitting.value = true
  try {
    const order = await placeOrder(selectedAddress.value, paymentMethod.value)
    if (order) {
      router.push({ path: '/order-success', query: { orderId: order.id, no: order.orderNumber } })
    }
  } finally {
    submitting.value = false
  }
}

useSeoMeta({
  title: 'Ödeme Adımları'
})
</script>

<template>
  <div class="space-y-8">
    <StepIndicator :steps="steps" :current-step="currentStep" />

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div class="lg:col-span-8">
        <!-- ADIM 1: TESLIMAT ADRESI -->
        <section v-if="currentStep === 1" class="border border-gray-200 bg-white p-6 space-y-5">
          <div class="flex items-center justify-between border-b border-gray-200 pb-3">
            <h1 class="text-lg font-bold text-brand-navy">1. Teslimat Adresi Seçin</h1>
            <BaseButton variant="outline" size="sm" @click="uiStore.openAddressModal()">
              + Yeni Adres
            </BaseButton>
          </div>

          <EmptyState
            v-if="authStore.addresses.length === 0"
            title="Kayıtlı adresiniz yok"
            description="Siparişi tamamlayabilmek için lütfen bir teslimat adresi ekleyin."
            icon="map-pin"
            action-label="Adres Ekle"
            @action="uiStore.openAddressModal()"
          />

          <div v-else class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label
              v-for="addr in authStore.addresses"
              :key="addr.id"
              :class="[
                'cursor-pointer border p-4 transition-colors',
                selectedAddressId === addr.id
                  ? 'border-brand-blue bg-blue-50/40'
                  : 'border-gray-200 hover:border-gray-400'
              ]"
            >
              <div class="flex items-center justify-between gap-2">
                <BaseRadio v-model="selectedAddressId" :value="addr.id" name="address" :label="addr.title" />
                <BaseBadge v-if="addr.isDefault" variant="primary">Varsayılan</BaseBadge>
              </div>
              <p class="mt-2 text-xs font-semibold text-brand-ink">{{ addr.recipientName }}</p>
              <p class="mt-1 text-xs text-gray-600">{{ addr.fullAddress }}</p>
              <p class="text-xs text-gray-500">{{ addr.district }} / {{ addr.city }} · {{ addr.phone }}</p>
            </label>
          </div>

          <div class="flex justify-end pt-3">
            <BaseButton variant="primary" size="lg" @click="nextFromAddress">
              Kargo Seçimine Geç →
            </BaseButton>
          </div>
        </section>

        <!-- ADIM 2: KARGO YONTEMI -->
        <section v-else-if="currentStep === 2" class="border border-gray-200 bg-white p-6 space-y-5">
          <div class="border-b border-gray-200 pb-3">
            <h1 class="text-lg font-bold text-brand-navy">2. Kargo Yöntemini Seçin</h1>
          </div>

          <div class="space-y-3">
            <label
              v-for="method in cartStore.shippingMethods"
              :key="method.id"
              :class="[
                'flex cursor-pointer items-center justify-between border p-4 transition-colors',
                cartStore.selectedShippingId === method.id
                  ? 'border-brand-blue bg-blue-50/40'
                  : 'border-gray-200 hover:border-gray-400'
              ]"
            >
              <div class="flex items-start gap-3">
                <BaseRadio
                  :model-value="cartStore.selectedShippingId"
                  :value="method.id"
                  name="shipping"
                  @update:model-value="cartStore.setShippingMethod($event)"
                />
                <div>
                  <p class="text-sm font-bold text-brand-ink">{{ method.name }}</p>
                  <p class="text-xs text-gray-500">{{ method.description }} · {{ method.estimatedDays }}</p>
                </div>
              </div>
              <span class="text-sm font-bold text-brand-navy">
                {{
                  method.price === 0 || (method.id === 'standart' && cartStore.subtotal >= 2500)
                    ? 'ÜCRETSİZ'
                    : formatPrice(method.price)
                }}
              </span>
            </label>
          </div>

          <div class="flex items-center justify-between pt-3">
            <BaseButton variant="outline" @click="currentStep = 1">← Geri</BaseButton>
            <BaseButton variant="primary" size="lg" @click="currentStep = 3">
              Ödeme Bilgilerine Geç →
            </BaseButton>
          </div>
        </section>

        <!-- ADIM 3: ODEME BILGILERI (SIMULE EDILIR) -->
        <section v-else class="border border-gray-200 bg-white p-6 space-y-5">
          <div class="border-b border-gray-200 pb-3">
            <h1 class="text-lg font-bold text-brand-navy">3. Ödeme Yöntemi (Simülasyon)</h1>
            <p class="mt-1 text-xs text-gray-500">
              Gerçek tahsilat yapılmaz. Doğrulama için örnek 16 haneli bir numara (örn: 4543123412341234) girebilirsiniz.
            </p>
          </div>

          <div class="flex flex-wrap gap-3">
            <button
              type="button"
              :class="[
                'border px-4 py-2.5 text-xs font-bold uppercase tracking-wider',
                paymentMethod === 'credit-card' ? 'border-brand-navy bg-brand-navy text-white' : 'border-gray-300 text-gray-700'
              ]"
              @click="paymentMethod = 'credit-card'"
            >
              Kredi / Banka Kartı
            </button>
            <button
              type="button"
              :class="[
                'border px-4 py-2.5 text-xs font-bold uppercase tracking-wider',
                paymentMethod === 'bank-transfer' ? 'border-brand-navy bg-brand-navy text-white' : 'border-gray-300 text-gray-700'
              ]"
              @click="paymentMethod = 'bank-transfer'"
            >
              Havale / EFT
            </button>
          </div>

          <div v-if="paymentMethod === 'credit-card'" class="space-y-4">
            <FormField label="Kart Üzerindeki Ad Soyad" for-id="cc-name" :error="cardValidation.errors.cardHolder" required>
              <BaseInput id="cc-name" v-model="cardForm.cardHolder" placeholder="Ad Soyad" :has-error="Boolean(cardValidation.errors.cardHolder)" />
            </FormField>
            <FormField label="Kart Numarası" for-id="cc-num" :error="cardValidation.errors.cardNumber" required>
              <BaseInput id="cc-num" v-model="cardForm.cardNumber" placeholder="4543 1234 1234 1234" :has-error="Boolean(cardValidation.errors.cardNumber)" />
            </FormField>
            <div class="grid grid-cols-2 gap-4">
              <FormField label="Son Kullanma (AA/YY)" for-id="cc-exp" :error="cardValidation.errors.expiry" required>
                <BaseInput id="cc-exp" v-model="cardForm.expiry" placeholder="08/29" :has-error="Boolean(cardValidation.errors.expiry)" />
              </FormField>
              <FormField label="CVV" for-id="cc-cvv" :error="cardValidation.errors.cvv" required>
                <BaseInput id="cc-cvv" v-model="cardForm.cvv" placeholder="123" :has-error="Boolean(cardValidation.errors.cvv)" />
              </FormField>
            </div>
          </div>

          <div v-else class="border border-blue-200 bg-blue-50 p-4 text-xs text-blue-900">
            Sipariş onaylandıktan sonra havale/EFT bilgilendirme detayları (simülasyon) sipariş özeti ekranında gösterilir.
          </div>

          <div class="flex items-center justify-between pt-3">
            <BaseButton variant="outline" @click="currentStep = 2">← Geri</BaseButton>
            <BaseButton variant="accent" size="lg" :loading="submitting" @click="onCompleteOrder">
              Siparişi Onayla
            </BaseButton>
          </div>
        </section>
      </div>

      <div class="lg:col-span-4">
        <CheckoutSummary :show-coupon="false" />
      </div>
    </div>
  </div>
</template>
