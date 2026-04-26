<template>
  <form
    class="space-y-5"
    novalidate
    aria-label="İletişim Formu"
    @submit.prevent="handleSubmit"
  >
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <!-- Name -->
      <div>
        <label for="form-name" class="form-label">Ad Soyad <span class="text-red-500">*</span></label>
        <input
          id="form-name"
          v-model="form.name"
          type="text"
          class="form-input"
          :class="errors.name ? 'border-red-400 focus:ring-red-400' : ''"
          placeholder="Adınız Soyadınız"
          autocomplete="name"
          required
        />
        <p v-if="errors.name" class="mt-1.5 text-xs text-red-500">{{ errors.name }}</p>
      </div>

      <!-- Phone -->
      <div>
        <label for="form-phone" class="form-label">Telefon <span class="text-red-500">*</span></label>
        <input
          id="form-phone"
          v-model="form.phone"
          type="tel"
          class="form-input"
          :class="errors.phone ? 'border-red-400 focus:ring-red-400' : ''"
          placeholder="+90 555 000 0000"
          autocomplete="tel"
          required
        />
        <p v-if="errors.phone" class="mt-1.5 text-xs text-red-500">{{ errors.phone }}</p>
      </div>
    </div>

    <!-- Email -->
    <div>
      <label for="form-email" class="form-label">E-posta</label>
      <input
        id="form-email"
        v-model="form.email"
        type="email"
        class="form-input"
        :class="errors.email ? 'border-red-400 focus:ring-red-400' : ''"
        placeholder="ornek@email.com"
        autocomplete="email"
      />
      <p v-if="errors.email" class="mt-1.5 text-xs text-red-500">{{ errors.email }}</p>
    </div>

    <!-- Subject -->
    <div>
      <label for="form-subject" class="form-label">Konu</label>
      <select id="form-subject" v-model="form.subject" class="form-input">
        <option value="">Konu Seçin</option>
        <option value="satilik">Satılık Gayrimenkul</option>
        <option value="kiralik">Kiralık Gayrimenkul</option>
        <option value="yatirim">Yatırım Danışmanlığı</option>
        <option value="ekspertiz">Ekspertiz Hizmeti</option>
        <option value="diger">Diğer</option>
      </select>
    </div>

    <!-- Message -->
    <div>
      <label for="form-message" class="form-label">Mesaj <span class="text-red-500">*</span></label>
      <textarea
        id="form-message"
        v-model="form.message"
        rows="5"
        class="form-input resize-none"
        :class="errors.message ? 'border-red-400 focus:ring-red-400' : ''"
        placeholder="Mesajınızı buraya yazın..."
        required
      ></textarea>
      <p v-if="errors.message" class="mt-1.5 text-xs text-red-500">{{ errors.message }}</p>
    </div>

    <!-- KVKK -->
    <div class="flex items-start gap-3">
      <input
        id="form-kvkk"
        v-model="form.kvkk"
        type="checkbox"
        class="mt-1 w-4 h-4 rounded border-gray-300 text-navy-700 focus:ring-navy-700"
        required
      />
      <label for="form-kvkk" class="text-xs text-gray-500 leading-relaxed">
        <span class="text-red-500">*</span>
        Kişisel verilerimin işlenmesine ilişkin
        <NuxtLink to="/gizlilik-politikasi" class="text-secondary-600 hover:underline">Aydınlatma Metni</NuxtLink>'ni
        okudum ve onaylıyorum.
      </label>
    </div>

    <!-- Submit -->
    <button
      type="submit"
      class="w-full btn-primary justify-center py-4 text-base"
      :disabled="isSubmitting"
    >
      <UIcon v-if="isSubmitting" name="i-heroicons-arrow-path" class="w-5 h-5 animate-spin" />
      <UIcon v-else name="i-heroicons-paper-airplane" class="w-5 h-5" />
      {{ isSubmitting ? 'Gönderiliyor...' : 'Mesaj Gönder' }}
    </button>

    <!-- Success Message -->
    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition-all duration-200"
      leave-to-class="opacity-0"
    >
      <div
        v-if="submitSuccess"
        class="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3"
        role="alert"
      >
        <UIcon name="i-heroicons-check-circle-solid" class="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
        <div>
          <p class="font-semibold text-emerald-800 text-sm">Mesajınız Alındı!</p>
          <p class="text-xs text-emerald-600 mt-0.5">En kısa sürede sizinle iletişime geçeceğiz.</p>
        </div>
      </div>
    </Transition>

    <!-- Error Message -->
    <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0">
      <div
        v-if="submitError"
        class="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3"
        role="alert"
      >
        <UIcon name="i-heroicons-exclamation-circle-solid" class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
        <p class="text-sm text-red-700">{{ submitError }}</p>
      </div>
    </Transition>
  </form>
</template>

<script setup lang="ts">
const form = reactive({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
  kvkk: false,
})

const errors = reactive<Record<string, string>>({})
const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref('')

function validate(): boolean {
  Object.keys(errors).forEach(k => delete errors[k])

  if (!form.name.trim()) errors.name = 'Ad soyad zorunludur.'
  if (!form.phone.trim()) errors.phone = 'Telefon numarası zorunludur.'
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Geçerli bir e-posta adresi girin.'
  }
  if (!form.message.trim() || form.message.length < 10) {
    errors.message = 'Mesaj en az 10 karakter olmalıdır.'
  }
  if (!form.kvkk) {
    errors.kvkk = 'Lütfen aydınlatma metnini onaylayın.'
  }

  return Object.keys(errors).length === 0
}

async function handleSubmit() {
  if (!validate()) return

  isSubmitting.value = true
  submitSuccess.value = false
  submitError.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.name,
        phone: form.phone,
        email: form.email,
        subject: form.subject,
        message: form.message,
      },
    })
    submitSuccess.value = true
    Object.assign(form, { name: '', phone: '', email: '', subject: '', message: '', kvkk: false })
  } catch {
    submitError.value = 'Bir hata oluştu. Lütfen tekrar deneyin veya bizi arayın.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
