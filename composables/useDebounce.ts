/**
 * COMPOSABLE #2: useDebounce (composables/useDebounce.ts)
 * Arama kutusu ve filtre girdileri icin jenerik (tip guvenli) debounce araci.
 */
export function useDebounce<T>(source: Ref<T>, delayMs = 300): Ref<T> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  watch(source, (nextValue) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = nextValue
    }, delayMs)
  })

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer)
  })

  return debounced
}
