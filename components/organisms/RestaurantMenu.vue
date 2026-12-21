<script setup lang="ts">
import type { Product, Restaurant, RestaurantMenu } from '~/types'

/**
 * Organism: Restoran menüsü — yapışkan (sticky) bölüm sekmeleri, "Menüde Ara" ve bölümler.
 * Kaydırdıkça aktif sekme IntersectionObserver ile güncellenir.
 */
const props = defineProps<{ restaurant: Restaurant; menu: RestaurantMenu }>()

const { select } = useCart()
const cart = useCartStore()
const search = ref('')
const active = ref(props.menu.sections[0]?.id ?? '')
const tabsEl = ref<HTMLElement | null>(null)

const normalize = (s: string) => s.toLocaleLowerCase('tr-TR')
const filtered = computed(() => {
  const q = normalize(search.value.trim())
  if (!q) return props.menu.sections
  return props.menu.sections
    .map((s) => ({ ...s, products: s.products.filter((p) => normalize(`${p.name} ${p.description}`).includes(q)) }))
    .filter((s) => s.products.length)
})

const tabs = computed(() => filtered.value.map((s) => ({ key: s.id, label: s.title, count: s.products.length })))

function scrollTo(id: string) {
  const el = document.getElementById(`section-${id}`)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' })
}

const tab = computed({
  get: () => active.value,
  set: (id: string) => {
    active.value = id
    scrollTo(id)
  },
})

let observer: IntersectionObserver | undefined
function observe() {
  observer?.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (visible) active.value = visible.target.id.replace('section-', '')
    },
    { rootMargin: '-150px 0px -60% 0px' },
  )
  document.querySelectorAll('[data-menu-section]').forEach((el) => observer?.observe(el))
}
onMounted(observe)
watch(filtered, () => nextTick(observe))
onBeforeUnmount(() => observer?.disconnect())

function onSelect(p: Product) {
  void select(p, props.restaurant)
}
</script>

<template>
  <div>
    <div ref="tabsEl" class="sticky top-16 z-20 -mx-4 flex items-center gap-3 border-b border-line bg-white px-4 py-2 lg:top-16 lg:mx-0 lg:px-0">
      <MoleculesSearchBar v-model="search" size="sm" placeholder="Menüde Ara" class="w-40 shrink-0 md:w-48" />
      <MoleculesTabs v-model="tab" :items="tabs" size="sm" class="min-w-0 flex-1" />
    </div>

    <MoleculesEmptyState v-if="!filtered.length" title="Ürün bulunamadı" :description="`'${search}' menüde bulunamadı.`" icon="search" />

    <section v-for="s in filtered" :id="`section-${s.id}`" :key="s.id" data-menu-section class="scroll-mt-40 pt-8">
      <h2 class="text-xl font-bold text-ink-strong md:text-2xl">{{ s.title }}</h2>
      <p v-if="s.description" class="mt-1 text-sm text-ink-muted">{{ s.description }}</p>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <MoleculesMenuItemCard
          v-for="p in s.products"
          :key="p.id"
          :product="p"
          :quantity-in-cart="cart.cart.restaurantId === restaurant.id ? cart.quantityOf(p.id) : 0"
          @select="onSelect"
        />
      </div>
    </section>
  </div>
</template>
