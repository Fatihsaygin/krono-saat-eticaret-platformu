<!--
  ORGANISM #13: ReviewSection (components/organisms/ReviewSection.vue)
  Urun detay sayfasindaki yorum listesi ve yeni yorum ekleme formu.
  KULLANDIGI STORE: auth, ui
  KULLANDIGI COMPOSABLE: useOrders, useFormValidation
  KULLANDIGI ATOM/MOLECULE: BaseRating, BaseBadge, BaseInput, BaseTextarea,
                            BaseButton, BaseAvatar, RatingSummary, FormField
  KULLANILDIGI SAYFA: pages/product/[id].vue
-->
<script setup lang="ts">
interface Props {
  productId: string
  productName: string
  averageRating: number
  baseReviewCount: number
}

const props = defineProps<Props>()

const authStore = useAuthStore()
const uiStore = useUiStore()
const { submitReview } = useOrders()

const reviews = computed(() => authStore.getReviewsForProduct(props.productId))

const rating = ref(5)
const form = reactive({ title: '', comment: '' })
const submitting = ref(false)

const validation = useFormValidation(form, {
  title: [(v) => (v.trim().length < 3 ? 'Başlık en az 3 karakter olmalıdır.' : null)],
  comment: [(v) => (v.trim().length < 10 ? 'Yorum en az 10 karakter olmalıdır.' : null)]
})

async function onSubmit(): Promise<void> {
  if (!authStore.isAuthenticated) {
    uiStore.openAuthModal('login')
    return
  }
  if (!validation.validateAll()) return
  submitting.value = true
  try {
    const ok = await submitReview({
      productId: props.productId,
      productName: props.productName,
      rating: rating.value,
      title: form.title,
      comment: form.comment
    })
    if (ok) {
      form.title = ''
      form.comment = ''
      rating.value = 5
      validation.clearErrors()
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="space-y-6" aria-labelledby="reviews-heading">
    <div class="flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-4">
      <div>
        <h2 id="reviews-heading" class="text-xl font-bold text-brand-navy">
          Müşteri Değerlendirmeleri
        </h2>
        <RatingSummary
          :rating="averageRating"
          :count="baseReviewCount + reviews.length"
          :size="16"
          class="mt-1"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <!-- Yorum listesi -->
      <div class="space-y-4 lg:col-span-7">
        <div
          v-if="reviews.length === 0"
          class="border border-dashed border-gray-300 bg-brand-surface p-6 text-sm text-gray-600"
        >
          Bu ürün için henüz yorum yazılmamış. İlk değerlendirmeyi siz yapabilirsiniz!
        </div>

        <article
          v-for="review in reviews"
          :key="review.id"
          class="border border-gray-200 bg-white p-5 space-y-2.5"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <BaseAvatar :name="review.userName" size="sm" />
              <div>
                <p class="text-sm font-semibold text-brand-ink">{{ review.userName }}</p>
                <p class="text-[11px] text-gray-400">{{ formatDate(review.createdAt) }}</p>
              </div>
            </div>
            <BaseBadge v-if="review.verifiedPurchase" variant="success">
              Doğrulanmış Alışveriş
            </BaseBadge>
          </div>
          <BaseRating :value="review.rating" :size="14" />
          <h3 class="text-sm font-bold text-brand-ink">{{ review.title }}</h3>
          <p class="text-sm text-gray-600 leading-relaxed">{{ review.comment }}</p>
        </article>
      </div>

      <!-- Yorum yazma formu -->
      <div class="lg:col-span-5">
        <div class="border border-gray-200 bg-brand-surface p-5">
          <h3 class="text-sm font-bold uppercase tracking-wider text-brand-navy">
            Değerlendirme Yaz
          </h3>

          <div v-if="!authStore.isAuthenticated" class="mt-4 space-y-3 text-sm text-gray-600">
            <p>Ürün hakkında yorum paylaşmak için hesabınıza giriş yapmanız gerekir.</p>
            <BaseButton variant="primary" size="sm" @click="uiStore.openAuthModal('login')">
              Giriş Yap
            </BaseButton>
          </div>

          <form v-else class="mt-4 space-y-4" @submit.prevent="onSubmit">
            <div>
              <p class="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-700">
                Puanınız
              </p>
              <BaseRating v-model:value="rating" :size="22" interactive />
            </div>

            <FormField label="Başlık" for-id="rev-title" :error="validation.errors.title" required>
              <BaseInput id="rev-title" v-model="form.title" placeholder="Kısa bir özet başlık" :has-error="Boolean(validation.errors.title)" />
            </FormField>

            <FormField label="Yorumunuz" for-id="rev-comment" :error="validation.errors.comment" required>
              <BaseTextarea id="rev-comment" v-model="form.comment" :rows="4" placeholder="Ürün deneyiminizi paylaşın..." :has-error="Boolean(validation.errors.comment)" />
            </FormField>

            <BaseButton type="submit" variant="secondary" block :loading="submitting">
              Yorumu Gönder
            </BaseButton>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
