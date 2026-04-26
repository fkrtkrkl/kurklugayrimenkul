<template>
  <article
    class="card card-hover p-8 group"
    :class="variant === 'featured' ? 'border-2 border-secondary-200 bg-gradient-to-br from-white to-secondary-50' : ''"
  >
    <!-- Icon -->
    <div
      class="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
      :class="variant === 'featured'
        ? 'bg-gradient-gold shadow-gold'
        : 'bg-navy-50 group-hover:bg-navy-700'"
    >
      <UIcon
        :name="icon"
        class="w-7 h-7 transition-colors duration-300"
        :class="variant === 'featured' ? 'text-white' : 'text-navy-700 group-hover:text-white'"
      />
    </div>

    <!-- Featured badge -->
    <div v-if="variant === 'featured'" class="mb-3">
      <span class="badge-gold text-xs">Öne Çıkan</span>
    </div>

    <!-- Title -->
    <h3 class="font-serif font-bold text-navy-800 text-xl mb-3 group-hover:text-secondary-600 transition-colors">
      {{ title }}
    </h3>

    <!-- Description -->
    <p class="text-gray-500 text-sm leading-relaxed mb-5">
      {{ description }}
    </p>

    <!-- Benefits -->
    <ul v-if="benefits?.length" class="space-y-2 mb-6">
      <li
        v-for="benefit in benefits"
        :key="benefit"
        class="flex items-start gap-2 text-sm text-gray-600"
      >
        <UIcon name="i-heroicons-check-circle-solid" class="w-4 h-4 text-secondary-500 flex-shrink-0 mt-0.5" />
        {{ benefit }}
      </li>
    </ul>

    <!-- CTA -->
    <NuxtLink
      :to="link || '/iletisim'"
      class="inline-flex items-center gap-2 text-sm font-semibold text-secondary-600 hover:text-secondary-700 transition-colors group/link"
    >
      Daha Fazla Bilgi
      <UIcon
        name="i-heroicons-arrow-right"
        class="w-4 h-4 transition-transform group-hover/link:translate-x-1"
      />
    </NuxtLink>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  description: string
  benefits?: string[]
  link?: string
  variant?: 'default' | 'featured'
}>()
</script>
