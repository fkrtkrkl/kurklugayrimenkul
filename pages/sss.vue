<template>
  <div>

    <!-- Hero -->
    <section class="relative pt-36 pb-16 bg-gradient-navy overflow-hidden">
      <div class="container-xl relative z-10">
        <nav class="flex items-center gap-2 text-sm text-gray-400 mb-6" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-secondary-400 transition-colors">Ana Sayfa</NuxtLink>
          <UIcon name="i-heroicons-chevron-right" class="w-4 h-4" />
          <span class="text-white">Sık Sorulan Sorular</span>
        </nav>
        <div class="max-w-2xl">
          <h1 class="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Sık Sorulan Sorular</h1>
          <p class="text-gray-300 text-lg">Gayrimenkul süreçleri hakkında merak ettiğiniz her şeyin cevabı burada.</p>
        </div>
      </div>
    </section>

    <!-- Search Bar -->
    <section class="bg-white py-8 border-b border-gray-100">
      <div class="container-xl max-w-2xl mx-auto">
        <div class="relative">
          <UIcon name="i-heroicons-magnifying-glass" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            v-model="search"
            type="search"
            class="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-800 placeholder-gray-400
                   focus:outline-none focus:border-navy-600 focus:bg-white transition-all"
            placeholder="Soru veya konu arayın..."
            aria-label="SSS arama"
          />
        </div>
      </div>
    </section>

    <!-- FAQ Content -->
    <section class="section bg-gray-50">
      <div class="container-xl">
        <div class="grid lg:grid-cols-4 gap-10">

          <!-- Category Sidebar -->
          <aside class="lg:col-span-1">
            <div class="sticky top-24 bg-white rounded-2xl shadow-card p-4">
              <h2 class="font-semibold text-navy-800 text-sm mb-4 px-2">Kategoriler</h2>
              <ul class="space-y-1">
                <li v-for="cat in categories" :key="cat.id">
                  <button
                    class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                    :class="activeCategory === cat.id
                      ? 'bg-navy-700 text-white'
                      : 'text-gray-600 hover:bg-gray-50'"
                    @click="activeCategory = cat.id"
                  >
                    <span class="flex items-center gap-2">
                      <UIcon :name="cat.icon" class="w-4 h-4" />
                      {{ cat.label }}
                    </span>
                    <span
                      class="text-xs rounded-full w-5 h-5 flex items-center justify-center"
                      :class="activeCategory === cat.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'"
                    >{{ faqsByCategory(cat.id).length }}</span>
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          <!-- FAQ List -->
          <div class="lg:col-span-3 space-y-4">
            <p class="text-sm text-gray-500 mb-2">
              <span v-if="search">
                "<strong>{{ search }}</strong>" için {{ filteredFaqs.length }} sonuç
              </span>
              <span v-else>{{ filteredFaqs.length }} soru gösteriliyor</span>
            </p>

            <div v-if="filteredFaqs.length" class="space-y-3">
              <div
                v-for="(faq, i) in filteredFaqs"
                :key="faq.id"
                class="bg-white rounded-2xl shadow-card overflow-hidden animate-fade-up"
                :class="`animation-delay-${Math.min(i * 50, 400)}`"
              >
                <button
                  class="w-full flex items-start justify-between gap-4 p-6 text-left hover:bg-gray-50 transition-colors"
                  :aria-expanded="openFaq === faq.id"
                  :aria-controls="`faq-${faq.id}`"
                  @click="openFaq = openFaq === faq.id ? null : faq.id"
                >
                  <span class="font-semibold text-navy-800 text-base leading-snug">{{ faq.question }}</span>
                  <UIcon
                    name="i-heroicons-chevron-down"
                    class="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5 transition-transform duration-300"
                    :class="openFaq === faq.id ? 'rotate-180' : ''"
                  />
                </button>

                <Transition
                  enter-active-class="transition-all duration-300 ease-out"
                  enter-from-class="opacity-0 max-h-0"
                  enter-to-class="opacity-100 max-h-96"
                  leave-active-class="transition-all duration-200 ease-in"
                  leave-from-class="opacity-100 max-h-96"
                  leave-to-class="opacity-0 max-h-0"
                >
                  <div
                    v-if="openFaq === faq.id"
                    :id="`faq-${faq.id}`"
                    class="px-6 pb-6 border-t border-gray-100 overflow-hidden"
                    role="region"
                  >
                    <p class="text-gray-600 leading-relaxed text-sm pt-4">{{ faq.answer }}</p>
                    <div v-if="faq.tip" class="mt-4 p-3 bg-secondary-50 rounded-xl border border-secondary-100 flex items-start gap-2">
                      <UIcon name="i-heroicons-light-bulb" class="w-4 h-4 text-secondary-600 flex-shrink-0 mt-0.5" />
                      <p class="text-xs text-secondary-700">{{ faq.tip }}</p>
                    </div>
                  </div>
                </Transition>
              </div>
            </div>

            <div v-else class="py-20 text-center">
              <UIcon name="i-heroicons-magnifying-glass" class="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p class="text-gray-500">Aramanızla eşleşen soru bulunamadı.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Still have questions CTA -->
    <section class="section bg-white">
      <div class="container-xl max-w-3xl mx-auto text-center">
        <div class="bg-navy-50 rounded-3xl p-10">
          <UIcon name="i-heroicons-question-mark-circle" class="w-14 h-14 text-secondary-500 mx-auto mb-4" />
          <h2 class="font-serif text-2xl font-bold text-navy-800 mb-3">Sorunuzu Bulamadınız mı?</h2>
          <p class="text-gray-500 mb-6 text-sm">Uzman danışmanlarımız her türlü sorunuza yanıt vermekten memnuniyet duyar.</p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="tel:+905321234567" class="btn-primary">
              <UIcon name="i-heroicons-phone" class="w-5 h-5" />
              Hemen Arayın
            </a>
            <NuxtLink to="/iletisim" class="btn-navy">
              <UIcon name="i-heroicons-envelope" class="w-5 h-5" />
              Form Gönderin
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Sık Sorulan Sorular',
  description: 'Gayrimenkul alım, satım, kiralama ve yatırım süreçleri hakkında sık sorulan sorular ve cevapları. Tapu işlemleri, kredi, komisyon ve daha fazlası.',
})

