<template>
  <div>

    <!-- Page Hero -->
    <section class="relative pt-36 pb-16 bg-gradient-navy overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80" alt="" class="w-full h-full object-cover" />
      </div>
      <div class="container-xl relative z-10">
        <nav class="flex items-center gap-2 text-sm text-gray-400 mb-6" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-secondary-400 transition-colors">Ana Sayfa</NuxtLink>
          <UIcon name="i-heroicons-chevron-right" class="w-4 h-4" />
          <span class="text-white">İlanlar</span>
        </nav>
        <h1 class="font-serif text-4xl md:text-5xl font-bold text-white mb-3">Tüm İlanlar</h1>
        <p class="text-gray-400">{{ allProperties.length }} ilan listelendi</p>
      </div>
    </section>

    <!-- Main Content -->
    <div class="container-xl py-12">
      <div class="flex flex-col lg:flex-row gap-8">

        <!-- Sidebar Filters -->
        <aside class="lg:w-72 flex-shrink-0" aria-label="Filtre Paneli">
          <div class="sticky top-24">
            <PropertyFilters @filter="handleFilter" />
          </div>
        </aside>

        <!-- Listings -->
        <div class="flex-1 min-w-0">

          <!-- Top bar -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <p class="text-sm text-gray-500">
              <span class="font-semibold text-navy-800">{{ filteredProperties.length }}</span> ilan bulundu
            </p>
            <div class="flex items-center gap-3">
              <!-- Sort -->
              <select
                v-model="sortBy"
                class="form-input text-sm py-2 max-w-[180px]"
                aria-label="Sıralama"
              >
                <option value="newest">En Yeni</option>
                <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
                <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
                <option value="size-asc">Alan: Küçükten Büyüğe</option>
                <option value="size-desc">Alan: Büyükten Küçüğe</option>
              </select>

              <!-- View mode -->
              <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button
                  class="p-2 transition-colors"
                  :class="viewMode === 'grid' ? 'bg-navy-700 text-white' : 'text-gray-500 hover:bg-gray-50'"
                  aria-label="Izgara görünümü"
                  @click="viewMode = 'grid'"
                >
                  <UIcon name="i-heroicons-squares-2x2" class="w-5 h-5" />
                </button>
                <button
                  class="p-2 transition-colors"
                  :class="viewMode === 'list' ? 'bg-navy-700 text-white' : 'text-gray-500 hover:bg-gray-50'"
                  aria-label="Liste görünümü"
                  @click="viewMode = 'list'"
                >
                  <UIcon name="i-heroicons-list-bullet" class="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <!-- Active Filter Tags -->
          <div v-if="activeFilterCount > 0" class="flex flex-wrap gap-2 mb-5">
            <div
              v-for="(val, key) in activeFilters"
              :key="key"
              class="flex items-center gap-1.5 px-3 py-1.5 bg-navy-100 text-navy-700 rounded-full text-xs font-medium"
            >
              {{ filterLabel(String(key), String(val)) }}
              <button class="hover:text-red-500 transition-colors" :aria-label="`${key} filtresini kaldır`" @click="removeFilter(String(key))">
                <UIcon name="i-heroicons-x-mark" class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <!-- Grid / List -->
          <div
            v-if="filteredProperties.length"
            :class="viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
              : 'flex flex-col gap-4'"
          >
            <PropertyCard
              v-for="prop in paginatedProperties"
              :key="prop.slug"
              :property="prop"
            />
          </div>

          <!-- Empty state -->
          <div v-else class="py-24 text-center">
            <UIcon name="i-heroicons-building-office-2" class="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 class="font-serif text-xl font-bold text-navy-800 mb-2">İlan Bulunamadı</h3>
            <p class="text-gray-500 text-sm">Filtreleri değiştirip tekrar deneyin.</p>
          </div>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-10">
            <button
              class="p-2 rounded-lg border-2 border-gray-200 text-gray-500 hover:border-navy-700 hover:text-navy-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              :disabled="currentPage === 1"
              aria-label="Önceki sayfa"
              @click="currentPage--"
            >
              <UIcon name="i-heroicons-chevron-left" class="w-5 h-5" />
            </button>
            <button
              v-for="page in totalPages"
              :key="page"
              class="w-10 h-10 rounded-lg text-sm font-semibold border-2 transition-all"
              :class="page === currentPage
                ? 'bg-navy-700 text-white border-navy-700'
                : 'border-gray-200 text-gray-600 hover:border-navy-300'"
              :aria-current="page === currentPage ? 'page' : undefined"
              @click="currentPage = page"
            >
              {{ page }}
            </button>
            <button
              class="p-2 rounded-lg border-2 border-gray-200 text-gray-500 hover:border-navy-700 hover:text-navy-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              :disabled="currentPage === totalPages"
              aria-label="Sonraki sayfa"
              @click="currentPage++"
            >
              <UIcon name="i-heroicons-chevron-right" class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Tüm İlanlar',
  description: 'Kürklü Gayrimenkul ilanları. Satılık daire, villa, arsa ve kiralık mülk seçeneklerini inceleyin. İstanbul, Ankara, İzmir, Antalya ve daha fazlası.',
})

