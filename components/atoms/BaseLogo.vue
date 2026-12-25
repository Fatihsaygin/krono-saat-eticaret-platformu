<!--
  ATOM #16: BaseLogo (components/atoms/BaseLogo.vue)
  Store/API erisimi YOK. Casio'nun keskin mavi tipografik dilinden ilham alan
  ozgun egitim markasi logosu (KRONO). Gercek logo kopyalanmamistir.
-->
<script setup lang="ts">
interface Props {
  light?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  light: false,
  size: 'md'
})

const textClass = computed(() => {
  if (props.size === 'sm') return 'text-lg tracking-[0.22em]'
  if (props.size === 'lg') return 'text-3xl tracking-[0.24em]'
  return 'text-2xl tracking-[0.22em]'
})
</script>

<template>
  <span class="inline-flex items-baseline gap-1.5 select-none">
    <span
      :class="[
        'font-black leading-none',
        textClass,
        light ? 'text-white' : 'text-brand-blue'
      ]"
    >
      KRONO
    </span>
    <span
      :class="[
        'text-[10px] font-semibold uppercase tracking-[0.2em]',
        light ? 'text-slate-300' : 'text-brand-muted'
      ]"
    >
      SAAT
    </span>
  </span>
</template>
