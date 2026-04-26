<template>
  <div>

    <!-- Hero -->
    <HeroSection />

    <!-- Stats -->
    <StatsSection />

    <!-- Featured Properties -->
    <section class="section bg-white" aria-label="Öne Çıkan İlanlar">
      <div class="container-xl">

        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span class="section-badge">
              <span class="w-6 h-px bg-secondary-500"></span>
              Öne Çıkan İlanlar
            </span>
            <h2 class="section-title">Seçkin Gayrimenkuller</h2>
            <div class="divider-gold"></div>
          </div>
          <NuxtLink to="/ilanlar" class="btn-navy whitespace-nowrap self-start md:self-auto">
            Tüm İlanları Gör
            <UIcon name="i-heroicons-arrow-right" class="w-4 h-4" />
          </NuxtLink>
        </div>

        <!-- Filter tabs -->
        <div class="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <button
            v-for="tab in propertyTabs"
            :key="tab.value"
            class="px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border-2"
            :class="activeTab === tab.value
              ? 'bg-navy-700 text-white border-navy-700'
              : 'border-gray-200 text-gray-600 hover:border-navy-300'"
            @click="activeTab = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <PropertyCard
            v-for="(prop, i) in filteredProperties"
            :key="prop.slug"
            :property="prop"
            class="animate-fade-up"
            :class="`animation-delay-${i * 100}`"
          />
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="section bg-gray-50" aria-label="Hizmetler">
      <div class="container-xl">
        <div class="text-center mb-12">
          <span class="section-badge justify-center">
            <span class="w-6 h-px bg-secondary-500"></span>
            Hizmetlerimiz
            <span class="w-6 h-px bg-secondary-500"></span>
          </span>
          <h2 class="section-title">Size Özel Çözümler</h2>
          <div class="divider-gold mx-auto"></div>
          <p class="section-subtitle mx-auto text-center">
            Gayrimenkul ihtiyaçlarınızın her adımında profesyonel destek sağlıyoruz.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard
            v-for="(svc, i) in homeServices"
            :key="svc.title"
            v-bind="svc"
            class="animate-fade-up"
            :class="`animation-delay-${i * 100}`"
          />
        </div>

        <div class="text-center mt-10">
          <NuxtLink to="/hizmetler" class="btn-navy">
            Tüm Hizmetleri Keşfet
            <UIcon name="i-heroicons-arrow-right" class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <WhyChooseUs />

    <!-- Testimonials -->
    <TestimonialsSection />

    <!-- CTA -->
    <CTASection />

  </div>
</template>

<script setup lang="ts">
// SEO
useSeoMeta({
  title: 'Kürklü Gayrimenkul - Hayalinizdeki Evi Bulun',
  description: 'Kürklü Gayrimenkul ile satılık ve kiralık daire, villa, arsa seçenekleri. Aksaray\'ın en güvenilir gayrimenkul firması. Ücretsiz danışmanlık için hemen arayın.',
  ogTitle: 'Kürklü Gayrimenkul | Güvenilir Gayrimenkul Danışmanlığı',
  ogDescription: 'Hayalinizdeki evi bulmak için doğru adres. Satılık daire, villa, arsa ve kiralık seçenekler.',
  ogImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
})

// useSchemaOrg([
//   defineWebPage({ '@type': 'WebPage' }),
// ])

// Tabs
const activeTab = ref('all')
const propertyTabs = [
  { value: 'all', label: 'Tümü' },
  { value: 'satilik', label: 'Satılık' },
  { value: 'kiralik', label: 'Kiralık' },
  { value: 'villa', label: 'Villa' },
]

// Properties
const featuredProperties = [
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
  },
]

const filteredProperties = computed(() => {
  if (activeTab.value === 'all') return featuredProperties
  if (activeTab.value === 'villa') return featuredProperties.filter(p => p.propertyType === 'Villa')
  return featuredProperties.filter(p => p.listingType === activeTab.value)
})

const homeServices = [
  {
    icon: 'i-heroicons-home-modern',
    title: 'Satılık Gayrimenkul',
    description: 'Hayalinizdeki evi veya yatırım amaçlı mülkü bulmanızda profesyonel destek sunuyoruz.',
    variant: 'featured' as const,
    link: '/hizmetler',
  },
  {
    icon: 'i-heroicons-key',
    title: 'Kiralık Gayrimenkul',
    description: 'Bütçenize ve ihtiyaçlarınıza uygun kiralık daire ve ev seçenekleri sunuyoruz.',
    variant: 'default' as const,
    link: '/hizmetler',
  },
  {
    icon: 'i-heroicons-chart-bar-square',
    title: 'Yatırım Danışmanlığı',
    description: 'Gayrimenkul piyasasını yakından takip ediyor, en karlı yatırım fırsatlarını sunuyoruz.',
    variant: 'default' as const,
    link: '/hizmetler',
  },
  {
    icon: 'i-heroicons-clipboard-document-check',
    title: 'Ekspertiz Hizmeti',
    description: 'Satmak istediğiniz mülkün gerçek piyasa değerini belirlemek için uzman değerleme hizmeti.',
    variant: 'default' as const,
    link: '/hizmetler',
  },
]
</script>
