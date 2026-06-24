<template>
  <div>
    <!-- Breadcrumb -->
    <Breadcrumb :items="[{ label: 'Donate', to: undefined }]" />

    <!-- Hero -->
    <Hero
      title="Make a Donation"
      subtitle="Your generosity directly impacts the lives of thousands in communities we serve"
    />

    <!-- Why Donate -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Why Your Donation Matters</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-8">
            <div class="text-3xl mb-4">💎</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Transparency</h3>
            <p class="text-gray-600">100% transparency. Know exactly how your donation is used in our programs and initiatives.</p>
          </div>
          <div class="card p-8">
            <div class="text-3xl mb-4">🎯</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Impact</h3>
            <p class="text-gray-600">Direct impact. Your donation supports education, healthcare, and empowerment programs.</p>
          </div>
          <div class="card p-8">
            <div class="text-3xl mb-4">📊</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Accountability</h3>
            <p class="text-gray-600">Regular reports. We share detailed impact reports and program outcomes with all donors.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Donation Options -->
    <section class="py-20 bg-gray">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Select Your Donation Amount</h2>
        <div class="max-w-2xl mx-auto">
          <!-- Quick Amount Selection -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <button
              v-for="amount in [10, 25, 50, 100]"
              :key="amount"
              @click="selectedAmount = amount"
              :class="[
                'p-4 rounded-lg font-semibold transition-all',
                selectedAmount === amount
                  ? 'bg-primary text-white'
                  : 'bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white',
              ]"
            >
              ${{ amount }}
            </button>
          </div>

          <!-- Custom Amount -->
          <div class="card p-8 mb-8">
            <label class="block text-sm font-medium text-text mb-3">Custom Amount</label>
            <div class="flex gap-4">
              <div class="relative flex-grow">
                <span class="absolute left-4 top-3 text-gray-600">$</span>
                <input
                  v-model.number="customAmount"
                  type="number"
                  min="1"
                  class="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter custom amount"
                />
              </div>
              <button
                @click="selectedAmount = customAmount"
                class="btn btn-secondary whitespace-nowrap"
              >
                Select
              </button>
            </div>
          </div>

          <!-- Selected Amount Display -->
          <div class="card p-8 mb-8 text-center bg-blue-50 border-2 border-secondary">
            <p class="text-gray-600 mb-2">Your Donation</p>
            <p class="font-poppins text-4xl font-bold text-primary mb-4">${{ selectedAmount }}</p>
            <p class="text-sm text-gray-600">This amount will be used to support our programs</p>
          </div>

          <!-- Payment Methods -->
          <div>
            <h3 class="font-poppins font-bold text-lg mb-6">Select Payment Method</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <button
                v-for="method in paymentMethods"
                :key="method.id"
                @click="selectedPaymentMethod = method.id"
                :class="[
                  'card p-6 transition-all text-center',
                  selectedPaymentMethod === method.id
                    ? 'ring-2 ring-primary shadow-lg'
                    : 'hover:shadow-lg',
                ]"
              >
                <div class="text-3xl mb-3">{{ method.icon }}</div>
                <h4 class="font-semibold text-text">{{ method.name }}</h4>
                <p class="text-xs text-gray-600 mt-1">{{ method.description }}</p>
              </button>
            </div>

            <!-- Donation Button -->
            <Button type="button" variant="primary" size="lg" fullWidth @click="handleDonate">
              Proceed to {{ selectedPaymentMethodName }} Payment
            </Button>

            <!-- Note -->
            <p class="text-xs text-gray-600 text-center mt-4">
              Your donation is secure and encrypted. We support multiple payment methods for your convenience.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 bg-white">
      <div class="container-custom max-w-2xl">
        <h2 class="section-title text-center mb-16">Frequently Asked Questions</h2>
        <div class="space-y-4">
          <details class="card p-6 cursor-pointer">
            <summary class="font-semibold text-text flex justify-between items-center">
              Is my donation tax-deductible?
              <span>+</span>
            </summary>
            <p class="text-gray-600 mt-4">
              Yes! DKollah Foundation is a registered nonprofit organization. Donations are tax-deductible to the extent allowed by law. You'll receive a donation receipt for your records.
            </p>
          </details>

          <details class="card p-6 cursor-pointer">
            <summary class="font-semibold text-text flex justify-between items-center">
              How is my donation used?
              <span>+</span>
            </summary>
            <p class="text-gray-600 mt-4">
              Your donation goes directly to our programs: education initiatives, healthcare services, women empowerment, and community development. We maintain a 90% program-to-overhead ratio.
            </p>
          </details>

          <details class="card p-6 cursor-pointer">
            <summary class="font-semibold text-text flex justify-between items-center">
              Can I set up a recurring donation?
              <span>+</span>
            </summary>
            <p class="text-gray-600 mt-4">
              Absolutely! Monthly recurring donations provide sustainable funding for our programs. Contact us to set up your preferred frequency and amount.
            </p>
          </details>

          <details class="card p-6 cursor-pointer">
            <summary class="font-semibold text-text flex justify-between items-center">
              Do you accept donations in other currencies?
              <span>+</span>
            </summary>
            <p class="text-gray-600 mt-4">
              Yes! We accept international donations through various payment gateways. Currency conversion will be handled automatically based on current exchange rates.
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Every Donation Makes a Difference"
      subtitle="No amount is too small. Your support enables us to continue our mission."
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import Button from '@/components/ui/Button.vue'

const selectedAmount = ref(25)
const customAmount = ref(0)
const selectedPaymentMethod = ref('stripe')

const paymentMethods = [
  { id: 'stripe', name: 'Stripe', icon: '💳', description: 'Credit/Debit Card' },
  { id: 'paypal', name: 'PayPal', icon: '🅿️', description: 'PayPal Account' },
  { id: 'flutterwave', name: 'Flutterwave', icon: '🌊', description: 'African Payment' },
  { id: 'bank', name: 'Bank Transfer', icon: '🏦', description: 'Direct Transfer' },
  { id: 'mobile', name: 'Mobile Money', icon: '📱', description: 'MTN/Orange Money' },
  { id: 'crypto', name: 'Cryptocurrency', icon: '₿', description: 'Bitcoin/Ethereum' },
]

const selectedPaymentMethodName = computed(() => {
  return paymentMethods.find((m) => m.id === selectedPaymentMethod.value)?.name || 'Payment'
})

const handleDonate = () => {
  alert(
    `Donation of $${selectedAmount.value} via ${selectedPaymentMethodName.value}\n\nThis is a placeholder. In production, this would redirect to the payment gateway.`,
  )
  // In production, this would redirect to the appropriate payment gateway
}
</script>

<style scoped>
details summary::-webkit-details-marker {
  display: none;
}

details summary span {
  transition: transform 0.3s ease;
}

details[open] summary span {
  transform: rotate(45deg);
}
</style>
