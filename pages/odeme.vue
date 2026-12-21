<script setup lang="ts">
import type { DeliveryOption, Order, PaymentInfo, PaymentMethodType } from '~/types'
import { createOrderCode } from '~/utils/format'
import { rules } from '~/utils/validators'

/**
 * Ödeme (CSR) — çok adımlı akış: 1) Teslimat adresi → 2) Teslimat seçenekleri → 3) Ödeme.
 * Middleware: auth (giriş şart) + cart-not-empty (sepet dolu ve minimum tutar karşılanmış olmalı).
 * Gerçek ödeme yapılmaz; kart bilgisi doğrulanır ve yalnızca son 4 hanesi siparişe yazılır.
 */
definePageMeta({ layout: false, middleware: ['auth', 'cart-not-empty'] })
useSeoMeta({ title: 'Ödeme', robots: 'noindex' })

const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const addresses = useAddressStore()
const orders = useOrdersStore()
const toast = useToast()

const steps = ['Teslimat Adresi', 'Teslimat Seçenekleri', 'Ödeme']
const step = ref(0)
const isPickup = computed(() => ui.orderMode === 'pickup')

// --- 1. adres
const courierNote = ref('')
const contactless = ref(false)
const addressError = ref<string | null>(null)
onMounted(() => {
  if (auth.user) void addresses.load(auth.user.uid)
})
function addAddress() {
  addresses.editing = null
  ui.openModal('addressForm')
}

// --- 2. teslimat
const deliveryOption = ref<DeliveryOption>('standard')
const scheduledDay = ref('')
const scheduledTime = ref('')
const scheduleError = ref<string | null>(null)
const dayOptions = computed(() => {
  const out: Array<{ label: string; value: string }> = []
  for (let i = 0; i < 3; i += 1) {
    const d = new Date(Date.now() + i * 86400000)
    out.push({ label: i === 0 ? 'Bugün' : i === 1 ? 'Yarın' : d.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }), value: d.toISOString().slice(0, 10) })
  }
  return out
})
const timeOptions = Array.from({ length: 24 }, (_, i) => {
  const h = 10 + Math.floor(i / 2)
  const m = i % 2 === 0 ? '00' : '30'
  return { label: `${h}:${m}`, value: `${String(h).padStart(2, '0')}:${m}` }
})

// --- 3. ödeme
const method = ref<PaymentMethodType>('online_card')
const methods: Array<{ value: PaymentMethodType; label: string; description: string; icon: 'card' | 'cash' | 'wallet' }> = [
  { value: 'online_card', label: 'Online Kredi / Banka Kartı', description: 'Kart bilgileriniz saklanmaz', icon: 'card' },
  { value: 'card_on_delivery', label: 'Kapıda Kredi Kartı', description: 'Kuryeye kartla ödeme', icon: 'card' },
  { value: 'cash_on_delivery', label: 'Kapıda Nakit', description: 'Kuryeye nakit ödeme', icon: 'cash' },
  { value: 'meal_card', label: 'Yemek Kartı', description: 'Online yemek kartı ile ödeme', icon: 'wallet' },
]
const {
  values: cardValues,
  errors: cardErrors,
  touch: touchCard,
  validateAll: validateCard,
} = useFormValidation(
  { holder: '', number: '', expiry: '', cvv: '' },
  {
    holder: [rules.required('Kart üzerindeki ismi girin.'), rules.name('Kart sahibi adı yalnızca harf içermelidir.')],
    number: [rules.required('Kart numarasını girin.'), rules.cardNumber()],
    expiry: [rules.required('Son kullanma tarihini girin.'), rules.expiry()],
    cvv: [rules.required('CVV girin.'), rules.cvv()],
  },
)
// Kart numarasını 4'lü gruplar hâlinde, son kullanma tarihini AA/YY biçiminde tutar
watch(() => cardValues.number, (v) => {
  const formatted = v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
  if (formatted !== v) cardValues.number = formatted
})
watch(() => cardValues.expiry, (v) => {
  const digits = v.replace(/\D/g, '').slice(0, 4)
  const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
  if (formatted !== v) cardValues.expiry = formatted
})
const cardBrand = computed<PaymentInfo['cardBrand']>(() => {
  const n = cardValues.number.replace(/\s/g, '')
  if (n.startsWith('4')) return 'visa'
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'mastercard'
  return 'troy'
})
const acceptTerms = ref(false)
const termsError = ref<string | null>(null)

// --- adım geçişleri
function validateStep(index: number): boolean {
  if (index === 0) {
    addressError.value = !isPickup.value && !addresses.selected ? 'Lütfen bir teslimat adresi seçin veya yeni adres ekleyin.' : null
    return addressError.value === null
  }
  if (index === 1) {
    scheduleError.value = deliveryOption.value === 'scheduled' && (!scheduledDay.value || !scheduledTime.value) ? 'Lütfen gün ve saat seçin.' : null
    return scheduleError.value === null
  }
  termsError.value = acceptTerms.value ? null : 'Siparişi tamamlamak için koşulları kabul etmelisiniz.'
  const cardOk = method.value !== 'online_card' || validateCard()
  return cardOk && termsError.value === null
}

