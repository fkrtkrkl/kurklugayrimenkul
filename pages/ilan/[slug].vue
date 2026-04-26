<template>
  <div v-if="property">

    <!-- Breadcrumb -->
    <div class="pt-24 bg-gray-50 border-b border-gray-100">
      <div class="container-xl py-4">
        <nav class="flex items-center gap-2 text-sm text-gray-400" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-secondary-500 transition-colors">Ana Sayfa</NuxtLink>
          <UIcon name="i-heroicons-chevron-right" class="w-4 h-4" />
          <NuxtLink to="/ilanlar" class="hover:text-secondary-500 transition-colors">İlanlar</NuxtLink>
          <UIcon name="i-heroicons-chevron-right" class="w-4 h-4" />
          <span class="text-navy-800 font-medium truncate max-w-xs">{{ property.title }}</span>
        </nav>
      </div>
    </div>

    <div class="container-xl py-10">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">

        <!-- Left: Gallery + Details -->
        <div class="lg:col-span-2 space-y-8">

          <!-- Gallery -->
          <PropertyGallery :images="property.images" />

          <!-- Title + Price (mobile) -->
          <div class="lg:hidden">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <span class="badge" :class="property.listingType === 'satilik' ? 'bg-secondary-500 text-white' : 'bg-navy-700 text-white'">
                    {{ property.listingType === 'satilik' ? 'Satılık' : 'Kiralık' }}
                  </span>
                  <span class="badge-navy">{{ property.propertyType }}</span>
                </div>
                <h1 class="font-serif text-2xl font-bold text-navy-800">{{ property.title }}</h1>
                <p class="flex items-center gap-1.5 text-gray-500 text-sm mt-1.5">
                  <UIcon name="i-heroicons-map-pin" class="w-4 h-4 text-secondary-500" />
                  {{ property.district }}, {{ property.city }}
                </p>
              </div>
              <div>
                <p class="text-xs text-gray-400">{{ property.listingType === 'satilik' ? 'Satış Fiyatı' : 'Aylık Kira' }}</p>
                <p class="price-tag text-2xl">{{ formatPrice(property.price) }}</p>
              </div>
            </div>
          </div>

          <!-- Key Features -->
          <div class="bg-white rounded-2xl shadow-card p-6">
            <h2 class="font-serif font-bold text-navy-800 text-lg mb-5 flex items-center gap-2">
              <UIcon name="i-heroicons-information-circle" class="w-5 h-5 text-secondary-500" />
              Temel Özellikler
            </h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div
                v-for="feat in property.keyFeatures"
                :key="feat.label"
                class="flex items-center gap-3 p-4 bg-gray-50 rounded-xl"
              >
                <UIcon :name="feat.icon" class="w-5 h-5 text-secondary-500 flex-shrink-0" />
                <div>
                  <p class="text-xs text-gray-400">{{ feat.label }}</p>
                  <p class="font-semibold text-navy-800 text-sm">{{ feat.value }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="bg-white rounded-2xl shadow-card p-6">
            <h2 class="font-serif font-bold text-navy-800 text-lg mb-4">İlan Açıklaması</h2>
            <div class="text-gray-600 leading-relaxed space-y-3 text-sm">
              <p v-for="(para, i) in property.description" :key="i">{{ para }}</p>
            </div>
          </div>

          <!-- Features List -->
          <div v-if="property.features?.length" class="bg-white rounded-2xl shadow-card p-6">
            <h2 class="font-serif font-bold text-navy-800 text-lg mb-5">İç Özellikler & Eşyalar</h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div
                v-for="feat in property.features"
                :key="feat"
                class="flex items-center gap-2 text-sm text-gray-600"
              >
                <UIcon name="i-heroicons-check-circle-solid" class="w-4 h-4 text-secondary-500 flex-shrink-0" />
                {{ feat }}
              </div>
            </div>
          </div>

          <!-- Location Map -->
          <div class="bg-white rounded-2xl shadow-card p-6">
            <h2 class="font-serif font-bold text-navy-800 text-lg mb-4 flex items-center gap-2">
              <UIcon name="i-heroicons-map-pin" class="w-5 h-5 text-secondary-500" />
              Konum
            </h2>
            <div class="bg-gray-100 rounded-xl overflow-hidden aspect-video flex items-center justify-center text-gray-400">
              <iframe
                :src="`https://maps.google.com/maps?q=${encodeURIComponent(property.district + ', ' + property.city + ', Turkey')}&output=embed&z=14`"
                class="w-full h-full border-0"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                :title="`${property.title} konumu`"
                allowfullscreen
              ></iframe>
            </div>
            <p class="mt-3 flex items-center gap-2 text-sm text-gray-500">
              <UIcon name="i-heroicons-map-pin" class="w-4 h-4 text-secondary-500" />
              {{ property.district }}, {{ property.city }}
            </p>
          </div>
        </div>

        <!-- Right: Sticky Sidebar -->
        <div class="space-y-6">
          <div class="sticky top-24 space-y-6">

            <!-- Price Card (desktop) -->
            <div class="hidden lg:block bg-white rounded-2xl shadow-card-hover p-6 border border-gray-100">
              <div class="flex items-start gap-2 mb-1">
                <span class="badge" :class="property.listingType === 'satilik' ? 'bg-secondary-500 text-white' : 'bg-navy-700 text-white'">
                  {{ property.listingType === 'satilik' ? 'Satılık' : 'Kiralık' }}
                </span>
              </div>
              <h1 class="font-serif text-xl font-bold text-navy-800 mt-3 mb-1">{{ property.title }}</h1>
              <p class="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
                <UIcon name="i-heroicons-map-pin" class="w-4 h-4 text-secondary-500" />
                {{ property.district }}, {{ property.city }}
              </p>

              <div class="border-t border-gray-100 pt-4 mb-5">
                <p class="text-xs text-gray-400">{{ property.listingType === 'satilik' ? 'Satış Fiyatı' : 'Aylık Kira' }}</p>
                <p class="price-tag text-3xl mt-1">{{ formatPrice(property.price) }}</p>
                <p v-if="property.listingType === 'satilik'" class="text-xs text-gray-400 mt-1">
                  {{ formatPricePerSqm(property.price, property.size) }} / m²
                </p>
              </div>

              <!-- Quick stats -->
              <div class="grid grid-cols-3 gap-3 mb-5">
                <div class="text-center p-3 bg-gray-50 rounded-xl">
                  <p class="font-bold text-navy-800">{{ property.size }}</p>
                  <p class="text-xs text-gray-400">m²</p>
                </div>
                <div class="text-center p-3 bg-gray-50 rounded-xl">
                  <p class="font-bold text-navy-800">{{ property.rooms }}</p>
                  <p class="text-xs text-gray-400">Oda</p>
                </div>
                <div class="text-center p-3 bg-gray-50 rounded-xl">
                  <p class="font-bold text-navy-800">{{ property.floor ?? '—' }}</p>
                  <p class="text-xs text-gray-400">Kat</p>
                </div>
              </div>

              <!-- CTA buttons -->
              <div class="space-y-3">
                <a
                  :href="`tel:+905321234567`"
                  class="btn-primary w-full justify-center"
                >
                  <UIcon name="i-heroicons-phone" class="w-5 h-5" />
                  Hemen Ara
                </a>
                <a
                  :href="`https://wa.me/905321234567?text=${encodeURIComponent('Merhaba! ' + property.title + ' hakkında bilgi almak istiyorum.')}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300"
                >
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  WhatsApp'tan Yaz
                </a>
                <NuxtLink
                  to="/iletisim"
                  class="btn-outline bg-transparent border-2 border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white w-full justify-center py-3"
                >
                  <UIcon name="i-heroicons-envelope" class="w-5 h-5" />
                  Mesaj Gönder
                </NuxtLink>
              </div>
            </div>

            <!-- Agent Card -->
            <div class="bg-white rounded-2xl shadow-card p-5">
              <h3 class="font-semibold text-navy-800 mb-4 text-sm">Danışman</h3>
              <div class="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80"
                  alt="Mehmet Kürklü"
                  class="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p class="font-semibold text-navy-800">Mehmet Kürklü</p>
                  <p class="text-xs text-gray-400">Kıdemli Danışman</p>
                  <div class="flex items-center gap-1 mt-0.5">
                    <UIcon name="i-heroicons-star-solid" class="w-3 h-3 text-secondary-500" />
                    <span class="text-xs text-gray-500">4.9 (128 değerlendirme)</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Similar Properties CTA -->
            <div class="bg-navy-50 rounded-2xl p-5 text-center">
              <UIcon name="i-heroicons-magnifying-glass" class="w-8 h-8 text-secondary-500 mx-auto mb-2" />
              <p class="font-semibold text-navy-800 text-sm mb-1">Benzer İlanlar</p>
              <p class="text-xs text-gray-500 mb-3">Bu mülke benzer seçenekleri inceleyin.</p>
              <NuxtLink to="/ilanlar" class="btn-navy text-sm px-4 py-2">
                Tüm İlanlar
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile CTA bar -->
    <div class="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 p-4 flex items-center gap-3">
      <div class="flex-1">
        <p class="text-xs text-gray-400">Fiyat</p>
        <p class="price-tag text-xl">{{ formatPrice(property.price) }}</p>
      </div>
      <a href="tel:+905321234567" class="btn-primary py-3 px-5 text-sm">
        <UIcon name="i-heroicons-phone" class="w-4 h-4" />
        Ara
      </a>
      <a
        :href="`https://wa.me/905321234567`"
        target="_blank"
        class="flex items-center gap-1.5 px-5 py-3 bg-emerald-500 text-white rounded-lg text-sm font-semibold"
      >
        WhatsApp
      </a>
    </div>
    <div class="lg:hidden h-20"></div>
  </div>

  <!-- 404 -->
  <div v-else class="pt-40 pb-24 text-center container-xl">
    <UIcon name="i-heroicons-exclamation-circle" class="w-16 h-16 text-gray-200 mx-auto mb-4" />
    <h1 class="font-serif text-2xl font-bold text-navy-800 mb-2">İlan Bulunamadı</h1>
    <p class="text-gray-500 mb-6">Bu ilan mevcut değil veya kaldırılmış olabilir.</p>
    <NuxtLink to="/ilanlar" class="btn-navy">Tüm İlanlara Dön</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)