const viewMode = ref<'grid' | 'list'>('grid')
const sortBy = ref('newest')
const currentPage = ref(1)
const perPage = 9

const activeFilters = ref<Record<string, string>>({})
const activeFilterCount = computed(() => Object.keys(activeFilters.value).length)

// All properties data
const allProperties = [
  {
    slug: 'besiktas-luks-daire',
    title: 'Beşiktaş\'ta Lüks 3+1 Daire',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
    listingType: 'satilik' as const,
    featured: true,
    propertyType: 'Daire',
    district: 'Beşiktaş',
    city: 'İstanbul',
    size: 145,
    rooms: '3+1',
    bathrooms: 2,
    price: 8_500_000,
    date: '2024-03-01',
  },
  {
    slug: 'antalya-deniz-manzarali-villa',
    title: 'Antalya\'da Deniz Manzaralı Villa',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80',
    listingType: 'satilik' as const,
    featured: true,
    propertyType: 'Villa',
    district: 'Lara',
    city: 'Antalya',
    size: 280,
    rooms: '5+1',
    bathrooms: 3,
    price: 15_000_000,
    date: '2024-02-28',
  },
  {
    slug: 'kadikoy-3plus1-daire',
    title: 'Kadıköy\'de Modern 3+1',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
    listingType: 'kiralik' as const,
    featured: false,
    propertyType: 'Daire',
    district: 'Kadıköy',
    city: 'İstanbul',
    size: 120,
    rooms: '3+1',
    bathrooms: 1,
    price: 45_000,
    date: '2024-02-25',
  },
  {
    slug: 'izmir-karsiyaka-daire',
    title: 'Karşıyaka\'da 2+1 Ferah Daire',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    listingType: 'satilik' as const,
    featured: false,
    propertyType: 'Daire',
    district: 'Karşıyaka',
    city: 'İzmir',
    size: 95,
    rooms: '2+1',
    bathrooms: 1,
    price: 4_200_000,
    date: '2024-02-20',
  },
  {
    slug: 'ankara-cankaya-dublex',
    title: 'Çankaya\'da Dubleks Daire',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
    listingType: 'satilik' as const,
    featured: false,
    propertyType: 'Daire',
    district: 'Çankaya',
    city: 'Ankara',
    size: 180,
    rooms: '4+1',
    bathrooms: 2,
    price: 6_800_000,
    date: '2024-02-15',
  },
  {
    slug: 'bursa-nilufer-villa',
    title: 'Nilüfer\'de Bahçeli Villa',
    image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=600&q=80',
    listingType: 'satilik' as const,
    featured: true,
    propertyType: 'Villa',
    district: 'Nilüfer',
    city: 'Bursa',
    size: 320,
    rooms: '5+2',
    bathrooms: 3,
    price: 12_500_000,
    date: '2024-02-10',
  },
  {
    slug: 'istanbul-sariyer-villa',
    title: 'Sarıyer\'de Boğaz Manzaralı Villa',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80',
    listingType: 'satilik' as const,
    featured: false,
    propertyType: 'Villa',
    district: 'Sarıyer',
    city: 'İstanbul',
    size: 450,
    rooms: '6+2',
    bathrooms: 4,
    price: 35_000_000,
    date: '2024-02-05',
  },
  {
    slug: 'istanbul-maltepe-kiralik',
    title: 'Maltepe\'de 2+1 Kiralık',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
    listingType: 'kiralik' as const,
    featured: false,
    propertyType: 'Daire',
    district: 'Maltepe',
    city: 'İstanbul',
    size: 85,
    rooms: '2+1',
    bathrooms: 1,
    price: 28_000,
    date: '2024-01-30',
  },
  {
    slug: 'istanbul-bakirköy-rezidans',
    title: 'Bakırköy\'de Lüks Rezidans',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
    listingType: 'satilik' as const,
    featured: false,
    propertyType: 'Rezidans',
    district: 'Bakırköy',
    city: 'İstanbul',
    size: 110,
    rooms: '2+1',
    bathrooms: 2,
    price: 7_200_000,
    date: '2024-01-25',
  },
  {
    slug: 'bodrum-yali-villa',
    title: 'Bodrum\'da Yalı Villa',
    image: 'https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=600&q=80',
    listingType: 'satilik' as const,
    featured: true,
    propertyType: 'Villa',
    district: 'Yalıkavak',
    city: 'Bodrum',
    size: 380,
    rooms: '4+1',
    bathrooms: 3,
    price: 28_000_000,
    date: '2024-01-20',
  },
  {
    slug: 'ankara-cayyolu-arsa',
    title: 'Çayyolu\'nda Yatırımlık Arsa',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
    listingType: 'satilik' as const,
    featured: false,
    propertyType: 'Arsa',
    district: 'Çayyolu',
    city: 'Ankara',
    size: 600,
    rooms: '—',
    bathrooms: 0,
    price: 3_500_000,
    date: '2024-01-15',
  },
  {
    slug: 'izmir-cesme-yazlik',
    title: 'Çeşme\'de Yazlık Villa',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
    listingType: 'kiralik' as const,
    featured: false,
    propertyType: 'Villa',
    district: 'Çeşme',
    city: 'İzmir',
    size: 200,
    rooms: '4+1',
    bathrooms: 2,
    price: 80_000,
    date: '2024-01-10',
  },
]

