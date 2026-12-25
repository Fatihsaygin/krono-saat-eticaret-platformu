<!--
  ORGANISM #6: FilterSidebar (components/organisms/FilterSidebar.vue)
  Hem masaustu yan panel hem de mobil cekmece (Filter Drawer) olarak calisir.
  KULLANDIGI STORE: catalog (marka listesi), ui (mobil cekmece acik/kapali)
  KULLANDIGI ATOM/MOLECULE: FilterGroup, BaseCheckbox, BaseInput, BaseButton, BaseIcon
  KULLANILDIGI SAYFALAR: pages/category/[slug].vue, pages/search.vue, pages/brand/[slug].vue
-->
<script setup lang="ts">
import type { StrapType, WaterResistance } from '~/types'

export interface FilterState {
  brands: string[]
  minPrice: string
  maxPrice: string
  strap: StrapType | ''
  waterResistance: WaterResistance | ''
  inStock: boolean
}

interface Props {
  modelValue: FilterState
  hideBrandFilter?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  hideBrandFilter: false
})

const emit = defineEmits<{
  'update:modelValue': [value: FilterState]
  reset: []
}>()

const catalogStore = useCatalogStore()
const uiStore = useUiStore()

const strapOptions: Array<{ label: string; value: StrapType }> = [
  { label: 'Paslanmaz Çelik', value: 'paslanmaz-celik' },
  { label: 'Silikon', value: 'silikon' },
  { label: 'Dayanıklı Reçine', value: 'recine' },
  { label: 'Hakiki Deri', value: 'deri' },
  { label: 'NATO Kumaş', value: 'kumas' },
  { label: 'Titanyum', value: 'titanyum' }
]

const waterOptions: WaterResistance[] = ['20 ATM', '10 ATM', '5 ATM', '3 ATM']

function update(partial: Partial<FilterState>): void {
  emit('update:modelValue', { ...props.modelValue, ...partial })
}

function toggleBrand(slug: string, checked: boolean): void {
  const next = checked
    ? [...new Set([...props.modelValue.brands, slug])]
    : props.modelValue.brands.filter((s) => s !== slug)
  update({ brands: next })
}
</script>

