<template>
  <div>

    <!-- Page Hero -->
    <section class="relative pt-36 pb-20 bg-gradient-navy overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80" alt="" class="w-full h-full object-cover" />
      </div>
      <div class="container-xl relative z-10 text-center">
        <span class="section-badge justify-center text-secondary-400 mb-4">
          <span class="w-6 h-px bg-secondary-500"></span>
          Hizmetlerimiz
          <span class="w-6 h-px bg-secondary-500"></span>
        </span>
        <h1 class="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
          Gayrimenkul Çözümlerimiz
        </h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">
          Satın alma, kiralama, yatırım danışmanlığı ve daha fazlası. Her ihtiyacınıza özel profesyonel hizmet.
        </p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="section bg-white">
      <div class="container-xl">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="(service, i) in services"
            :key="service.slug"
            :id="service.slug"
            class="animate-fade-up"
            :class="`animation-delay-${i * 100}`"
          >
            <article class="h-full bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group">
              <div class="relative h-56 overflow-hidden">
                <img
                  :src="service.image"
                  :alt="service.title"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent"></div>
                <div class="absolute bottom-5 left-6">
                  <div class="w-12 h-12 rounded-xl bg-secondary-500 flex items-center justify-center mb-3 shadow-gold">
                    <UIcon :name="service.icon" class="w-6 h-6 text-white" />
                  </div>
                  <h2 class="font-serif text-2xl font-bold text-white">{{ service.title }}</h2>
                </div>
              </div>

              <div class="p-7">
                <p class="text-gray-600 leading-relaxed mb-6">{{ service.description }}</p>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                  <div
                    v-for="benefit in service.benefits"
                    :key="benefit"
                    class="flex items-start gap-2.5 text-sm"
                  >
                    <div class="w-5 h-5 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <UIcon name="i-heroicons-check" class="w-3 h-3 text-secondary-600" />
                    </div>
                    <span class="text-gray-700">{{ benefit }}</span>
                  </div>
                </div>

                <div class="flex items-center gap-3 pt-5 border-t border-gray-100">
                  <NuxtLink
                    to="/iletisim"
                    class="btn-primary flex-1 justify-center py-3 text-sm"
                  >
                    Bilgi Al
                  </NuxtLink>
                  <NuxtLink
                    to="/ilanlar"
                    class="btn-navy flex-1 justify-center py-3 text-sm"
                  >
                    İlanlar
                  </NuxtLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="section bg-gray-50">
      <div class="container-xl">
        <div class="text-center mb-12">
          <span class="section-badge justify-center">
            <span class="w-6 h-px bg-secondary-500"></span>
            Nasıl Çalışıyoruz?
          </span>
          <h2 class="section-title">Süreç 4 Adımda Tamamlanır</h2>
          <div class="divider-gold mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(step, i) in processSteps"
            :key="step.title"
            class="relative text-center animate-fade-up"
            :class="`animation-delay-${i * 150}`"
          >
            <!-- Connector line -->
            <div v-if="i < processSteps.length - 1" class="hidden lg:block absolute top-8 left-[calc(50%+2.5rem)] right-0 h-0.5 bg-secondary-200 z-0"></div>

            <div class="relative z-10 bg-white rounded-2xl p-6 shadow-card">
              <div class="w-16 h-16 rounded-2xl bg-gradient-navy flex items-center justify-center mx-auto mb-4">
                <span class="text-white font-serif text-2xl font-bold">{{ i + 1 }}</span>
              </div>
              <h3 class="font-serif font-bold text-navy-800 mb-2">{{ step.title }}</h3>
              <p class="text-sm text-gray-500 leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Hizmetler',
  description: 'Kürklü Gayrimenkul hizmetleri: Satılık ev, kiralık daire, arsa satışı, yatırım danışmanlığı ve ekspertiz hizmeti. Profesyonel gayrimenkul danışmanlığı.',
})

