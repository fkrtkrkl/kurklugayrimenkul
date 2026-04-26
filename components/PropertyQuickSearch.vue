<template>
  <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 max-w-2xl">
    <div class="flex flex-col sm:flex-row gap-3">

      <!-- Property Type -->
      <select
        v-model="filters.type"
        class="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm
               focus:outline-none focus:border-secondary-400 transition-colors
               [&>option]:text-gray-800 [&>option]:bg-white"
        aria-label="İlan tipi seçin"
      >
        <option value="">Tüm İlanlar</option>
        <option value="satilik">Satılık</option>
        <option value="kiralik">Kiralık</option>
      </select>

      <!-- City -->
      <select
        v-model="filters.city"
        class="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm
               focus:outline-none focus:border-secondary-400 transition-colors
               [&>option]:text-gray-800 [&>option]:bg-white"
        aria-label="Şehir seçin"
      >
        <option value="">Tüm Şehirler</option>
        <option value="istanbul">İstanbul</option>
        <option value="ankara">Ankara</option>
        <option value="izmir">İzmir</option>
        <option value="antalya">Antalya</option>
        <option value="bursa">Bursa</option>
      </select>

      <!-- Search Button -->
      <button
        class="px-6 py-3 bg-secondary-500 hover:bg-secondary-600 text-white font-semibold rounded-xl
               transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap shadow-gold"
        @click="handleSearch"
      >
        <UIcon name="i-heroicons-magnifying-glass" class="w-5 h-5" />
        Ara
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()

const filters = reactive({
  type: '',
  city: '',
})

function handleSearch() {
  const query: Record<string, string> = {}
  if (filters.type) query.tip = filters.type
  if (filters.city) query.sehir = filters.city
  router.push({ path: '/ilanlar', query })
}
</script>
