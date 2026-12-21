<script setup lang="ts">
import type { Address } from '~/types'

/** Molecule: Kayıtlı adres satırı — ikon, başlık, açık adres; seçilebilir ve düzenlenebilir */
interface Props {
  address: Address
  selected?: boolean
  editable?: boolean
}

withDefaults(defineProps<Props>(), { selected: false, editable: false })
const emit = defineEmits<{ select: [Address]; edit: [Address]; remove: [Address] }>()
</script>

<template>
  <div
    class="flex items-start gap-3 rounded-lg px-3 py-3 transition hover:bg-surface-muted"
    :class="selected && 'bg-brand-50 ring-1 ring-brand'"
  >
    <button type="button" class="flex min-w-0 flex-1 items-start gap-3 text-left" @click="emit('select', address)">
      <AtomsIcon :name="address.label === 'Ev' ? 'home' : address.label === 'İş' ? 'store' : 'pin'" :size="20" class="mt-0.5 text-ink" />
      <span class="min-w-0">
        <span class="flex items-center gap-2 text-sm font-semibold text-ink-strong">
          {{ address.title }}
          <AtomsBadge v-if="address.isDefault" variant="neutral">Varsayılan</AtomsBadge>
        </span>
        <span class="block truncate text-sm text-ink-muted">
          {{ address.street }} No:{{ address.buildingNo }}<template v-if="address.apartmentNo">/{{ address.apartmentNo }}</template>,
          {{ address.neighborhood }}, {{ address.district }} / {{ address.city }}
        </span>
      </span>
    </button>
    <div v-if="editable" class="flex shrink-0 gap-1">
      <AtomsIconButton icon="edit" label="Adresi düzenle" variant="plain" size="sm" @click="emit('edit', address)" />
      <AtomsIconButton icon="trash" label="Adresi sil" variant="plain" size="sm" @click="emit('remove', address)" />
    </div>
  </div>
</template>
