<template>
  <section class="relative min-h-screen flex items-center overflow-hidden" aria-label="Hero Bölümü">

    <!-- Background Image -->
    <div class="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
        alt="Lüks gayrimenkul"
        class="w-full h-full object-cover"
        loading="eager"
        fetchpriority="high"
      />
      <div class="overlay-dark z-10"></div>
      <!-- Decorative gradient overlay -->
      <div class="absolute inset-0 z-10 bg-gradient-to-r from-navy-900/60 via-navy-900/30 to-transparent"></div>
    </div>

    <!-- Floating Stats Cards -->
    <div class="absolute bottom-24 right-8 z-20 hidden xl:flex flex-col gap-4">
      <div
        v-for="(stat, i) in floatingStats"
        :key="stat.label"
        class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white w-44 animate-fade-up"
        :class="`animation-delay-${(i + 4) * 100}`"
      >
        <p class="text-3xl font-serif font-bold text-secondary-400">{{ stat.value }}</p>
        <p class="text-xs text-gray-300 mt-1">{{ stat.label }}</p>
      </div>
    </div>

    <!-- Content -->
    <div class="container-xl relative z-20 pt-32 pb-16">
      <div class="max-w-3xl">

        <!-- Badge -->
        <div class="animate-fade-up animation-delay-100">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-500/20 border border-secondary-500/40 text-secondary-400 text-sm font-semibold mb-6">
            <span class="w-2 h-2 rounded-full bg-secondary-400 animate-pulse"></span>
            Aksaray'ın Güvenilir Gayrimenkul Firması
          </span>
        </div>

        <!-- Headline -->
        <h1 class="animate-fade-up animation-delay-200 font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
          Hayalinizdeki<br />
          <span class="text-transparent bg-clip-text bg-gradient-gold">Evi Bulun</span>
        </h1>

        <!-- Subheadline -->
        <p class="animate-fade-up animation-delay-300 text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed mb-10">
          Kürklü Gayrimenkul ile güvenli yatırım yapın. Yüzlerce satılık ve kiralık gayrimenkul seçeneği, uzman danışmanlık hizmeti.
        </p>

        <!-- CTA Buttons -->
        <div class="animate-fade-up animation-delay-400 flex flex-wrap gap-4 mb-12">
          <NuxtLink to="/ilanlar" class="btn-primary text-base px-8 py-4">
            <UIcon name="i-heroicons-magnifying-glass" class="w-5 h-5" />
            İlanları Gör
          </NuxtLink>
          <NuxtLink to="/iletisim" class="btn-outline text-base px-8 py-4">
            <UIcon name="i-heroicons-phone" class="w-5 h-5" />
            Ücretsiz Danışmanlık Al
          </NuxtLink>
        </div>

        <!-- Quick Search -->
        <div class="animate-fade-up animation-delay-500">
          <PropertyQuickSearch />
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50">
      <span class="text-xs tracking-widest uppercase">Keşfet</span>
      <div class="w-px h-8 bg-white/30 relative overflow-hidden">
        <div class="absolute top-0 w-full h-full bg-secondary-400 animate-bounce"></div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const floatingStats = [
  { value: '500+', label: 'Başarılı Satış' },
  { value: '1.200+', label: 'Mutlu Müşteri' },
  { value: '#1', label: 'Aksaray\'da' },
]
</script>
