<template>
  <article class="card p-7 flex flex-col gap-5">
    <!-- Stars -->
    <div class="flex items-center gap-1">
      <UIcon
        v-for="i in 5"
        :key="i"
        name="i-heroicons-star-solid"
        class="w-4 h-4"
        :class="i <= rating ? 'text-secondary-500' : 'text-gray-200'"
      />
    </div>

    <!-- Quote -->
    <blockquote class="text-gray-600 text-sm leading-relaxed flex-1 relative">
      <UIcon name="i-heroicons-chat-bubble-left-ellipsis" class="w-8 h-8 text-secondary-100 absolute -top-1 -left-1" />
      <p class="relative z-10 pl-4">"{{ text }}"</p>
    </blockquote>

    <!-- Author -->
    <div class="flex items-center gap-3 pt-4 border-t border-gray-100">
      <div
        class="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold font-serif text-lg flex-shrink-0"
        :style="`background: linear-gradient(135deg, #0f2d5a, #1a3c6e)`"
      >
        {{ name.charAt(0) }}
      </div>
      <div>
        <p class="font-semibold text-navy-800 text-sm">{{ name }}</p>
        <p class="text-xs text-gray-400">{{ location }}</p>
      </div>
      <div class="ml-auto">
        <span class="badge-gold text-xs">{{ serviceType }}</span>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  name: string
  location: string
  text: string
  rating: number
  serviceType: string
}>()
</script>
