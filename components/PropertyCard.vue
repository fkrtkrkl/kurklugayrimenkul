<template>
  <article
    class="card card-hover group cursor-pointer"
    @click="navigateTo(`/ilan/${property.slug}`)"
  >
    <!-- Image -->
    <div class="relative overflow-hidden aspect-[4/3]">
      <img
        :src="property.image"
        :alt="property.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      <!-- Overlays -->
      <div class="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <!-- Badges -->
      <div class="absolute top-3 left-3 flex items-center gap-2">
        <span
          class="badge text-xs font-bold"
          :class="property.listingType === 'satilik' ? 'bg-secondary-500 text-white' : 'bg-navy-700 text-white'"
        >
          {{ property.listingType === 'satilik' ? 'Satılık' : 'Kiralık' }}
        </span>
        <span v-if="property.featured" class="badge bg-emerald-500 text-white">
          <UIcon name="i-heroicons-star-solid" class="w-3 h-3" />
          Öne Çıkan
        </span>
      </div>

      <!-- Favorite Button -->
      <button
        class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center
               text-gray-400 hover:text-red-500 transition-all duration-200 opacity-0 group-hover:opacity-100"
        :aria-label="`${property.title} favorilere ekle`"
        @click.stop="toggleFavorite"
      >
        <UIcon name="i-heroicons-heart" class="w-4 h-4" />
      </button>

      <!-- Property Type -->
      <div class="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span class="badge-navy text-xs">{{ property.propertyType }}</span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-5">
      <!-- Title -->
      <h3 class="font-serif font-semibold text-navy-800 text-lg mb-1 line-clamp-1 group-hover:text-secondary-600 transition-colors">
        {{ property.title }}
      </h3>

      <!-- Location -->
      <p class="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
        <UIcon name="i-heroicons-map-pin" class="w-4 h-4 text-secondary-500 flex-shrink-0" />
        {{ property.district }}, {{ property.city }}
      </p>

      <!-- Features -->
      <div class="flex items-center gap-4 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-100">
        <div class="flex items-center gap-1.5">
          <UIcon name="i-heroicons-squares-2x2" class="w-4 h-4 text-secondary-500" />
          <span>{{ property.size }} m²</span>
        </div>
        <div class="flex items-center gap-1.5">
          <UIcon name="i-heroicons-home" class="w-4 h-4 text-secondary-500" />
          <span>{{ property.rooms }} Oda</span>
        </div>
        <div v-if="property.bathrooms" class="flex items-center gap-1.5">
          <UIcon name="i-heroicons-beaker" class="w-4 h-4 text-secondary-500" />
          <span>{{ property.bathrooms }} Banyo</span>
        </div>
      </div>

      <!-- Price + CTA -->
      <div class="flex items-center justify-between">
        <div>
          <p class="text-xs text-gray-400 mb-0.5">
            {{ property.listingType === 'satilik' ? 'Satış Fiyatı' : 'Aylık Kira' }}
          </p>
          <p class="price-tag">{{ formatPrice(property.price) }}</p>
        </div>
        <NuxtLink
          :to="`/ilan/${property.slug}`"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-600 hover:text-secondary-700 transition-colors"
          @click.stop
        >
          Detay
          <UIcon name="i-heroicons-arrow-right" class="w-4 h-4" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
interface Property {
  slug: string
  title: string
  image: string
  listingType: 'satilik' | 'kiralik'
  featured?: boolean
  propertyType: string
  district: string
  city: string
  size: number
  rooms: string
  bathrooms?: number
  price: number
  currency?: string
}

const props = defineProps<{ property: Property }>()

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

function toggleFavorite() {
  // TODO: implement favorites with localStorage
}
</script>
