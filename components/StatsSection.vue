<template>
  <section class="section bg-gradient-navy" aria-label="İstatistikler">
    <div class="container-xl">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(stat, i) in stats"
          :key="stat.label"
          class="text-center animate-fade-up"
          :class="`animation-delay-${i * 100}`"
        >
          <!-- Icon -->
          <div class="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
            <UIcon :name="stat.icon" class="w-7 h-7 text-secondary-400" />
          </div>
          <!-- Number -->
          <p class="font-serif text-4xl md:text-5xl font-bold text-white mb-2">
            {{ stat.value }}
          </p>
          <!-- Label -->
          <p class="text-gray-400 text-sm leading-relaxed">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { icon: 'i-heroicons-home', value: '500+', label: 'Başarılı Satış' },
  { icon: 'i-heroicons-users', value: '1.200+', label: 'Mutlu Müşteri' },
  { icon: 'i-heroicons-building-office-2', value: '2.000+', label: 'Aktif İlan' },
  { icon: 'i-heroicons-trophy', value: '#1', label: 'Aksaray\'da' },
]
</script>
