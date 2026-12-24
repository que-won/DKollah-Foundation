<template>
  <form class="flex flex-col gap-3 sm:flex-row" data-no-enhance="true" @submit.prevent="handleSubmit">
    <input
      v-model="email"
      class="flex-grow rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
      placeholder="Enter your email"
      type="email"
      autocomplete="email"
      required
    />
    <Button class="whitespace-nowrap" type="submit" variant="primary" :disabled="isSubmitting">
      {{ isSubmitting ? 'Subscribing...' : 'Subscribe' }}
    </Button>
  </form>
  <p v-if="statusMessage && statusType === 'error'" class="mt-2 text-sm text-red-600">
    {{ statusMessage }}
  </p>
  <SubmissionSuccessModal
    :show="showSuccessModal"
    :message="successMessage"
    @close="showSuccessModal = false"
  />
</template>

<script setup>
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import SubmissionSuccessModal from '@/components/forms/SubmissionSuccessModal.vue'
import { newsletterService } from '@/services/api/index'

const email = ref('')
const isSubmitting = ref(false)
const statusMessage = ref('')
const statusType = ref('success')
const showSuccessModal = ref(false)
const successMessage = ref('')

const handleSubmit = async () => {
  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    statusMessage.value = 'Please enter a valid email.'
    statusType.value = 'error'
    return
  }

  isSubmitting.value = true
  statusMessage.value = ''

  try {
    const response = await newsletterService.subscribe(email.value)

    if (response.success) {
      email.value = ''
      statusMessage.value = ''
      successMessage.value = response.message || 'Thank you for subscribing.'
      showSuccessModal.value = true
      statusType.value = 'success'
    } else {
      statusMessage.value = response.message || 'Subscription failed. Please try again.'
      statusType.value = 'error'
    }
  } catch (err) {
    statusMessage.value = err instanceof Error ? err.message : 'Subscription failed. Please try again.'
    statusType.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}
</script>
