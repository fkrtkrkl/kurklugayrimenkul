<template>
  <section class="section bg-white" aria-label="Müşteri Yorumları">
    <div class="container-xl">

      <!-- Header -->
      <div class="text-center mb-12">
        <span class="section-badge justify-center">
          <span class="w-6 h-px bg-secondary-500"></span>
          Müşterilerimiz Ne Diyor?
          <span class="w-6 h-px bg-secondary-500"></span>
        </span>
        <h2 class="section-title">Mutlu Müşterilerimiz</h2>
        <div class="divider-gold mx-auto"></div>
        <p class="section-subtitle mx-auto text-center">
          Binlerce mutlu müşterimizin deneyimleri bizim için en değerli referanstır.
        </p>
      </div>

      <!-- Overall rating bar -->
      <div class="flex items-center justify-center gap-8 mb-12 p-6 bg-navy-50 rounded-2xl max-w-2xl mx-auto">
        <div class="text-center">
          <p class="font-serif text-5xl font-bold text-navy-800">4.9</p>
          <div class="flex items-center gap-1 my-1 justify-center">
            <UIcon v-for="i in 5" :key="i" name="i-heroicons-star-solid" class="w-4 h-4 text-secondary-500" />
          </div>
          <p class="text-xs text-gray-500">Genel Puan</p>
        </div>
        <div class="w-px h-16 bg-gray-200"></div>
        <div class="flex-1 space-y-2">
          <div v-for="bar in ratingBars" :key="bar.stars" class="flex items-center gap-3">
            <span class="text-xs text-gray-500 w-4">{{ bar.stars }}</span>
            <UIcon name="i-heroicons-star-solid" class="w-3 h-3 text-secondary-500" />
            <div class="flex-1 bg-gray-200 rounded-full h-1.5">
              <div class="bg-secondary-500 h-1.5 rounded-full transition-all duration-700" :style="`width: ${bar.percent}%`"></div>
            </div>
            <span class="text-xs text-gray-500 w-6">{{ bar.percent }}%</span>
          </div>
        </div>
      </div>

      <!-- Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TestimonialCard
          v-for="(t, i) in testimonials"
          :key="t.name"
          v-bind="t"
          class="animate-fade-up"
          :class="`animation-delay-${i * 100}`"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const ratingBars = [
  { stars: 5, percent: 84 },
  { stars: 4, percent: 12 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
]

const testimonials = [
  {
    name: 'Ahmet Yılmaz',
    location: 'Beşiktaş, İstanbul',
    text: 'Kürklü Gayrimenkul sayesinde hayalimizin dairesine kavuştuk. Danışmanlar her adımda yanımızdaydı, tapu işlemleri çok hızlı tamamlandı. Kesinlikle tavsiye ederim!',
    rating: 5,
    serviceType: 'Satın Alma',
  },
  {
    name: 'Fatma Kaya',
    location: 'Çankaya, Ankara',
    text: 'Kiralık daire arayışımda çok yardımcı oldular. Bütçeme uygun, güzel bir daire buldular. Profesyonel ve güler yüzlü ekip. Teşekkürler!',
    rating: 5,
    serviceType: 'Kiralama',
  },
  {
    name: 'Mehmet Demir',
    location: 'Karşıyaka, İzmir',
    text: 'Yatırım amaçlı gayrimenkul danışmanlığı aldım. Piyasa bilgileri çok yerinde, verilen tavsiyeleri uyguladım ve çok memnunum. Kazançlı bir yatırım yaptım.',
    rating: 5,
    serviceType: 'Yatırım',
  },
  {
    name: 'Zeynep Arslan',
    location: 'Nilüfer, Bursa',
    text: 'Dairemizi satmak istediğimizde doğru fiyatı belirlemedik. Kürklü\'nun ekspertiz hizmeti sayesinde gerçek değerini öğrendik ve çok iyi fiyata sattık.',
    rating: 5,
    serviceType: 'Ekspertiz',
  },
  {
    name: 'Can Öztürk',
    location: 'Antalya',
    text: 'Yurt dışında yaşıyorum ve Türkiye\'de gayrimenkul almak istiyordum. Tüm sürecin uzaktan yönetilebilmesi müthişti. Güven içinde işlemimi tamamladım.',
    rating: 4,
    serviceType: 'Yabancı Alım',
  },
  {
    name: 'Selin Çelik',
    location: 'Ataşehir, İstanbul',
    text: 'İlk ev alımımda çok tedirgin ve bilgisizdim. Kürklü ekibi tüm süreci sabırla anlattı, hiçbir zaman baskı yapmadan en doğru seçimi yapmama yardımcı oldu.',
    rating: 5,
    serviceType: 'Satın Alma',
  },
]
</script>
