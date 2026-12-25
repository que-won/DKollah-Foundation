<template>
  <footer class="bg-blue-900 text-white py-16">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <!-- Brand -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <img src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg" alt="DKollah Foundation Logo" class="h-10 w-auto" />
            <span class="font-poppins font-bold">DKollah Foundation for Hope & Development</span>
          </div>
          <p class="text-gray-300 text-sm">
            Building sustainable solutions for communities in need. Together, we create hope and development.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-poppins font-bold mb-4">Quick Links</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li><RouterLink to="/about" class="hover:text-[#32B9E8] transition-colors">About Us</RouterLink></li>
            <li><RouterLink to="/programs" class="hover:text-[#32B9E8] transition-colors">Programs</RouterLink></li>
            <li><RouterLink to="/impact" class="hover:text-[#32B9E8] transition-colors">Impact</RouterLink></li>
            <li><RouterLink to="/news" class="hover:text-[#32B9E8] transition-colors">News</RouterLink></li>
            <li><RouterLink to="/gallery" class="hover:text-[#32B9E8] transition-colors">Gallery</RouterLink></li>
          </ul>
        </div>

        <!-- Support -->
        <div>
          <h3 class="font-poppins font-bold mb-4">Support</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li><RouterLink to="/donate" class="hover:text-[#32B9E8] transition-colors">Donate</RouterLink></li>
            <li><RouterLink to="/volunteer" class="hover:text-[#32B9E8] transition-colors">Get Involved</RouterLink></li>
            <li><RouterLink to="/contact" class="hover:text-[#32B9E8] transition-colors">Contact</RouterLink></li>
            <li><a href="#" class="hover:text-[#32B9E8] transition-colors">FAQs</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h3 class="font-poppins font-bold mb-4">Newsletter</h3>
          <p class="text-sm text-gray-300 mb-4">Subscribe to our newsletter for updates and stories.</p>
          <form data-no-enhance="true" @submit.prevent="handleNewsletterSubmit" class="space-y-2">
            <input
              v-model="email"
              type="email"
              placeholder="Your email"
              required
              class="w-full px-3 py-2 rounded-lg bg-white bg-opacity-10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#32B9E8]"
            />
            <button type="submit" :disabled="isSubmitting" class="w-full bg-[#32B9E8] text-[#06283f] font-semibold py-2 rounded-lg hover:bg-[#65d3fb] transition-colors disabled:cursor-not-allowed disabled:opacity-60">
              {{ isSubmitting ? 'Subscribing…' : 'Subscribe' }}
            </button>
          </form>
          <p
            v-if="statusMessage && statusType === 'error'"
            class="mt-2 text-sm text-red-300"
            role="alert"
            aria-live="polite"
          >
            {{ statusMessage }}
          </p>
          <SubmissionSuccessModal
            :show="showSuccessModal"
            :message="successMessage"
            @close="showSuccessModal = false"
          />
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t border-gray-700 pt-8">
        <!-- Social Links -->
        <div class="flex justify-center space-x-6 mb-6">
          <a href="https://web.facebook.com/profile.php?id=61591206020029" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="hover:text-[#32B9E8] transition-colors">
            <span class="sr-only">Facebook</span>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" aria-label="Twitter" class="hover:text-[#32B9E8] transition-colors">
            <span class="sr-only">Twitter</span>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 002.856-3.986 10.009 10.009 0 01-2.836.794 4.994 4.994 0 00-8.604 4.582c-4.15-.175-7.83-2.207-10.298-5.272-1.429 2.494-.71 5.76 1.53 7.918a4.993 4.993 0 01-2.261-.588v.06c0 2.42 1.72 4.44 3.994 4.909a4.995 4.995 0 01-2.254.086c.674 2.075 2.626 3.586 4.93 3.627A10.007 10.007 0 012 19.892a14.997 14.997 0 008.105 2.38c9.727 0 15.028-8.055 14.732-15.263a10.512 10.512 0 002.579-2.718z"/></svg>
          </a>
          <a href="#" aria-label="Instagram" class="hover:text-[#32B9E8] transition-colors">
            <span class="sr-only">Instagram</span>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m5.521 17.621h-11.04V10.08h11.04v7.541zm-5.52-13.053a2.896 2.896 0 110-5.792 2.896 2.896 0 010 5.792z"/></svg>
          </a>
        </div>

        <!-- Footer Bottom -->
        <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2024 DKollah Foundation for Hope & Development. All rights reserved.</p>
          <div class="flex space-x-4 mt-4 md:mt-0">
            <a href="#" class="hover:text-[#32B9E8] transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-[#32B9E8] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import SubmissionSuccessModal from '@/components/forms/SubmissionSuccessModal.vue'
import { newsletterService } from '@/services/api/index'

const email = ref('')
const isSubmitting = ref(false)
const statusMessage = ref('')
const statusType = ref('success')
const showSuccessModal = ref(false)
const successMessage = ref('')

const handleNewsletterSubmit = async () => {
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
  } catch (error) {
    statusMessage.value = error instanceof Error ? error.message : 'Subscription failed. Please try again.'
    statusType.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}
</script>
