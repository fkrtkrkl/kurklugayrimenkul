<template>
  <div>

    <!-- Hero -->
    <section class="relative pt-36 pb-16 bg-gradient-navy overflow-hidden">
      <div class="container-xl relative z-10">
        <nav class="flex items-center gap-2 text-sm text-gray-400 mb-6" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-secondary-400 transition-colors">Ana Sayfa</NuxtLink>
          <UIcon name="i-heroicons-chevron-right" class="w-4 h-4" />
          <span class="text-white">İletişim</span>
        </nav>
        <div class="max-w-xl">
          <h1 class="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Bizimle İletişime Geçin</h1>
          <p class="text-gray-300 text-lg">
            Sorularınız için bize ulaşın. Uzman danışmanlarımız en kısa sürede size dönüş yapacak.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Info Cards -->
    <section class="bg-white py-12 border-b border-gray-100">
      <div class="container-xl">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <a
            v-for="info in contactCards"
            :key="info.label"
            :href="info.href"
            :target="info.target"
            class="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 hover:border-secondary-200 hover:shadow-card transition-all duration-300 group"
          >
            <div class="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center flex-shrink-0 group-hover:bg-navy-700 transition-colors">
              <UIcon :name="info.icon" class="w-6 h-6 text-navy-700 group-hover:text-white transition-colors" />
            </div>
            <div>
              <p class="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">{{ info.label }}</p>
              <p class="font-semibold text-navy-800 text-sm group-hover:text-secondary-600 transition-colors">{{ info.value }}</p>
              <p v-if="info.sub" class="text-xs text-gray-400 mt-0.5">{{ info.sub }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <section class="section bg-gray-50">
      <div class="container-xl">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-12">

          <!-- Form -->
          <div class="lg:col-span-3">
            <div class="bg-white rounded-3xl shadow-card p-8">
              <div class="mb-8">
                <span class="section-badge">
                  <span class="w-6 h-px bg-secondary-500"></span>
                  Mesaj Gönderin
                </span>
                <h2 class="section-title text-2xl mt-2">Ücretsiz Danışmanlık Formu</h2>
                <p class="text-gray-500 text-sm mt-2">Formu doldurun, en geç 2 saat içinde danışmanımız sizi arasın.</p>
              </div>
              <ContactForm />
            </div>
          </div>

          <!-- Sidebar -->
          <div class="lg:col-span-2 space-y-6">

            <!-- Map -->
            <div class="bg-white rounded-3xl shadow-card overflow-hidden">
              <div class="aspect-video">
                <iframe
                  src="https://maps.google.com/maps?q=Piri+Mehmet+Paşa+Çarşısı+Aksaray&output=embed&z=16"
                  class="w-full h-full border-0"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  title="Kürklü Gayrimenkul Konum"
                  allowfullscreen
                ></iframe>
              </div>
              <div class="p-5">
                <h3 class="font-semibold text-navy-800 flex items-center gap-2 mb-2">
                  <UIcon name="i-heroicons-map-pin" class="w-4 h-4 text-secondary-500" />
                  Ofis Adresimiz
                </h3>
                <p class="text-sm text-gray-500 leading-relaxed">
                  Taşpazar, Piri Mehmet Paşa Çarşısı<br />
                  B Blok Kat 2 No:73<br />
                  68100 Aksaray Merkez / Aksaray
                </p>
                <a
                  href="https://maps.google.com/?q=Piri+Mehmet+Paşa+Çarşısı,+Aksaray"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-600 hover:text-secondary-700 transition-colors"
                >
                  Yol Tarifi Al
                  <UIcon name="i-heroicons-arrow-top-right-on-square" class="w-4 h-4" />
                </a>
              </div>
            </div>

            <!-- Working Hours -->
            <div class="bg-white rounded-3xl shadow-card p-6">
              <h3 class="font-semibold text-navy-800 flex items-center gap-2 mb-4">
                <UIcon name="i-heroicons-clock" class="w-5 h-5 text-secondary-500" />
                Çalışma Saatleri
              </h3>
              <ul class="space-y-2.5">
                <li
                  v-for="day in workingHours"
                  :key="day.day"
                  class="flex items-center justify-between text-sm"
                >
                  <span class="text-gray-600">{{ day.day }}</span>
                  <span :class="day.closed ? 'text-red-400' : 'font-medium text-navy-800'">
                    {{ day.hours }}
                  </span>
                </li>
              </ul>
            </div>

            <!-- WhatsApp -->
            <a
              href="https://wa.me/905071896393?text=Merhaba! Gayrimenkul danışmanlığı hakkında bilgi almak istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-4 p-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-3xl transition-all duration-300 group"
            >
              <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </div>
              <div>
                <p class="font-bold text-lg">WhatsApp'tan Yazın</p>
                <p class="text-emerald-100 text-sm">Hızlı yanıt garantisi</p>
              </div>
              <UIcon name="i-heroicons-arrow-right" class="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'İletişim',
  description: 'Kürklü Gayrimenkul ile iletişime geçin. Telefon, WhatsApp, e-posta veya formumuzu kullanarak bize ulaşın. Ücretsiz gayrimenkul danışmanlığı için hemen arayın.',
})

const contactCards = [
  {
    icon: 'i-heroicons-phone',
    label: 'Telefon',
    value: '+90 507 189 63 93',
    sub: 'Her gün 09:00-19:00',
    href: 'tel:+905071896393',
    target: '_self',
  },
  {
    icon: 'i-heroicons-envelope',
    label: 'E-posta',
    value: 'info@kurklugayrimenkul.com',
    sub: 'En geç 24 saat içinde yanıt',
    href: 'mailto:info@kurklugayrimenkul.com',
    target: '_self',
  },
  {
    icon: 'i-heroicons-map-pin',
    label: 'Adres',
    value: 'Aksaray Merkez / Aksaray',
    sub: 'Piri Mehmet Paşa Çarşısı B Blok K:2 No:73',
    href: 'https://maps.google.com/?q=Piri+Mehmet+Paşa+Çarşısı,+Aksaray',
    target: '_blank',
  },
  {
    icon: 'i-heroicons-chat-bubble-left-ellipsis',
    label: 'WhatsApp',
    value: '+90 507 189 63 93',
    sub: 'Hızlı mesajlaşma',
    href: 'https://wa.me/905071896393',
    target: '_blank',
  },
]

const workingHours = [
  { day: 'Pazartesi', hours: '09:00 - 19:00' },
  { day: 'Salı', hours: '09:00 - 19:00' },
  { day: 'Çarşamba', hours: '09:00 - 19:00' },
  { day: 'Perşembe', hours: '09:00 - 19:00' },
  { day: 'Cuma', hours: '09:00 - 19:00' },
  { day: 'Cumartesi', hours: '09:00 - 19:00' },
  { day: 'Pazar', hours: '09:00 - 19:00' },
]
</script>
