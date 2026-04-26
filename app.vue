<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  titleTemplate: '%s | Kürklü Gayrimenkul',
  ogSiteName: 'Kürklü Gayrimenkul',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

// Schema.org JSON-LD (no external module required)
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        name: 'Kürklü Gayrimenkul',
        url: 'https://kurklugayrimenkul.com',
        logo: 'https://kurklugayrimenkul.com/logo.svg',
        telephone: '+90-532-123-4567',
        email: 'info@kurklugayrimenkul.com',
        sameAs: [
          'https://instagram.com/kurklugayrimenkul',
          'https://facebook.com/kurklugayrimenkul',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Bağcılar Mahallesi No:12',
          addressLocality: 'İstanbul',
          addressCountry: 'TR',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+90-532-123-4567',
          contactType: 'customer service',
          areaServed: 'TR',
          availableLanguage: 'Turkish',
        },
      }),
    },
  ],
})
</script>
