<template>
  <section class="section bg-gray-50" aria-label="Neden Bizi Seçmelisiniz">
    <div class="container-xl">
      <div class="grid lg:grid-cols-2 gap-16 items-center">

        <!-- Left: Content -->
        <div>
          <span class="section-badge">
            <span class="w-6 h-px bg-secondary-500"></span>
            Neden Kürklü Gayrimenkul?
          </span>
          <h2 class="section-title">
            Güvenilir Bir Ortağınız<br />
            <span class="text-secondary-600">Yanınızda</span>
          </h2>
          <div class="divider-gold"></div>
          <p class="section-subtitle">
            Yılların birikimi ve uzman ekibimizle, gayrimenkul süreçlerinizi başından sonuna kadar profesyonelce yönetiyoruz.
          </p>

          <div class="mt-8 space-y-5">
            <div
              v-for="(reason, i) in reasons"
              :key="reason.title"
              class="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-up"
              :class="`animation-delay-${i * 100}`"
            >
              <div class="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center flex-shrink-0">
                <UIcon :name="reason.icon" class="w-6 h-6 text-secondary-500" />
              </div>
              <div>
                <h3 class="font-semibold text-navy-800 mb-1">{{ reason.title }}</h3>
                <p class="text-sm text-gray-500 leading-relaxed">{{ reason.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Image + Stats -->
        <div class="relative">
          <div class="relative rounded-3xl overflow-hidden aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
              alt="Profesyonel gayrimenkul danışmanlığı"
              class="w-full h-full object-cover"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent"></div>
          </div>

          <!-- Floating card -->
          <div class="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card-hover p-5 max-w-xs">
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-xl bg-secondary-100 flex items-center justify-center">
                <UIcon name="i-heroicons-chart-bar" class="w-5 h-5 text-secondary-600" />
              </div>
              <div>
                <p class="text-xs text-gray-400">Bu Ay</p>
                <p class="font-bold text-navy-800">47 Satış Tamamlandı</p>
              </div>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2">
              <div class="bg-gradient-gold h-2 rounded-full" style="width: 78%"></div>
            </div>
            <p class="text-xs text-gray-400 mt-1.5">Hedefin %78'i gerçekleşti</p>
          </div>

          <!-- Trust badge -->
          <div class="absolute -top-6 -right-6 bg-secondary-500 rounded-2xl shadow-gold p-5 text-center text-white">
            <p class="font-serif text-3xl font-bold">A+</p>
            <p class="text-xs font-semibold mt-0.5">Güvenilirlik Skoru</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const reasons = [
  {
    icon: 'i-heroicons-shield-check',
    title: 'Güvenilir Hizmet',
    description: 'Tüm işlemler şeffaf, yasal ve güvence altında. Sizi her adımda bilgilendiriyoruz.',
  },
  {
    icon: 'i-heroicons-academic-cap',
    title: 'Profesyonel Ekip',
    description: 'Alanında uzman, lisanslı danışmanlarımız en iyi çözümü sunmak için çalışır.',
  },
  {
    icon: 'i-heroicons-bolt',
    title: 'Hızlı İşlem Süreci',
    description: 'Tapu ve sözleşme işlemlerini hızlı, sorunsuz ve eksiksiz tamamlıyoruz.',
  },
  {
    icon: 'i-heroicons-map-pin',
    title: 'Yerel Uzmanlık',
    description: 'Bölgeyi ve piyasayı yakından tanıyoruz, doğru yatırım kararları için rehberlik ediyoruz.',
  },
]
</script>
