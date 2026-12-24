<template>
  <SubmissionSuccessModal
    :show="showSuccessModal"
    :message="successMessage"
    @close="showSuccessModal = false"
  />
  <form class="space-y-6" data-no-enhance="true" @submit.prevent="handleSubmit">
    <div>
      <label class="mb-2 block text-sm font-medium text-text" for="contact-name">Name *</label>
      <input
        id="contact-name"
        v-model="form.name"
        class="input-base"
        placeholder="Your full name"
        type="text"
        autocomplete="name"
        required
      />
      <span v-if="errors.name" class="mt-1 text-sm text-red-500">{{ errors.name }}</span>
    </div>

    <div>
      <label class="mb-2 block text-sm font-medium text-text" for="contact-email">Email *</label>
      <input
        id="contact-email"
        v-model="form.email"
        class="input-base"
        placeholder="your@email.com"
        type="email"
        autocomplete="email"
        required
      />
      <span v-if="errors.email" class="mt-1 text-sm text-red-500">{{ errors.email }}</span>
    </div>

    <div>
      <label class="mb-2 block text-sm font-medium text-text" for="contact-phone">Phone</label>
      <input
        id="contact-phone"
        v-model="form.phone"
        class="input-base"
        placeholder="+1 (555) 000-0000"
        type="tel"
        autocomplete="tel"
      />
    </div>

    <div>
      <label class="mb-2 block text-sm font-medium text-text" for="contact-subject">Subject *</label>
      <input
        id="contact-subject"
        v-model="form.subject"
        class="input-base"
        placeholder="How can we help?"
        type="text"
        required
      />
      <span v-if="errors.subject" class="mt-1 text-sm text-red-500">{{ errors.subject }}</span>
    </div>

    <div>
      <label class="mb-2 block text-sm font-medium text-text" for="contact-message">Message *</label>
      <textarea
        id="contact-message"
        v-model="form.message"
        class="input-base resize-none"
        placeholder="Your message here..."
        rows="5"
        required
      />
      <span v-if="errors.message" class="mt-1 text-sm text-red-500">{{ errors.message }}</span>
    </div>

    <input v-model="form.honeypot" aria-label="Leave this blank" class="hidden" tabindex="-1" autocomplete="off" />

    <Button full-width type="submit" variant="primary" :disabled="isSubmitting">
      {{ isSubmitting ? 'Sending...' : 'Send Message' }}
    </Button>

    <div
      v-if="statusMessage && statusType === 'error'"
      class="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
    >
      {{ statusMessage }}
    </div>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import SubmissionSuccessModal from '@/components/forms/SubmissionSuccessModal.vue'
import { contactService } from '@/services/api/index'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  honeypot: '',
})

const errors = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const isSubmitting = ref(false)
const statusMessage = ref('')
const statusType = ref('success')
const showSuccessModal = ref(false)
const successMessage = ref('')

const validateForm = () => {
  errors.name = form.name.trim().length < 2 ? 'Name must be at least 2 characters' : ''
  errors.email = !/^\S+@\S+\.\S+$/.test(form.email) ? 'Please enter a valid email' : ''
  errors.subject = form.subject.trim().length < 5 ? 'Subject must be at least 5 characters' : ''
  errors.message = form.message.trim().length < 10 ? 'Message must be at least 10 characters' : ''

  return !errors.name && !errors.email && !errors.subject && !errors.message
}

const handleSubmit = async () => {
  if (!validateForm()) {
    statusMessage.value = 'Please fix the highlighted fields and try again.'
    statusType.value = 'error'
    return
  }

  if (form.honeypot) {
    statusMessage.value = 'Submission rejected.'
    statusType.value = 'error'
    return
  }

  isSubmitting.value = true
  statusMessage.value = ''

  try {
    const response = await contactService.send({
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      message: form.message,
      source: window.location.href,
      userAgent: navigator.userAgent,
    })

    if (response.success) {
      Object.assign(form, { name: '', email: '', phone: '', subject: '', message: '', honeypot: '' })
      statusMessage.value = ''
      successMessage.value = response.message || 'Your message was sent successfully.'
      showSuccessModal.value = true
      statusType.value = 'success'
    } else {
      statusMessage.value = response.message || 'Unable to send your message right now.'
      statusType.value = 'error'
    }
  } catch (error) {
    statusMessage.value = 'Unable to send your message right now.'
    statusType.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}
</script>