// Filter logic
const filteredProperties = computed(() => {
  let list = [...allProperties]

  if (activeFilters.value.type) {
    list = list.filter(p => p.listingType === activeFilters.value.type)
  }
  if (activeFilters.value.propertyType) {
    list = list.filter(p => p.propertyType.toLowerCase() === activeFilters.value.propertyType)
  }
  if (activeFilters.value.city) {
    list = list.filter(p => p.city.toLowerCase().includes(activeFilters.value.city!.toLowerCase()))
  }
  if (activeFilters.value.rooms) {
    list = list.filter(p => p.rooms === activeFilters.value.rooms)
  }
  if (activeFilters.value.priceMin) {
    list = list.filter(p => p.price >= Number(activeFilters.value.priceMin))
  }
  if (activeFilters.value.priceMax) {
    list = list.filter(p => p.price <= Number(activeFilters.value.priceMax))
  }
  if (activeFilters.value.minSize) {
    list = list.filter(p => p.size >= Number(activeFilters.value.minSize))
  }

  // Sort
  if (sortBy.value === 'price-asc') list.sort((a, b) => a.price - b.price)
  else if (sortBy.value === 'price-desc') list.sort((a, b) => b.price - a.price)
  else if (sortBy.value === 'size-asc') list.sort((a, b) => a.size - b.size)
  else if (sortBy.value === 'size-desc') list.sort((a, b) => b.size - a.size)

  return list
})

const totalPages = computed(() => Math.ceil(filteredProperties.value.length / perPage))
const paginatedProperties = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredProperties.value.slice(start, start + perPage)
})

function handleFilter(filters: Record<string, string>) {
  activeFilters.value = filters
  currentPage.value = 1
}

function removeFilter(key: string) {
  const { [key]: _, ...rest } = activeFilters.value
  activeFilters.value = rest
}

function filterLabel(key: string, val: string): string {
  const labels: Record<string, string> = {
    type: val === 'satilik' ? 'Satılık' : 'Kiralık',
    city: val,
    rooms: val + ' Oda',
    propertyType: val,
    priceMin: 'Min: ₺' + Number(val).toLocaleString('tr-TR'),
    priceMax: 'Max: ₺' + Number(val).toLocaleString('tr-TR'),
    minSize: 'Min ' + val + ' m²',
  }
  return labels[key] || val
}

// Sync URL query params
const route = useRoute()
onMounted(() => {
  if (route.query.tip) activeFilters.value.type = String(route.query.tip)
  if (route.query.sehir) activeFilters.value.city = String(route.query.sehir)
})
</script>
