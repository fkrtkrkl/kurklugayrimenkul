<template>
  <div class="property-gallery" aria-label="Mülk Galeri">

    <!-- Main Image -->
    <div class="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer" @click="openLightbox(activeIndex)">
      <img
        :src="images[activeIndex]"
        :alt="`Fotoğraf ${activeIndex + 1}`"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="eager"
      />
      <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <UIcon name="i-heroicons-magnifying-glass-plus" class="w-10 h-10 text-white drop-shadow-lg" />
      </div>
      <!-- Counter -->
      <div class="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-sm flex items-center gap-2">
        <UIcon name="i-heroicons-camera" class="w-4 h-4" />
        {{ activeIndex + 1 }} / {{ images.length }}
      </div>
      <!-- Nav arrows -->
      <button
        v-if="images.length > 1"
        class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all"
        aria-label="Önceki fotoğraf"
        @click.stop="prev"
      >
        <UIcon name="i-heroicons-chevron-left" class="w-5 h-5" />
      </button>
      <button
        v-if="images.length > 1"
        class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all"
        aria-label="Sonraki fotoğraf"
        @click.stop="next"
      >
        <UIcon name="i-heroicons-chevron-right" class="w-5 h-5" />
      </button>
    </div>

    <!-- Thumbnails -->
    <div v-if="images.length > 1" class="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-3">
      <button
        v-for="(img, i) in images"
        :key="i"
        class="relative aspect-square rounded-xl overflow-hidden ring-2 transition-all duration-200"
        :class="i === activeIndex ? 'ring-secondary-500' : 'ring-transparent opacity-60 hover:opacity-100'"
        :aria-label="`Fotoğraf ${i + 1}`"
        @click="activeIndex = i"
      >
        <img :src="img" :alt="`Küçük resim ${i + 1}`" class="w-full h-full object-cover" loading="lazy" />
      </button>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        leave-active-class="transition-opacity duration-200"
        leave-to-class="opacity-0"
      >
        <div
          v-if="lightboxOpen"
          class="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Fotoğraf büyütücü"
          @click.self="lightboxOpen = false"
          @keydown.esc="lightboxOpen = false"
          @keydown.left="prev"
          @keydown.right="next"
        >
          <button
            class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Kapat"
            @click="lightboxOpen = false"
          >
            <UIcon name="i-heroicons-x-mark" class="w-6 h-6" />
          </button>
          <button
            class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Önceki"
            @click="prev"
          >
            <UIcon name="i-heroicons-chevron-left" class="w-6 h-6" />
          </button>
          <img
            :src="images[lightboxIndex]"
            :alt="`Büyük fotoğraf ${lightboxIndex + 1}`"
            class="max-w-full max-h-full object-contain rounded-xl"
          />
          <button
            class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Sonraki"
            @click="next"
          >
            <UIcon name="i-heroicons-chevron-right" class="w-6 h-6" />
          </button>
          <p class="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {{ lightboxIndex + 1 }} / {{ images.length }}
          </p>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ images: string[] }>()

const activeIndex = ref(0)
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

function openLightbox(index: number) {
  lightboxIndex.value = index
  lightboxOpen.value = true
}

function prev() {
  const len = props.images.length
  if (lightboxOpen.value) {
    lightboxIndex.value = (lightboxIndex.value - 1 + len) % len
  } else {
    activeIndex.value = (activeIndex.value - 1 + len) % len
  }
}

function next() {
  const len = props.images.length
  if (lightboxOpen.value) {
    lightboxIndex.value = (lightboxIndex.value + 1) % len
  } else {
    activeIndex.value = (activeIndex.value + 1) % len
  }
}
</script>