const services = [
  {
    slug: 'satilik-ev',
    title: 'Satılık Gayrimenkul',
    icon: 'i-heroicons-home-modern',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    description: 'Daire, villa, müstakil ev veya arsa — her türlü satılık gayrimenkulde kapsamlı portföyümüz ve piyasa deneyimimizle doğru mülkü doğru fiyata bulmanıza yardımcı oluyoruz.',
    benefits: [
      'Geniş portföy', 'Fiyat analizi', 'Hukuki destek',
      'Tapu danışmanlığı', 'Kredi bağlantısı', 'Müzakere desteği',
    ],
  },
  {
    slug: 'kiralik-ev',
    title: 'Kiralık Gayrimenkul',
    icon: 'i-heroicons-key',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    description: 'Bütçenize, lokasyon tercihlerinize ve yaşam tarzınıza uygun kiralık daire, villa veya iş yeri seçenekleri sunuyoruz. Kira sözleşmesinden teslimata kadar her adımda yanınızdayız.',
    benefits: [
      'Hızlı eşleştirme', 'Şeffaf sözleşme', 'Depozito güvencesi',
      'Taşınma desteği', 'Kiracı hakları', 'Mülk yönetimi',
    ],
  },
  {
    slug: 'arsa-satisi',
    title: 'Arsa Satışı',
    icon: 'i-heroicons-map',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    description: 'İmar durumundan parsel bilgilerine, yatırım potansiyelinden ulaşım avantajlarına kadar arsa alım-satımında eksiksiz danışmanlık hizmeti sunuyoruz.',
    benefits: [
      'İmar analizi', 'Parsel sorgulama', 'Değerleme raporu',
      'Yatırım potansiyeli', 'Hukuki inceleme', 'Satış süreci',
    ],
  },
  {
    slug: 'yatirim-danismanligi',
    title: 'Yatırım Danışmanlığı',
    icon: 'i-heroicons-chart-bar-square',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    description: 'Gayrimenkul piyasasını yakından takip eden uzman ekibimiz, en karlı yatırım fırsatlarını analiz ederek size özel yatırım stratejisi oluşturuyor.',
    benefits: [
      'Piyasa analizi', 'Getiri hesaplama', 'Risk değerlendirmesi',
      'Portföy yönetimi', 'Kira geliri optimizasyonu', 'Çıkış stratejisi',
    ],
  },
  {
    slug: 'ekspertiz-hizmeti',
    title: 'Ekspertiz & Değerleme',
    icon: 'i-heroicons-clipboard-document-check',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    description: 'Satmak istediğiniz veya satın almayı planladığınız mülkün gerçek piyasa değerini bağımsız ve profesyonel ekspertiz raporuyla belirliyoruz.',
    benefits: [
      'Bağımsız değerleme', 'SPK lisanslı uzman', 'Detaylı rapor',
      'Banka onaylı', 'Hızlı teslimat', 'Hukuki geçerlilik',
    ],
  },
  {
    slug: 'gayrimenkul-danismanligi',
    title: 'Gayrimenkul Danışmanlığı',
    icon: 'i-heroicons-user-group',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
    description: 'İlk kez ev alanlardan deneyimli yatırımcılara, yabancı alıcılardan kurumsal müşterilere kadar herkese özel danışmanlık paketleri sunuyoruz.',
    benefits: [
      'Ücretsiz ön görüşme', 'Çok dilli hizmet', 'Kurumsal çözümler',
      'Yabancı alıcı desteği', 'Oturma izni bilgisi', '7/24 destek',
    ],
  },
]

const processSteps = [
  { title: 'İhtiyaç Analizi', description: 'Danışmanımız sizinle görüşerek bütçe, lokasyon ve isteklerinizi belirler.' },
  { title: 'Portföy Sunumu', description: 'Kriterlerinize uygun seçenekler sunulur, geziler organize edilir.' },
  { title: 'Pazarlık & Sözleşme', description: 'Fiyat müzakeresi ve sözleşme sürecinde yasal danışmanlık sağlarız.' },
  { title: 'Tapu & Teslim', description: 'Tapu devri tamamlanır, anahtarınız teslim edilir. Süreç biter!' },
]
</script>