function next() {
  if (!validateStep(step.value)) return
  step.value = Math.min(steps.length - 1, step.value + 1)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function goTo(index: number) {
  if (index < step.value) step.value = index
}

// --- sipariş
const submitting = ref(false)
async function placeOrder() {
  if (step.value < steps.length - 1) {
    next()
    return
  }
  if (!validateStep(0) || !validateStep(1) || !validateStep(2) || !auth.user) return
  submitting.value = true
  try {
    const t = cart.totals
    const payment: PaymentInfo =
      method.value === 'online_card'
        ? { method: 'online_card', cardBrand: cardBrand.value, cardLast4: cardValues.number.replace(/\s/g, '').slice(-4), cardHolder: cardValues.holder.toLocaleUpperCase('tr-TR') }
        : { method: method.value }
    const order: Omit<Order, 'id'> = {
      code: createOrderCode(),
      userId: auth.user.uid,
      restaurantId: cart.cart.restaurantId ?? '',
      restaurantSlug: cart.cart.restaurantSlug ?? '',
      restaurantName: cart.cart.restaurantName ?? '',
      restaurantLogo: cart.cart.restaurantLogo ?? '',
      items: cart.items.map((i) => ({ ...i })),
      address: isPickup.value ? null : addresses.selected,
      mode: ui.orderMode,
      deliveryOption: deliveryOption.value,
      scheduledAt: deliveryOption.value === 'scheduled' ? `${scheduledDay.value}T${scheduledTime.value}:00` : undefined,
      contactless: contactless.value,
      courierNote: courierNote.value.trim() || undefined,
      payment,
      subtotal: t.subtotal,
      deliveryFee: isPickup.value ? 0 : t.deliveryFee,
      discount: t.discount,
      total: isPickup.value ? t.total - t.deliveryFee : t.total,
      couponCode: cart.coupon?.code,
      status: 'received',
      createdAt: new Date().toISOString(),
      reviewed: false,
    }
    // Ödeme sağlayıcısı simülasyonu
    await new Promise((r) => setTimeout(r, 900))
    const created = await orders.create(order)
    cart.clear()
    await navigateTo(`/siparis-onay/${created.id}`, { replace: true })
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Sipariş oluşturulamadı. Lütfen tekrar deneyin.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <NuxtLayout name="checkout">
    <template #steps>
      <MoleculesStepIndicator :steps="steps" :current="step" @go="goTo" />
    </template>

    <div class="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div class="flex flex-col gap-5">
        <!-- 1. ADRES -->
        <section class="rounded-lg bg-white p-5 shadow-card" :class="step !== 0 && 'opacity-90'">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-bold text-ink-strong">{{ isPickup ? 'Gel Al' : 'Teslimat Adresi' }}</h2>
            <button v-if="step > 0" type="button" class="text-sm font-semibold" @click="step = 0">Değiştir</button>
          </div>
          <template v-if="isPickup">
            <p class="mt-3 text-sm">Siparişinizi <strong>{{ cart.cart.restaurantName }}</strong> restoranından teslim alacaksınız. Hazır olduğunda bildirim alacaksınız.</p>
          </template>
          <template v-else-if="step === 0">
            <div v-if="addresses.loading" class="flex justify-center py-6"><AtomsSpinner /></div>
            <div v-else class="mt-3 flex flex-col gap-1">
              <MoleculesAddressItem v-for="a in addresses.list" :key="a.id" :address="a" :selected="addresses.selected?.id === a.id" @select="addresses.select(a.id)" />
              <button type="button" class="mt-2 flex items-center gap-2 rounded-lg border border-dashed border-line-strong px-3 py-3 text-sm font-semibold hover:bg-surface-muted" @click="addAddress">
                <AtomsIcon name="plus" :size="18" /> Yeni adres ekle
              </button>
              <p v-if="addressError" class="mt-2 text-sm text-danger" role="alert">{{ addressError }}</p>
            </div>
            <label class="mt-4 block text-xs font-semibold" for="courier-note">Kuryeye not</label>
            <AtomsTextarea id="courier-note" v-model="courierNote" class="mt-1" :rows="2" :maxlength="150" placeholder="örn. zili çalmayınız!" />
            <div class="mt-4 border-t border-line pt-4"><AtomsToggle v-model="contactless" label="Temassız Teslimat" /></div>
          </template>
          <p v-else-if="addresses.selected" class="mt-3 flex items-start gap-2 text-sm">
            <AtomsIcon name="pin" :size="18" />
            <span><strong>{{ addresses.selected.title }}</strong><br>{{ addresses.selected.street }} No:{{ addresses.selected.buildingNo }}, {{ addresses.selected.district }} / {{ addresses.selected.city }}</span>
          </p>
        </section>

        <!-- 2. TESLİMAT -->
        <section v-if="step >= 1" class="rounded-lg bg-white p-5 shadow-card">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-bold text-ink-strong">Teslimat seçenekleri</h2>
            <button v-if="step > 1" type="button" class="text-sm font-semibold" @click="step = 1">Değiştir</button>
          </div>
          <div class="mt-4 flex flex-col gap-3">
            <MoleculesPaymentOption label="Standart" :description="`${cart.cart.deliveryTime} dk.`" icon="scooter" :selected="deliveryOption === 'standard'" @select="deliveryOption = 'standard'" />
            <MoleculesPaymentOption label="İleri tarihli" description="Gün ve saat belirleyin" icon="calendar" :selected="deliveryOption === 'scheduled'" @select="deliveryOption = 'scheduled'" />
          </div>
          <div v-if="deliveryOption === 'scheduled'" class="mt-4 grid gap-3 sm:grid-cols-2">
            <AtomsSelect v-model="scheduledDay" :options="dayOptions" placeholder="Gün seçin" :invalid="Boolean(scheduleError && !scheduledDay)" />
            <AtomsSelect v-model="scheduledTime" :options="timeOptions" placeholder="Saat seçin" :invalid="Boolean(scheduleError && !scheduledTime)" />
          </div>
          <p v-if="scheduleError" class="mt-2 text-sm text-danger" role="alert">{{ scheduleError }}</p>
        </section>

        <!-- 3. ÖDEME -->
        <template v-if="step >= 2">
          <section class="rounded-lg bg-white p-5 shadow-card">
            <div class="flex items-center justify-between">
              <h2 class="text-2xl font-bold text-ink-strong">Kişisel Bilgiler</h2>
              <NuxtLink to="/hesap" class="text-sm font-semibold">Düzenle</NuxtLink>
            </div>
            <p class="mt-3 text-sm font-semibold">{{ auth.fullName }}</p>
            <p class="text-sm">{{ auth.user?.email }}</p>
            <p class="text-sm">{{ auth.profile?.phone }}</p>
          </section>
          <section class="rounded-lg bg-white p-5 shadow-card">
            <h2 class="text-2xl font-bold text-ink-strong">Ödeme</h2>
            <div class="mt-4 flex flex-col gap-3" role="radiogroup" aria-label="Ödeme yöntemi">
              <MoleculesPaymentOption
                v-for="m in methods"
                :key="m.value"
                :label="m.label"
                :description="m.description"
                :icon="m.icon"
                :selected="method === m.value"
                :preferred="m.value === 'online_card'"
                @select="method = m.value"
              />
            </div>
            <form v-if="method === 'online_card'" class="mt-5 grid gap-4 rounded-lg bg-surface-muted p-4 sm:grid-cols-2" novalidate @submit.prevent>
              <MoleculesFormField v-model="cardValues.holder" class="sm:col-span-2" label="Kart üzerindeki isim" autocomplete="cc-name" :error="cardErrors.holder" required @blur="touchCard('holder')" />
              <MoleculesFormField
                v-model="cardValues.number"
                class="sm:col-span-2"
                label="Kart numarası"
                inputmode="numeric"
                autocomplete="cc-number"
                placeholder="0000 0000 0000 0000"
                :maxlength="19"
                :hint="'Test için: 4242 4242 4242 4242'"
                :error="cardErrors.number"
                required
                @blur="touchCard('number')"
              />
              <MoleculesFormField v-model="cardValues.expiry" label="Son kullanma (AA/YY)" inputmode="numeric" autocomplete="cc-exp" placeholder="12/28" :maxlength="5" :error="cardErrors.expiry" required @blur="touchCard('expiry')" />
              <MoleculesFormField v-model="cardValues.cvv" label="CVV" type="password" inputmode="numeric" autocomplete="cc-csc" placeholder="•••" :maxlength="3" :error="cardErrors.cvv" required @blur="touchCard('cvv')" />
            </form>
            <div class="mt-5">
              <AtomsCheckbox v-model="acceptTerms">
                <NuxtLink to="/kullanim-kosullari" target="_blank" class="underline">Kullanım Koşulları</NuxtLink>'nı ve
                <NuxtLink to="/iade-ve-degisim" target="_blank" class="underline">ön bilgilendirme formunu</NuxtLink> okudum, kabul ediyorum.
              </AtomsCheckbox>
              <p v-if="termsError" class="mt-1 text-xs text-danger" role="alert">{{ termsError }}</p>
            </div>
          </section>
          <p class="text-xs text-ink-muted">
            Bu siparişi tamamlayarak Kullanım Koşulları'nı kabul etmektesiniz. Bilgilendirme: Bu bir eğitim projesidir; gerçek ödeme alınmaz ve sipariş restorana iletilmez.
          </p>
        </template>

        <div v-if="step < 2" class="flex justify-end">
          <AtomsButton size="lg" @click="next">Devam et <AtomsIcon name="arrow-right" :size="18" /></AtomsButton>
        </div>
      </div>

      <div class="lg:sticky lg:top-24 lg:self-start">
        <OrganismsCheckoutSummary :submit-text="step < 2 ? 'Devam et' : 'Siparişi Tamamla'" :submitting="submitting" @submit="placeOrder" />
      </div>
    </div>
  </NuxtLayout>
</template>
