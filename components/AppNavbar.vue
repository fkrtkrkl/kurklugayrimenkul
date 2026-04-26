<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'"
  >
    <div class="container-xl">
      <nav class="flex items-center justify-between" aria-label="Ana Navigasyon">

        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group" aria-label="Kürklü Gayrimenkul - Ana Sayfa">
          <img src="/logo.png" alt="Kürklü Gayrimenkul" class="h-10 w-auto object-contain" />
        </NuxtLink>

        <!-- Desktop Nav -->
        <ul class="hidden lg:flex items-center gap-1" role="menubar">
          <li v-for="item in navItems" :key="item.to" role="none">
            <NuxtLink
              :to="item.to"
              role="menuitem"
              :class="isScrolled
                ? 'px-4 py-2 rounded-lg text-sm font-medium text-navy-800 hover:text-secondary-600 hover:bg-gray-100 transition-all duration-200'
                : 'px-4 py-2 rounded-lg text-sm font-medium text-gray-200 hover:text-white hover:bg-white/10 transition-all duration-200'"
              :active-class="isScrolled ? 'text-secondary-600 bg-gray-100' : 'text-secondary-400 bg-white/10'"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>

        <!-- CTA + Mobile Toggle -->
        <div class="flex items-center gap-3">
          <NuxtLink
            to="/iletisim"
            class="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-secondary-500 hover:bg-secondary-600 text-white text-sm font-semibold rounded-lg transition-all duration-300 shadow-gold hover:-translate-y-0.5"
          >
            <UIcon name="i-heroicons-phone" class="w-4 h-4" />
            İletişim
          </NuxtLink>

          <button
            :class="isScrolled ? 'lg:hidden p-2 rounded-lg text-navy-800 hover:bg-gray-100 transition-colors' : 'lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors'"
            :aria-expanded="isMenuOpen"
            aria-label="Menüyü Aç/Kapat"
            @click="isMenuOpen = !isMenuOpen"
          >
            <UIcon :name="isMenuOpen ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'" class="w-6 h-6" />
          </button>
        </div>
      </nav>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div v-if="isMenuOpen" :class="isScrolled ? 'lg:hidden mt-3 pb-4 border-t border-gray-200' : 'lg:hidden mt-3 pb-4 border-t border-white/10'">
          <ul class="mt-4 flex flex-col gap-1">
            <li v-for="item in navItems" :key="item.to">
              <NuxtLink
                :to="item.to"
                :class="isScrolled
                  ? 'flex items-center gap-3 px-4 py-3 rounded-xl text-navy-800 hover:text-secondary-600 hover:bg-gray-100 transition-all duration-200 text-sm font-medium'
                  : 'flex items-center gap-3 px-4 py-3 rounded-xl text-gray-200 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium'"
                :active-class="isScrolled ? 'text-secondary-600 bg-gray-100' : 'text-secondary-400 bg-white/10'"
                @click="isMenuOpen = false"
              >
                <UIcon :name="item.icon" class="w-5 h-5" />
                {{ item.label }}
              </NuxtLink>
            </li>
            <li :class="isScrolled ? 'mt-2 pt-2 border-t border-gray-200' : 'mt-2 pt-2 border-t border-white/10'">
              <NuxtLink
                to="/iletisim"
                class="flex items-center justify-center gap-2 px-4 py-3 bg-secondary-500 hover:bg-secondary-600 text-white font-semibold rounded-xl transition-colors"
                @click="isMenuOpen = false"
              >
                <UIcon name="i-heroicons-phone" class="w-5 h-5" />
                Bize Ulaşın
              </NuxtLink>
            </li>
          </ul>
        </div>
      </Transition>
    </div>
  </header>
</template>

<script setup lang="ts">
const isScrolled = ref(false)
const isMenuOpen = ref(false)

const navItems = [
  { to: '/', label: 'Ana Sayfa', icon: 'i-heroicons-home' },
  { to: '/ilanlar', label: 'İlanlar', icon: 'i-heroicons-building-office-2' },
  { to: '/hizmetler', label: 'Hizmetler', icon: 'i-heroicons-briefcase' },
  { to: '/hakkimizda', label: 'Hakkımızda', icon: 'i-heroicons-information-circle' },
  { to: '/sss', label: 'SSS', icon: 'i-heroicons-question-mark-circle' },
  { to: '/iletisim', label: 'İletişim', icon: 'i-heroicons-envelope' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Close mobile menu on route change
const route = useRoute()
watch(() => route.path, () => {
  isMenuOpen.value = false
})
</script>