const search = ref('')
const activeCategory = ref('all')
const openFaq = ref<string | null>('faq-1')

const categories = [
  { id: 'all', label: 'Tüm Sorular', icon: 'i-heroicons-list-bullet' },
  { id: 'satin-alma', label: 'Satın Alma', icon: 'i-heroicons-home' },
  { id: 'kiralama', label: 'Kiralama', icon: 'i-heroicons-key' },
  { id: 'yatirim', label: 'Yatırım', icon: 'i-heroicons-chart-bar' },
  { id: 'tapu', label: 'Tapu & Hukuk', icon: 'i-heroicons-document-text' },
  { id: 'yabanci', label: 'Yabancı Alıcılar', icon: 'i-heroicons-globe-alt' },
]

const faqs = [
  {
    id: 'faq-1',
    category: 'satin-alma',
    question: 'Ev satın alma süreci nasıl işler?',
    answer: 'Ev satın alma süreci şu adımlardan oluşur: Önce bütçenizi ve ihtiyaçlarınızı belirleyin, ardından danışmanımızla birlikte mülkleri gezin. Beğendiğiniz mülk için teklifte bulunun, pazarlık edin. Anlaşma sağlandığında satış sözleşmesi imzalanır ve genellikle %10 kapora yatırılır. Son adımda tapu devri gerçekleştirilir, tüm ödeme yapılır ve anahtarlar teslim edilir.',
    tip: 'Uzmanımız, tüm bu süreçte hukuki desteğiyle yanınızda olacaktır.',
  },
  {
    id: 'faq-2',
    category: 'satin-alma',
    question: 'Kredi ile ev alınabilir mi?',
    answer: 'Evet, Türkiye\'de birçok banka konut kredisi sunmaktadır. Kredi tutarı genellikle evin değerinin %70-80\'ine kadar çıkabilmektedir. Faiz oranları bankadan bankaya farklılık gösterir. Banka değerlemesine (ekspertiz) ihtiyaç duyulur. Kürklü Gayrimenkul olarak anlaşmalı bankalar aracılığıyla en uygun kredi seçeneklerini bulmanıza yardımcı oluyoruz.',
    tip: 'Kredi çekmeden önce farklı bankaları karşılaştırın. Danışmanımız bu konuda rehberlik edebilir.',
  },
  {
    id: 'faq-3',
    category: 'satin-alma',
    question: 'Komisyon oranı nedir?',
    answer: 'Türkiye\'de gayrimenkul alım-satım işlemlerinde standart komisyon oranı %2+KDV\'dir. Bu oran hem alıcıdan hem de satıcıdan ayrı ayrı alınmaktadır. Kiralık işlemlerde ise genellikle bir aylık kira bedeli kadar komisyon talep edilir. Kürklü Gayrimenkul olarak sunulan hizmet karşılığında şeffaf ve adil fiyatlandırma politikası uyguluyoruz.',
  },
  {
    id: 'faq-4',
    category: 'tapu',
    question: 'Tapu işlemleri ne kadar sürer?',
    answer: 'Tapu randevusu genellikle 1-3 iş günü içinde alınabilmektedir. Tapu devri işleminin kendisi ise randevu günü birkaç saat sürmektedir. Ancak evraklarda eksiklik veya ipotek/haciz gibi problemler olması durumunda süreç uzayabilir. Kürklü Gayrimenkul olarak tüm evrakları önceden hazırlayarak süreci hızlandırıyoruz.',
  },
  {
    id: 'faq-5',
    category: 'tapu',
    question: 'Tapu masrafları ne kadar?',
    answer: 'Tapu devir vergisi evin satış bedelinin %4\'üdür. Bu vergi alıcı ve satıcı arasında yarı yarıya paylaşılır (her biri %2). Ayrıca döner sermaye ücreti, kadastro harcı gibi küçük masraflar da bulunmaktadır. Toplam tapu masrafı genellikle satış bedelinin %4-5\'i arasında olur.',
    tip: 'Tapu masraflarını önceden hesaplayın ve bütçenize dahil edin.',
  },
  {
    id: 'faq-6',
    category: 'kiralama',
    question: 'Kiracı olarak haklarım nelerdir?',
    answer: 'Türk Borçlar Kanunu kiracıları kapsamlı biçimde korumaktadır. Kira artışı TÜFE ile sınırlıdır (her yıl en fazla bir kez). Kiracı çıkarılmak için yasal gerekçe gerekmektedir. Depozitonun iadesi için evin teslim tarihinden itibaren 3 ay süre vardır. Kira sözleşmesi yazılı yapılmalı ve her iki tarafça imzalanmalıdır.',
  },
  {
    id: 'faq-7',
    category: 'kiralama',
    question: 'Kiracı depozito ne kadar verir?',
    answer: 'Türk hukukuna göre kiracıdan alınabilecek maksimum depozito 3 aylık kira bedelidir. Uygulamada genellikle 1-2 aylık depozito talep edilmektedir. Depozito, kiracının ayrılmasında kira borcu veya zarar olmadığı takdirde iade edilmek zorundadır.',
  },
  {
    id: 'faq-8',
    category: 'yatirim',
    question: 'Yatırım için en iyi şehir hangisi?',
    answer: 'Türkiye\'de yatırım için İstanbul, Ankara, İzmir, Antalya ve Bodrum en çok tercih edilen şehirlerdir. İstanbul metrekaresine en yüksek getiri sunarken, Antalya ve Bodrum turizm odaklı kira geliri için idealdir. Yatırım kararı verirken lokasyon, gelişme potansiyeli, kira verimi ve sermaye değer artışını birlikte değerlendirmenizi öneririz.',
    tip: 'Uzmanımızla ücretsiz yatırım danışmanlığı görüşmesi yapabilirsiniz.',
  },
  {
    id: 'faq-9',
    category: 'yatirim',
    question: 'Gayrimenkul yatırımının getirisi nedir?',
    answer: 'Türkiye\'de konut yatırımı kira verimi ortalama %3-6 arasında değişmektedir. Buna ek olarak uzun vadede değer artışı da önemli bir getiri kalemi oluşturmaktadır. İstanbul\'da son 10 yılda ortalama değer artışı yılda %15-20 civarında olmuştur. Yatırım tipi, lokasyon ve piyasa koşullarına göre bu oranlar değişkenlik gösterebilir.',
  },
  {
    id: 'faq-10',
    category: 'yabanci',
    question: 'Yabancılar Türkiye\'de mülk alabilir mi?',
    answer: 'Evet, 183 ülkenin vatandaşları Türkiye\'de mülk satın alabilmektedir. Yabancı alıcılar için özel bir prosedür uygulanmaktadır: yabancı kimlik numarası (VergiNo) alınması, tapu işleminde yeminli tercüman gereksinimi ve bazı bölgelerde askeri yasak bölge kontrolü gerekmektedir. Kürklü Gayrimenkul, İngilizce, Arapça ve Rusça bilen danışmanlarıyla yabancı alıcılara özel destek sunmaktadır.',
  },
  {
    id: 'faq-11',
    category: 'yabanci',
    question: '400.000 dolarlık mülk alarak vatandaşlık alınabilir mi?',
    answer: 'Evet, Türkiye\'de en az 400.000 USD değerinde gayrimenkul satın alan yabancı yatırımcılar ve birinci derece aile fertleri Türk vatandaşlığı için başvurabilmektedir. Mülkün en az 3 yıl elde tutulması şartı bulunmaktadır. Kürklü Gayrimenkul bu süreçte hukuki danışmanlık, mülk seçimi ve başvuru takibinde destek sağlamaktadır.',
    tip: 'Vatandaşlık yatırımı için lisanslı avukat ile çalışmanızı şiddetle tavsiye ederiz.',
  },
  {
    id: 'faq-12',
    category: 'satin-alma',
    question: 'İkinci el ve sıfır daire arasındaki fark nedir?',
    answer: 'Sıfır daireler genellikle proje aşamasında daha uygun fiyatla satılır, modern tasarım ve garantiye sahiptir. Ancak teslim tarihi riski taşıyabilir. İkinci el daireler hazır ve hemen taşınılabilir, konum çeşitliliği fazladır, ancak yenileme maliyeti çıkabilir. Her iki seçeneğin avantaj ve dezavantajlarını değerlendirmenize danışmanımız yardımcı olacaktır.',
  },
]

function faqsByCategory(categoryId: string) {
  if (categoryId === 'all') return faqs
  return faqs.filter(f => f.category === categoryId)
}

const filteredFaqs = computed(() => {
  let list = faqsByCategory(activeCategory.value)
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(f =>
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q)
    )
  }
  return list
})
</script>
