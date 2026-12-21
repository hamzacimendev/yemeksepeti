<script setup lang="ts">
import type { Order } from '~/types'

/** Organism: Sipariş değerlendirme penceresi — genel puan, lezzet/servis/teslimat ve yorum */
const props = defineProps<{ order: Order | null }>()
const open = defineModel<boolean>('open', { default: false })
const orders = useOrdersStore()
const toast = useToast()

const rating = ref(0)
const taste = ref(0)
const service = ref(0)
const delivery = ref(0)
const comment = ref('')
const error = ref<string | null>(null)
const saving = ref(false)

watch(open, (v) => {
  if (v) {
    rating.value = 0
    taste.value = 0
    service.value = 0
    delivery.value = 0
    comment.value = ''
    error.value = null
  }
})

async function submit() {
  if (!props.order) return
  if (!rating.value) {
    error.value = 'Lütfen genel puan verin.'
    return
  }
  if (comment.value.trim().length > 0 && comment.value.trim().length < 10) {
    error.value = 'Yorumunuz en az 10 karakter olmalıdır.'
    return
  }
  saving.value = true
  try {
    await orders.review({
      orderId: props.order.id,
      restaurantId: props.order.restaurantId,
      restaurantSlug: props.order.restaurantSlug,
      restaurantName: props.order.restaurantName,
      rating: rating.value,
      taste: taste.value || rating.value,
      service: service.value || rating.value,
      delivery: delivery.value || rating.value,
      comment: comment.value.trim(),
    })
    toast.success('Değerlendirmeniz için teşekkürler!')
    open.value = false
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Değerlendirme kaydedilemedi.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <MoleculesModal v-model:open="open" :title="order ? `${order.restaurantName} siparişini değerlendir` : 'Değerlendir'" size="md">
    <div class="flex flex-col items-center gap-2 text-center">
      <p class="text-sm text-ink">Siparişinizi nasıl buldunuz?</p>
      <MoleculesStarRatingInput v-model="rating" :size="36" label="Genel puan" />
    </div>
    <div class="mt-6 grid gap-3">
      <div v-for="(item, i) in [{ label: 'Lezzet', model: taste }, { label: 'Servis', model: service }, { label: 'Teslimat', model: delivery }]" :key="i" class="flex items-center justify-between">
        <span class="text-sm font-semibold">{{ item.label }}</span>
        <MoleculesStarRatingInput
          :model-value="i === 0 ? taste : i === 1 ? service : delivery"
          :size="22"
          :label="item.label"
          @update:model-value="(v: number) => (i === 0 ? (taste = v) : i === 1 ? (service = v) : (delivery = v))"
        />
      </div>
    </div>
    <label class="mt-6 block text-sm font-semibold" for="review-comment">Yorumunuz (isteğe bağlı)</label>
    <AtomsTextarea id="review-comment" v-model="comment" class="mt-2" :rows="4" :maxlength="500" placeholder="Deneyiminizi diğer kullanıcılarla paylaşın" />
    <p class="mt-1 text-right text-xs text-ink-muted">{{ comment.length }}/500</p>
    <p v-if="error" class="mt-2 text-sm text-danger" role="alert">{{ error }}</p>
    <template #footer>
      <AtomsButton block size="lg" :loading="saving" @click="submit">Değerlendirmeyi gönder</AtomsButton>
    </template>
  </MoleculesModal>
</template>
