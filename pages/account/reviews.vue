<!--
  SAYFA (CSR + Protected): Yorumlarim / Degerlendirmelerim (pages/account/reviews.vue)
  TEMPLATE: layouts/account.vue | MIDDLEWARE: auth
-->
<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const authStore = useAuthStore()
const toast = useToast()

async function onDelete(id: string): Promise<void> {
  await authStore.deleteReview(id)
  toast.info('Yorumunuz silindi')
}

useSeoMeta({ title: 'Yorumlarım' })
</script>

<template>
  <div class="space-y-6">
    <div class="border-b border-gray-200 pb-4">
      <h1 class="text-2xl font-black text-brand-navy">Yorumlarım</h1>
      <p class="mt-1 text-xs text-gray-500">Ürünlere yazdığınız tüm değerlendirmeler.</p>
    </div>

    <EmptyState
      v-if="authStore.userReviews.length === 0"
      title="Henüz yorumunuz yok"
      description="Ürün detay sayfalarından deneyiminizi paylaşabilirsiniz."
      icon="star"
    />

    <div v-else class="space-y-4">
      <article
        v-for="rev in authStore.userReviews"
        :key="rev.id"
        class="border border-gray-200 bg-brand-surface p-5 space-y-2"
      >
        <div class="flex flex-wrap items-center justify-between gap-2">
          <NuxtLink :to="`/product/${rev.productId}`" class="text-sm font-bold text-brand-blue hover:underline">
            {{ rev.productName }}
          </NuxtLink>
          <span class="text-xs text-gray-400">{{ formatDate(rev.createdAt) }}</span>
        </div>
        <BaseRating :value="rev.rating" :size="14" />
        <h2 class="text-sm font-bold text-brand-ink">{{ rev.title }}</h2>
        <p class="text-xs text-gray-600 leading-relaxed">{{ rev.comment }}</p>
        <div class="pt-2">
          <button type="button" class="text-xs font-semibold text-red-600 hover:underline" @click="onDelete(rev.id)">
            Yorumu Sil
          </button>
        </div>
      </article>
    </div>
  </div>
</template>
