<template>
  <section class="relative py-20 overflow-hidden" aria-label="Harekete Geçirici Mesaj">

    <!-- Background Image -->
    <div class="absolute inset-0 z-0">
      <img
        :src="bgImage"
        alt="Gayrimenkul danışmanlık"
        class="w-full h-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-navy opacity-90"></div>
      <!-- Decorative circles -->
      <div class="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-secondary-500/10 blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-secondary-500/10 blur-3xl"></div>
    </div>

    <div class="container-xl relative z-10 text-center">
      <div class="max-w-3xl mx-auto">

        <!-- Badge -->
        <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-500/20 border border-secondary-500/30 text-secondary-400 text-sm font-semibold mb-6">
          <UIcon name="i-heroicons-gift" class="w-4 h-4" />
          Ücretsiz Danışmanlık
        </span>

        <!-- Title -->
        <h2 class="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight text-balance">
          {{ title || 'Hayalinizdeki Evi Bulmaya Hazır mısınız?' }}
        </h2>

        <!-- Description -->
        <p class="text-lg text-gray-300 mb-10 leading-relaxed">
          {{ description || 'Uzman danışmanlarımız size en uygun gayrimenkulü bulmak için hazır. Hemen arayın, ücretsiz danışmanlık alın.' }}
        </p>

        <!-- Buttons -->
        <div class="flex flex-wrap items-center justify-center gap-4">
          <NuxtLink to="/iletisim" class="btn-primary text-base px-8 py-4">
            <UIcon name="i-heroicons-phone" class="w-5 h-5" />
            Ücretsiz Danışmanlık Al
          </NuxtLink>
          <NuxtLink to="/ilanlar" class="btn-outline text-base px-8 py-4">
            <UIcon name="i-heroicons-building-office-2" class="w-5 h-5" />
            İlanları İncele
          </NuxtLink>
        </div>

        <!-- Trust indicators -->
        <div class="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-white/10">
          <div
            v-for="indicator in trustIndicators"
            :key="indicator.label"
            class="flex items-center gap-2 text-gray-300 text-sm"
          >
            <UIcon :name="indicator.icon" class="w-5 h-5 text-secondary-400" />
            <span>{{ indicator.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  description?: string
  bgImage?: string
}>()

const bgImage = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80'

const trustIndicators = [
  { icon: 'i-heroicons-shield-check', label: 'Lisanslı Gayrimenkul Firması' },
  { icon: 'i-heroicons-star-solid', label: 'Aksaray\'ın En Güvenilir Firması' },
  { icon: 'i-heroicons-users', label: '1.200+ Mutlu Müşteri' },
  { icon: 'i-heroicons-lock-closed', label: 'Güvenli & Şeffaf İşlem' },
]
</script>