// In a real app, this would be fetched from Nuxt Content or an API
const propertiesData = {
  'besiktas-luks-daire': {
    slug: 'besiktas-luks-daire',
    title: 'Beşiktaş\'ta Lüks 3+1 Daire',
    listingType: 'satilik' as const,
    propertyType: 'Daire',
    district: 'Beşiktaş',
    city: 'İstanbul',
    size: 145,
    rooms: '3+1',
    bathrooms: 2,
    floor: '7/12',
    price: 8_500_000,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
    ],
    description: [
      'Beşiktaş\'ın kalbinde, deniz manzaralı ve tamamen yenilenmiş lüks bir daire. Modern mimarisi ve akıllı ev sistemleriyle konfor ve estetiği bir arada sunuyor.',
      'Geniş salon ve mutfak açık plan tasarımıyla ışık dolu bir yaşam alanı oluşturmuştur. Daire; 3 yatak odası, 2 banyo, kapalı otopark ve güvenlikli sosyal tesise sahiptir.',
      'Toplu taşıma hatlarına yürüme mesafesinde, merkezi konumuyla hem yaşam hem yatırım için ideal bir seçenektir.',
    ],
    keyFeatures: [
      { icon: 'i-heroicons-squares-2x2', label: 'Net Alan', value: '145 m²' },
      { icon: 'i-heroicons-home', label: 'Oda Sayısı', value: '3+1' },
      { icon: 'i-heroicons-building-office-2', label: 'Kat', value: '7/12' },
      { icon: 'i-heroicons-calendar', label: 'Bina Yaşı', value: '3 Yıl' },
      { icon: 'i-heroicons-truck', label: 'Isıtma', value: 'Doğalgaz Kombili' },
      { icon: 'i-heroicons-sun', label: 'Cephe', value: 'Güney - Batı' },
    ],
    features: [
      'Akıllı Ev Sistemi', 'Yerden Isıtma', 'Merkezi Sistem', 'Amerikan Mutfak',
      'Ebeveyn Banyosu', 'Giyinme Odası', 'Balkon', 'Kapalı Otopark',
      'Asansör', 'Kapıcı', 'Güvenlik Kamerası', 'Isıcam',
      'Parmak İzi Kilit', 'Fiber İnternet', 'Havuz', 'Spor Salonu',
    ],
  },
  'antalya-deniz-manzarali-villa': {
    slug: 'antalya-deniz-manzarali-villa',
    title: 'Antalya\'da Deniz Manzaralı Villa',
    listingType: 'satilik' as const,
    propertyType: 'Villa',
    district: 'Lara',
    city: 'Antalya',
    size: 280,
    rooms: '5+1',
    bathrooms: 3,
    floor: 'Müstakil',
    price: 15_000_000,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
    ],
    description: [
      'Lara\'nın en prestijli noktasında, 680 m² arsa üzerinde inşa edilmiş, özel havuzlu ve deniz manzaralı lüks villa.',
      'Villa; 5 yatak odası, 3 banyo, geniş salon, açık mutfak, kapalı otopark (2 araç) ve peyzajlı bahçeye sahiptir.',
      'Her odadan Akdeniz manzarası izlenen, yılın 12 ayı kullanıma uygun bu villa, yatırım ve birincil konut için mükemmel bir fırsattır.',
    ],
    keyFeatures: [
      { icon: 'i-heroicons-squares-2x2', label: 'Net Alan', value: '280 m²' },
      { icon: 'i-heroicons-home', label: 'Oda Sayısı', value: '5+1' },
      { icon: 'i-heroicons-map', label: 'Arsa', value: '680 m²' },
      { icon: 'i-heroicons-calendar', label: 'Bina Yaşı', value: '5 Yıl' },
      { icon: 'i-heroicons-sun', label: 'Manzara', value: 'Deniz' },
      { icon: 'i-heroicons-truck', label: 'Isıtma', value: 'Yerden Isıtma' },
    ],
    features: [
      'Özel Yüzme Havuzu', 'Peyzajlı Bahçe', 'Barbekü Alanı', 'Açık Teras',
      'Kapalı Otopark', 'Akıllı Ev', 'Yerden Isıtma', 'Klima',
      'Jakuzi', 'Sauna', 'Sinema Odası', 'Güvenlik Sistemi',
    ],
  },
  'kadikoy-3plus1-daire': {
    slug: 'kadikoy-3plus1-daire',
    title: 'Kadıköy\'de Modern 3+1',
    listingType: 'kiralik' as const,
    propertyType: 'Daire',
    district: 'Kadıköy',
    city: 'İstanbul',
    size: 120,
    rooms: '3+1',
    bathrooms: 1,
    floor: '4/8',
    price: 45_000,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
    ],
    description: [
      'Kadıköy\'ün gözde semtinde, metro ve deniz otobüslerine yürüme mesafesinde modern 3+1 kiralık daire.',
      'Yeni yenilenmiş, eşyalı ve boş seçenekleri mevcut. Balkondan şehir manzarası eşliğinde sakin bir yaşam alanı.',
    ],
    keyFeatures: [
      { icon: 'i-heroicons-squares-2x2', label: 'Net Alan', value: '120 m²' },
      { icon: 'i-heroicons-home', label: 'Oda Sayısı', value: '3+1' },
      { icon: 'i-heroicons-building-office-2', label: 'Kat', value: '4/8' },
      { icon: 'i-heroicons-calendar', label: 'Bina Yaşı', value: '8 Yıl' },
      { icon: 'i-heroicons-truck', label: 'Isıtma', value: 'Kombi' },
      { icon: 'i-heroicons-sun', label: 'Cephe', value: 'Güneş Gören' },
    ],
    features: [
      'Eşyalı Seçenek', 'Amerikan Mutfak', 'Balkon', 'Asansör',
      'Güvenlik Kamerası', 'Otopark (Açık)', 'Fiber İnternet',
    ],
  },
}

const property = computed(() => {
  return (propertiesData as Record<string, typeof propertiesData[keyof typeof propertiesData]>)[slug.value] || null
})

// SEO
useSeoMeta({
  title: computed(() => property.value ? property.value.title : 'İlan Bulunamadı'),
  description: computed(() => property.value
    ? `${property.value.title} - ${property.value.district}, ${property.value.city}. ${property.value.size} m², ${property.value.rooms}. Kürklü Gayrimenkul.`
    : 'İlan bulunamadı.'),
})

// useSchemaOrg([
//   computed(() => property.value ? defineProduct({
//     name: property.value.title,
//     description: property.value.description?.[0] ?? '',
//     offers: {
//       '@type': 'Offer',
//       price: String(property.value.price),
//       priceCurrency: 'TRY',
//     },
//   }) : {}),
// ])

function formatPrice(price: number): string {
  if (price >= 1_000_000) {
    return `${(price / 1_000_000).toFixed(1).replace('.0', '')} Milyon ₺`
  }
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(price)
}

function formatPricePerSqm(price: number, size: number): string {
  const ppm = Math.round(price / size)
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(ppm)
}
</script>
