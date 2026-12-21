/** Yatay kaydırılan şeritler için ileri/geri okları (kampanyalar, mutfaklar, menü sekmeleri) */
export function useHorizontalScroll() {
  const el = ref<HTMLElement | null>(null)
  const canPrev = ref(false)
  const canNext = ref(false)

  function update() {
    const node = el.value
    if (!node) return
    canPrev.value = node.scrollLeft > 4
    canNext.value = node.scrollLeft + node.clientWidth < node.scrollWidth - 4
  }

  function scrollBy(direction: 1 | -1) {
    el.value?.scrollBy({ left: direction * el.value.clientWidth * 0.8, behavior: 'smooth' })
  }

  let observer: ResizeObserver | undefined
  onMounted(() => {
    update()
    el.value?.addEventListener('scroll', update, { passive: true })
    observer = new ResizeObserver(update)
    if (el.value) observer.observe(el.value)
  })
  onBeforeUnmount(() => {
    el.value?.removeEventListener('scroll', update)
    observer?.disconnect()
  })

  return { el, canPrev, canNext, update, next: () => scrollBy(1), prev: () => scrollBy(-1) }
}
