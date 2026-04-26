<template>
  <div>

    <!-- Hero -->
    <section class="relative pt-36 pb-20 bg-gradient-navy overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1920&q=80" alt="" class="w-full h-full object-cover" />
      </div>
      <div class="container-xl relative z-10">
        <nav class="flex items-center gap-2 text-sm text-gray-400 mb-6" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-secondary-400 transition-colors">Ana Sayfa</NuxtLink>
          <UIcon name="i-heroicons-chevron-right" class="w-4 h-4" />
          <span class="text-white">Hakkımızda</span>
        </nav>
        <div class="max-w-2xl">
          <span class="section-badge text-secondary-400 mb-4">
            <span class="w-6 h-px bg-secondary-500"></span>
            Hikayemiz
          </span>
          <h1 class="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Kürklü Gayrimenkul Hakkında
          </h1>
          <p class="text-gray-300 text-lg leading-relaxed">
            2025'ten bu yana Aksaray'da ve çevresinde müşterilerimizin ev sahibi olmasına, doğru yatırımlar yapmasına ve güvenle kiralama süreçlerini tamamlamasına aracı oluyoruz.
          </p>
        </div>
      </div>
    </section>

    <!-- Story -->
    <section class="section bg-white">
      <div class="container-xl">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="section-badge">
              <span class="w-6 h-px bg-secondary-500"></span>
              Hakkımızda
            </span>
            <h2 class="section-title">Aksaray'ın<br /><span class="text-secondary-600">Güvenilir Adresi</span></h2>
            <div class="divider-gold"></div>
            <div class="space-y-4 text-gray-600 leading-relaxed mt-4">
              <p>
                Kürklü Gayrimenkul, 2025 yılında Mehmet Kürklü tarafından Aksaray'da kurulmuştur. Güven, şeffaflık ve müşteri memnuniyeti odaklı bir anlayışla başlayan bu yolculuk, Aksaray'ın en güvenilir gayrimenkul danışmanlık firması olma hedefiyle ilerlemektedir.
              </p>
              <p>
                Güven, şeffaflık ve müşteri memnuniyeti ilkeleriyle hareket eden ekibimiz, her yıl yüzlerce aileye hayallerini gerçekleştirme fırsatı sunmaktadır. İstanbul, Ankara, İzmir, Antalya ve Bursa başta olmak üzere Türkiye'nin tüm büyük şehirlerinde aktif portföyümüzle hizmet veriyoruz.
              </p>
              <p>
                Yabancı yatırımcılara özel çözümlerimiz, çok dilli danışmanlarımız ve dijital altyapımızla gayrimenkul sektörünün geleceğini bugünden yaşatıyoruz.
              </p>
            </div>
          </div>

          <div class="relative">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
              alt="Kürklü Gayrimenkul ofisi"
              class="rounded-3xl w-full aspect-[4/3] object-cover shadow-card-hover"
              loading="lazy"
            />
            <div class="absolute -bottom-6 -right-6 bg-secondary-500 text-white rounded-2xl p-6 shadow-gold">
              <p class="font-serif text-4xl font-bold">#1</p>
              <p class="text-sm font-semibold mt-1">Aksaray'da</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission / Vision / Values -->
    <section class="section bg-gray-50">
      <div class="container-xl">
        <div class="text-center mb-12">
          <h2 class="section-title">Misyon, Vizyon & Değerler</h2>
          <div class="divider-gold mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(item, i) in mvv"
            :key="item.title"
            class="text-center p-8 bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-up"
            :class="`animation-delay-${i * 150}`"
          >
            <div class="w-16 h-16 rounded-2xl bg-gradient-navy flex items-center justify-center mx-auto mb-5">
              <UIcon :name="item.icon" class="w-8 h-8 text-secondary-400" />
            </div>
            <h3 class="font-serif text-xl font-bold text-navy-800 mb-3">{{ item.title }}</h3>
            <p class="text-gray-500 text-sm leading-relaxed">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="section bg-white">
      <div class="container-xl">
        <div class="text-center mb-12">
          <span class="section-badge justify-center">
            <span class="w-6 h-px bg-secondary-500"></span>
            Ekibimiz
          </span>
          <h2 class="section-title">Uzman Kadromuz</h2>
          <div class="divider-gold mx-auto"></div>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(member, i) in team"
            :key="member.name"
            class="text-center group animate-fade-up"
            :class="`animation-delay-${i * 100}`"
          >
            <div class="relative inline-block mb-4">
              <img
                :src="member.photo"
                :alt="member.name"
                class="w-24 h-24 rounded-2xl object-cover mx-auto shadow-card group-hover:shadow-card-hover transition-all duration-300"
                loading="lazy"
              />
              <div class="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-secondary-500 flex items-center justify-center">
                <UIcon name="i-heroicons-check" class="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 class="font-semibold text-navy-800">{{ member.name }}</h3>
            <p class="text-xs text-secondary-600 font-medium mt-0.5">{{ member.role }}</p>
            <p class="text-xs text-gray-400 mt-1">{{ member.experience }} yıl tecrübe</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values detail -->
    <section class="section bg-gray-50">
      <div class="container-xl">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="section-badge">
              <span class="w-6 h-px bg-secondary-500"></span>
              Değerlerimiz
            </span>
            <h2 class="section-title">Neden Biz?</h2>
            <div class="divider-gold"></div>
            <div class="mt-6 space-y-4">
              <div
                v-for="value in coreValues"
                :key="value.title"
                class="flex items-start gap-4"
              >
                <div class="w-10 h-10 rounded-xl bg-secondary-100 flex items-center justify-center flex-shrink-0">
                  <UIcon :name="value.icon" class="w-5 h-5 text-secondary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-navy-800 mb-1">{{ value.title }}</h3>
                  <p class="text-sm text-gray-500 leading-relaxed">{{ value.text }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="(stat, i) in companyStats"
              :key="stat.label"
              class="p-6 bg-white rounded-2xl shadow-card text-center animate-fade-up"
              :class="`animation-delay-${i * 100}`"
            >
              <p class="stat-number">{{ stat.value }}</p>
              <p class="text-xs text-gray-400 mt-2">{{ stat.label }}</p>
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
  title: 'Hakkımızda',
  description: 'Kürklü Gayrimenkul, 2025\'ten bu yana Aksaray\'da güvenilir, profesyonel ve hızlı gayrimenkul hizmetleri sunmaktadır. Misyonumuz, vizyonumuz ve değerlerimiz hakkında bilgi edinin.',
})

