<template>
  <div class="min-h-screen bg-gradient-navy flex items-center justify-center px-4">
    <div class="text-center max-w-lg">
      <!-- Logo -->
      <div class="w-16 h-16 rounded-2xl bg-gradient-gold flex items-center justify-center mx-auto mb-8 shadow-gold">
        <span class="text-white font-serif font-bold text-3xl">K</span>
      </div>

      <!-- Error code -->
      <p class="font-serif text-8xl font-bold text-secondary-400 mb-2">{{ error?.statusCode }}</p>

      <!-- Title -->
      <h1 class="font-serif text-3xl font-bold text-white mb-3">
        {{ errorTitle }}
      </h1>

      <!-- Message -->
      <p class="text-gray-400 mb-10 leading-relaxed">
        {{ error?.message || 'Bir hata oluştu. Lütfen tekrar deneyin.' }}
      </p>

      <!-- Actions -->
      <div class="flex flex-wrap justify-center gap-4">
        <button
          class="btn-primary"
          @click="clearError({ redirect: '/' })"
        >
          <UIcon name="i-heroicons-home" class="w-5 h-5" />
          Ana Sayfaya Dön
        </button>
        <NuxtLink to="/ilanlar" class="btn-outline">
          <UIcon name="i-heroicons-building-office-2" class="w-5 h-5" />
          İlanları Gör
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number; message?: string } | null }>()

const errorTitle = computed(() => {
  switch (props.error?.statusCode) {
    case 404: return 'Sayfa Bulunamadı'
    case 403: return 'Erişim Reddedildi'
    case 500: return 'Sunucu Hatası'
    default: return 'Bir Hata Oluştu'
  }
})
</script>
