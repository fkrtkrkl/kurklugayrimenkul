<template>
  <div class="bg-white rounded-2xl shadow-card p-6" role="search" aria-label="İlan Filtreleri">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-serif font-semibold text-navy-800 text-lg flex items-center gap-2">
        <UIcon name="i-heroicons-funnel" class="w-5 h-5 text-secondary-500" />
        Filtrele
      </h2>
      <button
        v-if="hasActiveFilters"
        class="text-sm text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
        @click="clearFilters"
      >
        <UIcon name="i-heroicons-x-circle" class="w-4 h-4" />
        Temizle
      </button>
    </div>

    <div class="space-y-6">

      <!-- Listing Type -->
      <div>
        <label class="form-label">İlan Tipi</label>
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="type in listingTypes"
            :key="type.value"
            class="py-2.5 px-3 rounded-xl text-sm font-medium border-2 transition-all duration-200"
            :class="filters.type === type.value
              ? 'border-navy-700 bg-navy-700 text-white'
              : 'border-gray-200 text-gray-600 hover:border-navy-300'"
            @click="filters.type = filters.type === type.value ? '' : type.value"
          >
            {{ type.label }}
          </button>
        </div>
      </div>

      <!-- Property Type -->
      <div>
        <label class="form-label">Mülk Tipi</label>
        <div class="grid grid-cols-2 gap-2">
          <button
            v-for="pt in propertyTypes"
            :key="pt.value"
            class="py-2.5 px-3 rounded-xl text-sm font-medium border-2 transition-all duration-200 flex items-center gap-2"
            :class="filters.propertyType === pt.value
              ? 'border-navy-700 bg-navy-700 text-white'
              : 'border-gray-200 text-gray-600 hover:border-navy-300'"
            @click="filters.propertyType = filters.propertyType === pt.value ? '' : pt.value"
          >
            <UIcon :name="pt.icon" class="w-4 h-4" />
            {{ pt.label }}
          </button>
        </div>
      </div>

      <!-- City -->
      <div>
        <label for="filter-city" class="form-label">Şehir</label>
        <select id="filter-city" v-model="filters.city" class="form-input">
          <option value="">Tüm Şehirler</option>
          <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
        </select>
      </div>

      <!-- Rooms -->
      <div>
        <label class="form-label">Oda Sayısı</label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="room in roomOptions"
            :key="room"
            class="px-3 py-1.5 rounded-lg text-sm font-medium border-2 transition-all duration-200"
            :class="filters.rooms === room
              ? 'border-navy-700 bg-navy-700 text-white'
              : 'border-gray-200 text-gray-600 hover:border-navy-300'"
            @click="filters.rooms = filters.rooms === room ? '' : room"
          >
            {{ room }}
          </button>
        </div>
      </div>

      <!-- Price Range -->
      <div>
        <label class="form-label">Fiyat Aralığı</label>
        <div class="flex items-center gap-3">
          <div class="flex-1">
            <input
              v-model="filters.priceMin"
              type="number"
              class="form-input text-sm"
              placeholder="Min ₺"
              aria-label="Minimum fiyat"
            />
          </div>
          <span class="text-gray-400">—</span>
          <div class="flex-1">
            <input
              v-model="filters.priceMax"
              type="number"
              class="form-input text-sm"
              placeholder="Maks ₺"
              aria-label="Maksimum fiyat"
            />
          </div>
        </div>
      </div>

      <!-- Min Size -->
      <div>
        <label for="filter-size" class="form-label">Min. Alan (m²)</label>
        <input
          id="filter-size"
          v-model="filters.minSize"
          type="number"
          class="form-input"
          placeholder="Örn: 80"
        />
      </div>

      <!-- Apply -->
      <button
        class="w-full btn-navy justify-center py-3 text-sm"
        @click="applyFilters"
      >
        <UIcon name="i-heroicons-magnifying-glass" class="w-5 h-5" />
        Filtrele
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  filter: [filters: Record<string, string>]
}>()

const filters = reactive({
  type: '',
  propertyType: '',
  city: '',
  rooms: '',
  priceMin: '',
  priceMax: '',
  minSize: '',
})

const hasActiveFilters = computed(() =>
  Object.values(filters).some(v => v !== '')
)

const listingTypes = [
  { value: '', label: 'Tümü' },
  { value: 'satilik', label: 'Satılık' },
  { value: 'kiralik', label: 'Kiralık' },
]

const propertyTypes = [
  { value: 'daire', label: 'Daire', icon: 'i-heroicons-building-office-2' },
  { value: 'villa', label: 'Villa', icon: 'i-heroicons-home-modern' },
  { value: 'arsa', label: 'Arsa', icon: 'i-heroicons-map' },
  { value: 'isyeri', label: 'İşyeri', icon: 'i-heroicons-briefcase' },
  { value: 'mustakil', label: 'Müstakil', icon: 'i-heroicons-home' },
  { value: 'rezidans', label: 'Rezidans', icon: 'i-heroicons-building-library' },
]

const cities = ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa', 'Bodrum', 'Trabzon', 'Alanya']

const roomOptions = ['1+1', '2+1', '3+1', '4+1', '5+1', '6+']

function applyFilters() {
  const result: Record<string, string> = {}
  Object.entries(filters).forEach(([k, v]) => {
    if (v) result[k] = String(v)
  })
  emit('filter', result)
}

function clearFilters() {
  Object.keys(filters).forEach(k => {
    (filters as Record<string, string>)[k] = ''
  })
  emit('filter', {})
}
</script>