const mvv = [
  {
    icon: 'i-heroicons-rocket-launch',
    title: 'Misyonumuz',
    text: 'Müşterilerimizin gayrimenkul hayallerini en hızlı, güvenilir ve şeffaf biçimde gerçekleştirmek; her süreçte yanlarında olmak ve doğru kararlar almalarına rehberlik etmek.',
  },
  {
    icon: 'i-heroicons-eye',
    title: 'Vizyonumuz',
    text: 'Türkiye\'nin en güvenilir ve yenilikçi gayrimenkul danışmanlık firması olmak; teknoloji ve insan odaklı yaklaşımıyla sektörün öncüsü konumunu sürdürmek.',
  },
  {
    icon: 'i-heroicons-heart',
    title: 'Değerlerimiz',
    text: 'Dürüstlük, şeffaflık, müşteri odaklılık ve profesyonellik. Her kararımızda müşterilerimizin çıkarını gözetir, uzun vadeli güven ilişkileri kurarız.',
  },
]

const team = [
  {
    name: 'Mehmet Kürklü',
    role: 'Kurucu & CEO',
    experience: 1,
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  },
  {
    name: 'Yusuf Kılıç',
    role: 'Gayrimenkul Danışmanı',
    experience: 1,
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
]

const coreValues = [
  {
    icon: 'i-heroicons-shield-check',
    title: 'Güven & Dürüstlük',
    text: 'Her işlemde tam şeffaflık. Sizi yanıltacak veya zarara uğratacak hiçbir adım atmayız.',
  },
  {
    icon: 'i-heroicons-academic-cap',
    title: 'Uzmanlık & Bilgi',
    text: 'Sürekli eğitim alan, piyasayı yakından takip eden lisanslı danışmanlarımız.',
  },
  {
    icon: 'i-heroicons-clock',
    title: 'Hız & Verimlilik',
    text: 'Zaman sizin için değerli. İşlemlerinizi en kısa sürede ve eksiksiz tamamlıyoruz.',
  },
  {
    icon: 'i-heroicons-users',
    title: 'Müşteri Odaklılık',
    text: 'Müşteri memnuniyeti her şeyin önünde. Geri bildirimleriniz sürekli gelişmemizi sağlıyor.',
  },
]

const companyStats = [
  { value: '500+', label: 'Başarılı Satış' },
  { value: '1.200+', label: 'Mutlu Müşteri' },
  { value: '2025', label: 'Kuruluş Yılı' },
  { value: '20+', label: 'Uzman Danışman' },
  { value: '4.9', label: 'Müşteri Puanı' },
  { value: '8', label: 'Aktif Şehir' },
]
</script>
