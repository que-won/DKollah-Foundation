<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Name -->
    <div>
      <label class="block text-sm font-medium text-text mb-2">Name *</label>
      <input
        v-model="form.name"
        type="text"
        required
        class="input-base"
        placeholder="Your full name"
      />
      <span v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</span>
    </div>

    <!-- Email -->
    <div>
      <label class="block text-sm font-medium text-text mb-2">Email *</label>
      <input
        v-model="form.email"
        type="email"
        required
        class="input-base"
        placeholder="your@email.com"
      />
      <span v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</span>
    </div>

    <!-- Phone -->
    <div>
      <label class="block text-sm font-medium text-text mb-2">Phone</label>
      <input
        v-model="form.phone"
        type="tel"
        class="input-base"
        placeholder="+1 (555) 000-0000"
      />
    </div>

    <!-- Subject -->
    <div>
      <label class="block text-sm font-medium text-text mb-2">Subject *</label>
      <input
        v-model="form.subject"
        type="text"
        required
        class="input-base"
        placeholder="How can we help?"
      />
      <span v-if="errors.subject" class="text-red-500 text-sm mt-1">{{ errors.subject }}</span>
    </div>

    <!-- Message -->
    <div>
      <label class="block text-sm font-medium text-text mb-2">Message *</label>
      <textarea
        v-model="form.message"
        required
        rows="5"
        class="input-base resize-none"
        placeholder="Your message here..."
      ></textarea>
      <span v-if="errors.message" class="text-red-500 text-sm mt-1">{{ errors.message }}</span>
    </div>

    <!-- Submit Button -->
    <Button type="submit" variant="primary" fullWidth :disabled="isSubmitting">
      {{ isSubmitting ? 'Sending...' : 'Send Message' }}
    </Button>

    <!-- Success Message -->
    <div
      v-if="isSubmitted"
      class="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800"
    >
      Thank you for your message. We'll get back to you soon!
    </div>
  </form>
</template>

<script setup>
import { ref, reactive } from 'vue'
import Button from '@/components/ui/Button.vue'
import { contactService } from '@/services/api/index'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

const validateForm = () => {
  errors.name = form.name.trim() === '' ? 'Name is required' : ''
  errors.email = form.email.trim() === '' ? 'Email is required' : !/^\S+@\S+\.\S+$/.test(form.email) ? 'Invalid email' : ''
  errors.subject = form.subject.trim() === '' ? 'Subject is required' : ''
  errors.message = form.message.trim() === '' ? 'Message is required' : ''

  return !errors.name && !errors.email && !errors.subject && !errors.message
}

const handleSubmit = async () => {
  if (!validateForm()) return

  isSubmitting.value = true

  try {
    // Call backend API
    const response = await contactService.send(form)
    
    if (response.success) {
      isSubmitted.value = true
      Object.assign(form, { name: '', email: '', phone: '', subject: '', message: '' })

      setTimeout(() => {
        isSubmitted.value = false
      }, 5000)
    } else {
      errors.message = response.message || 'Failed to send message'
    }
  } catch (error) {
    errors.message = 'Failed to send message. Please try again.'
    console.error('Form submission error:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>
