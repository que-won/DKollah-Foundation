<template>
  <form @submit.prevent="handleSubmit" class="flex flex-col sm:flex-row gap-3">
    <input
      v-model="email"
      type="email"
      placeholder="Enter your email"
      required
      class="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
    />
    <Button type="submit" variant="primary" :disabled="isSubmitting" class="whitespace-nowrap">
      {{ isSubmitting ? 'Subscribing...' : 'Subscribe' }}
    </Button>
  </form>
  <p v-if="success" class="text-green-600 text-sm mt-2">✓ Thank you for subscribing!</p>
  <p v-if="error" class="text-red-600 text-sm mt-2">{{ error }}</p>
</template>

<script setup>
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import { newsletterService } from '@/services/api/index'

const email = ref('')
const isSubmitting = ref(false)
const success = ref(false)
const error = ref('')

const handleSubmit = async () => {
  if (!email.value || !/^\S+@\S+\.\S+$/.test(email.value)) {
    error.value = 'Please enter a valid email'
    return
  }

  isSubmitting.value = true
  error.value = ''

  try {
    // Call backend API
    const response = await newsletterService.subscribe(email.value)
    
    if (response.success) {
      success.value = true
      email.value = ''

      setTimeout(() => {
        success.value = false
      }, 3000)
    } else {
      error.value = response.message || 'Subscription failed. Please try again.'
    }
  } catch (err) {
    error.value = 'Subscription failed. Please try again.'
    console.error('Newsletter subscription error:', err)
  } finally {
    isSubmitting.value = false
  }
}
</script>