<template>
  <!-- Masaustu panel -->
  <aside class="hidden w-64 shrink-0 lg:block" aria-label="Ürün filtreleri">
    <div class="sticky top-32 border border-gray-200 bg-white p-4">
      <div class="flex items-center justify-between border-b border-gray-200 pb-3">
        <h2 class="flex items-center gap-2 text-sm font-bold text-brand-navy">
          <BaseIcon name="filter" :size="16" />
          <span>Filtreler</span>
        </h2>
        <button
          type="button"
          class="text-xs font-semibold text-brand-blue hover:underline"
          @click="emit('reset')"
        >
          Temizle
        </button>
      </div>

      <FilterGroup v-if="!hideBrandFilter" title="Seri / Marka">
        <BaseCheckbox
          v-for="brand in catalogStore.brands"
          :key="brand.slug"
          :model-value="modelValue.brands.includes(brand.slug)"
          :label="`${brand.name} (${brand.productCount})`"
          @update:model-value="toggleBrand(brand.slug, $event)"
        />
      </FilterGroup>

      <FilterGroup title="Fiyat Aralığı (TL)">
        <div class="grid grid-cols-2 gap-2">
          <BaseInput
            :model-value="modelValue.minPrice"
            type="number"
            :min="0"
            placeholder="Min"
            @update:model-value="update({ minPrice: $event })"
          />
          <BaseInput
            :model-value="modelValue.maxPrice"
            type="number"
            :min="0"
            placeholder="Max"
            @update:model-value="update({ maxPrice: $event })"
          />
        </div>
      </FilterGroup>

      <FilterGroup title="Kordon Malzemesi">
        <button
          v-for="opt in strapOptions"
          :key="opt.value"
          type="button"
          :class="[
            'block w-full border px-3 py-1.5 text-left text-xs font-medium transition-colors',
            modelValue.strap === opt.value
              ? 'border-brand-navy bg-brand-navy text-white'
              : 'border-gray-200 bg-white text-gray-700 hover:border-brand-navy'
          ]"
          @click="update({ strap: modelValue.strap === opt.value ? '' : opt.value })"
        >
          {{ opt.label }}
        </button>
      </FilterGroup>

      <FilterGroup title="Su Geçirmezlik">
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="w in waterOptions"
            :key="w"
            type="button"
            :class="[
              'border px-2.5 py-1 text-xs font-medium transition-colors',
              modelValue.waterResistance === w
                ? 'border-brand-blue bg-brand-blue text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:border-brand-blue'
            ]"
            @click="update({ waterResistance: modelValue.waterResistance === w ? '' : w })"
          >
            {{ w }}
          </button>
        </div>
      </FilterGroup>

      <FilterGroup title="Stok Durumu">
        <BaseCheckbox
          :model-value="modelValue.inStock"
          label="Yalnızca stoktakiler"
          @update:model-value="update({ inStock: $event })"
        />
      </FilterGroup>
    </div>
  </aside>

  <!-- Mobil filtre cekmecesi -->
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="uiStore.isFilterDrawerOpen"
        class="fixed inset-0 z-50 flex lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Mobil filtre paneli"
      >
        <div class="fixed inset-0 bg-black/50" @click="uiStore.closeFilterDrawer()" />
        <Transition name="slide-left" appear>
          <div class="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-2xl">
            <div class="flex items-center justify-between border-b border-gray-200 px-4 py-3.5">
              <h2 class="text-sm font-bold text-brand-navy">Filtreler</h2>
              <button
                type="button"
                class="p-1 text-gray-500 hover:text-brand-ink"
                aria-label="Filtre panelini kapat"
                @click="uiStore.closeFilterDrawer()"
              >
                <BaseIcon name="close" :size="20" />
              </button>
            </div>

            <div class="flex-1 overflow-y-auto px-4">
              <FilterGroup v-if="!hideBrandFilter" title="Seri / Marka">
                <BaseCheckbox
                  v-for="brand in catalogStore.brands"
                  :key="brand.slug"
                  :model-value="modelValue.brands.includes(brand.slug)"
                  :label="`${brand.name} (${brand.productCount})`"
                  @update:model-value="toggleBrand(brand.slug, $event)"
                />
              </FilterGroup>

              <FilterGroup title="Fiyat Aralığı (TL)">
                <div class="grid grid-cols-2 gap-2">
                  <BaseInput
                    :model-value="modelValue.minPrice"
                    type="number"
                    placeholder="Min"
                    @update:model-value="update({ minPrice: $event })"
                  />
                  <BaseInput
                    :model-value="modelValue.maxPrice"
                    type="number"
                    placeholder="Max"
                    @update:model-value="update({ maxPrice: $event })"
                  />
                </div>
              </FilterGroup>

              <FilterGroup title="Kordon Malzemesi">
                <button
                  v-for="opt in strapOptions"
                  :key="opt.value"
                  type="button"
                  :class="[
                    'block w-full border px-3 py-1.5 text-left text-xs font-medium',
                    modelValue.strap === opt.value
                      ? 'border-brand-navy bg-brand-navy text-white'
                      : 'border-gray-200 bg-white text-gray-700'
                  ]"
                  @click="update({ strap: modelValue.strap === opt.value ? '' : opt.value })"
                >
                  {{ opt.label }}
                </button>
              </FilterGroup>

              <FilterGroup title="Su Geçirmezlik">
                <div class="flex flex-wrap gap-1.5">
                  <button
                    v-for="w in waterOptions"
                    :key="w"
                    type="button"
                    :class="[
                      'border px-2.5 py-1 text-xs font-medium',
                      modelValue.waterResistance === w
                        ? 'border-brand-blue bg-brand-blue text-white'
                        : 'border-gray-200 bg-white text-gray-700'
                    ]"
                    @click="update({ waterResistance: modelValue.waterResistance === w ? '' : w })"
                  >
                    {{ w }}
                  </button>
                </div>
              </FilterGroup>

              <FilterGroup title="Stok Durumu">
                <BaseCheckbox
                  :model-value="modelValue.inStock"
                  label="Yalnızca stoktakiler"
                  @update:model-value="update({ inStock: $event })"
                />
              </FilterGroup>
            </div>

            <div class="grid grid-cols-2 gap-2 border-t border-gray-200 p-4">
              <BaseButton variant="outline" size="sm" @click="emit('reset')">
                Temizle
              </BaseButton>
              <BaseButton variant="primary" size="sm" @click="uiStore.closeFilterDrawer()">
                Uygula
              </BaseButton>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
