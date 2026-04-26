<template>
  <footer class="bg-navy-900 text-gray-300">

    <!-- Main Footer -->
    <div class="container-xl py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        <!-- Brand Column -->
        <div class="lg:col-span-1">
          <NuxtLink to="/" class="flex items-center gap-3 mb-5">
            <img src="/logo.png" alt="Kürklü Gayrimenkul" class="h-10 w-auto object-contain" />
          </NuxtLink>
          <p class="text-sm text-gray-400 leading-relaxed mb-5">
            Güvenilir, profesyonel ve hızlı gayrimenkul çözümleri. Hayalinizdeki evi bulmak için yanınızdayız.
          </p>
          <!-- Social Media -->
          <div class="flex items-center gap-3">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 rounded-lg bg-white/5 hover:bg-secondary-500 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
            >
              <UIcon :name="social.icon" class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Hızlı Bağlantılar</h3>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="text-sm text-gray-400 hover:text-secondary-400 transition-colors duration-200 flex items-center gap-2"
              >
                <UIcon name="i-heroicons-chevron-right" class="w-3 h-3" />
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Hizmetlerimiz</h3>
          <ul class="space-y-3">
            <li v-for="svc in serviceLinks" :key="svc.label">
              <NuxtLink
                :to="svc.to"
                class="text-sm text-gray-400 hover:text-secondary-400 transition-colors duration-200 flex items-center gap-2"
              >
                <UIcon name="i-heroicons-chevron-right" class="w-3 h-3" />
                {{ svc.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="font-semibold text-white mb-5 text-sm tracking-wider uppercase">İletişim</h3>
          <ul class="space-y-4">
            <li v-for="contact in contactInfo" :key="contact.label" class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mt-0.5 flex-shrink-0">
                <UIcon :name="contact.icon" class="w-4 h-4 text-secondary-400" />
              </div>
              <div>
                <p class="text-xs text-gray-500 mb-0.5">{{ contact.label }}</p>
                <a
                  v-if="contact.href"
                  :href="contact.href"
                  class="text-sm text-gray-300 hover:text-secondary-400 transition-colors"
                >{{ contact.value }}</a>
                <p v-else class="text-sm text-gray-300">{{ contact.value }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-white/5">
      <div class="container-xl py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <p>© {{ currentYear }} Kürklü Gayrimenkul. Tüm hakları saklıdır.</p>
        <div class="flex items-center gap-4">
          <NuxtLink to="/gizlilik-politikasi" class="hover:text-gray-300 transition-colors">Gizlilik Politikası</NuxtLink>
          <span>·</span>
          <NuxtLink to="/kullanim-sartlari" class="hover:text-gray-300 transition-colors">Kullanım Şartları</NuxtLink>
          <span>·</span>
          <NuxtLink to="/cerez-politikasi" class="hover:text-gray-300 transition-colors">Çerez Politikası</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/kurklugayrimenkul', icon: 'i-heroicons-camera' },
  { name: 'Facebook', href: 'https://facebook.com/kurklugayrimenkul', icon: 'i-heroicons-users' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/kurklugayrimenkul', icon: 'i-heroicons-briefcase' },
  { name: 'YouTube', href: 'https://youtube.com/kurklugayrimenkul', icon: 'i-heroicons-play-circle' },
]

const quickLinks = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/ilanlar', label: 'Tüm İlanlar' },
  { to: '/hizmetler', label: 'Hizmetler' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/sss', label: 'Sık Sorulan Sorular' },
  { to: '/iletisim', label: 'İletişim' },
]

const serviceLinks = [
  { to: '/hizmetler', label: 'Satılık Gayrimenkul' },
  { to: '/hizmetler', label: 'Kiralık Gayrimenkul' },
  { to: '/hizmetler', label: 'Yatırım Danışmanlığı' },
  { to: '/hizmetler', label: 'Ekspertiz Hizmeti' },
  { to: '/hizmetler', label: 'Arsa Satışı' },
]

const contactInfo = [
  {
    icon: 'i-heroicons-map-pin',
    label: 'Adres',
    value: 'Piri Mehmet Paşa Çarşısı B Blok K:2 No:73, Aksaray',
    href: null,
  },
  {
    icon: 'i-heroicons-phone',
    label: 'Telefon',
    value: '+90 507 189 63 93',
    href: 'tel:+905071896393',
  },
  {
    icon: 'i-heroicons-envelope',
    label: 'E-posta',
    value: 'info@kurklugayrimenkul.com',
    href: 'mailto:info@kurklugayrimenkul.com',
  },
  {
    icon: 'i-heroicons-clock',
    label: 'Çalışma Saatleri',
    value: 'Her gün: 09:00 - 19:00',
    href: null,
  },
]
</script>
