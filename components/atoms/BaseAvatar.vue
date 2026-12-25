<!--
  ATOM #15: BaseAvatar (components/atoms/BaseAvatar.vue)
  Store/API erisimi YOK. Kullanici adi bas harflerini temiz bir dairede gosterir.
-->
<script setup lang="ts">
interface Props {
  name: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md'
})

const initials = computed(() => {
  const parts = props.name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'K'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
})

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-8 w-8 text-xs'
  if (props.size === 'lg') return 'h-14 w-14 text-lg'
  return 'h-10 w-10 text-sm'
})
</script>

<template>
  <div
    :class="[
      'inline-flex shrink-0 items-center justify-center rounded-full bg-brand-navy font-bold text-white tracking-wider',
      sizeClass
    ]"
    :aria-label="name"
  >
    {{ initials }}
  </div>
</template>
