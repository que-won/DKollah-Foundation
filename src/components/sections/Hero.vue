<template>
  <section class="relative min-h-screen flex items-center overflow-hidden pt-20">
    <!-- Background Image with Overlay -->
    <div
      v-if="backgroundImage"
      class="absolute inset-0 z-0"
      :style="{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center right' }"
    ></div>
    <div class="absolute inset-0 bg-black bg-opacity-40 z-1"></div>

    <!-- Content -->
    <div class="container-custom relative z-10 w-full">
      <div class="grid md:grid-cols-3 gap-8 items-center">
        <!-- Left Content -->
        <div class="text-white md:col-span-1">
          <h1 class="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {{ title }}
          </h1>
          <p class="text-lg text-gray-100 mb-8 leading-relaxed italic">{{ subtitle }}</p>
          <div class="flex flex-col sm:flex-row gap-4">
            <Button v-if="primaryCTA" variant="primary" size="lg">
              {{ primaryCTA }}
            </Button>
          </div>
        </div>

        <!-- Spacing -->
        <div class="hidden md:block"></div>

        <!-- Right Donation CTA Box -->
        <div v-if="showDonationBox" class="md:col-span-1 bg-white p-8 rounded-lg shadow-2xl h-fit">
          <h3 class="font-poppins font-bold text-lg text-text mb-6 text-center uppercase">Donate to help families in crisis</h3>
          
          <!-- Toggle Buttons -->
          <div class="flex gap-3 mb-6">
            <button
              @click="donationType = 'one-time'"
              :class="[
                'flex-1 font-bold py-2 px-3 text-sm transition-colors',
                donationType === 'one-time'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              ]"
            >
              ONE-TIME
            </button>
            <button
              @click="donationType = 'monthly'"
              :class="[
                'flex-1 font-bold py-2 px-3 text-sm transition-colors',
                donationType === 'monthly'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              ]"
            >
              MONTHLY
            </button>
          </div>

          <!-- Amount Buttons -->
          <div class="grid grid-cols-2 gap-3 mb-6">
            <button
              v-for="amount in donationAmounts"
              :key="amount"
              @click="selectedAmount = amount"
              :class="[
                'font-bold py-2 px-3 border-2 transition-colors',
                selectedAmount === amount
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-text border-gray-300 hover:border-primary'
              ]"
            >
              ${{ amount }}
            </button>
          </div>

          <!-- Custom Amount -->
          <div class="flex items-center gap-2 mb-6">
            <span class="text-lg font-bold">$</span>
            <input
              type="number"
              placeholder="Enter other amount"
              class="flex-1 border-2 border-gray-300 px-3 py-2 focus:outline-none focus:border-primary"
              @click="selectedAmount = null"
            />
          </div>

          <!-- Info Text -->
          <p class="text-sm text-gray-600 mb-6 text-center">
            $100 could purchase 50 kg of chlorine to disinfect health facilities, schools or water points.
          </p>

          <!-- Donate Button -->
          <Button to="/donate" variant="primary" size="lg" class="w-full mb-4">
            ❤️ DONATE NOW
          </Button>

          <!-- Payment Methods -->
          <div class="flex items-center justify-center gap-4 text-xs text-gray-600">
            <span>💳</span>
            <span>PayPal</span>
            <span>Apple Pay</span>
            <span>Google Pay</span>
          </div>
          <p class="text-xs text-center text-gray-600 mt-2">🔒 Your donation is processed securely</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  backgroundImage: {
    type: String,
    default: 'https://res.cloudinary.com/enlxs7ct/image/upload/ar_1:1,b_gen_fill,c_pad/e_enhance/r_20/f_auto/q_auto/main-sample.png',
  },
  primaryCTA: {
    type: String,
    default: 'Read More',
  },
  showDonationBox: {
    type: Boolean,
    default: false,
  },
})

const donationType = ref('one-time')
const selectedAmount = ref(100)
const donationAmounts = [75, 100, 168, 550]
</script>
