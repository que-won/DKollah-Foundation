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
        <h2 class="section-title text-center mb-16">Donate to Help Families in Crisis</h2>
        <div class="max-w-4xl mx-auto">
          <!-- Tab Navigation -->
          <div class="flex flex-wrap gap-0 mb-8 border-b-2 border-gray-300">
            <button
              @click="activeDonationTab = 'one-time'"
              :class="[
                'px-6 py-4 font-bold uppercase text-sm transition-all',
                activeDonationTab === 'one-time'
                  ? 'bg-white text-text border-b-4 border-primary'
                  : 'bg-gray-100 text-gray-600 border-r border-gray-300 hover:bg-gray-200',
              ]"
            >
              One-Time
            </button>
            <button
              @click="activeDonationTab = 'monthly'"
              :class="[
                'px-6 py-4 font-bold uppercase text-sm transition-all',
                activeDonationTab === 'monthly'
                  ? 'bg-white text-text border-b-4 border-primary'
                  : 'bg-gray-100 text-gray-600 border-r border-gray-300 hover:bg-gray-200',
              ]"
            >
              Monthly
            </button>
            <button
              @click="activeDonationTab = 'mobile-money'"
              :class="[
                'px-6 py-4 font-bold uppercase text-sm transition-all',
                activeDonationTab === 'mobile-money'
                  ? 'bg-white text-text border-b-4 border-primary'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              ]"
            >
              Mobile Money
            </button>
          </div>

          <!-- ONE-TIME Tab -->
          <div v-show="activeDonationTab === 'one-time'" class="space-y-8">
            <!-- Quick Amount Selection -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button
                v-for="amount in [75, 168, 550, 100]"
                :key="amount"
                @click="selectedAmount = amount; selectedDonationType = 'one-time'"
                :class="[
                  'p-4 rounded-lg font-bold text-lg transition-all',
                  selectedAmount === amount && selectedDonationType === 'one-time'
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-900 border-2 border-gray-400 hover:bg-red-600 hover:text-white hover:border-red-600',
                ]"
              >
                ${{ amount }}
              </button>
            </div>

            <!-- Custom Amount -->
            <div class="card p-6 bg-white">
              <div class="flex items-center gap-3">
                <span class="text-2xl font-bold text-gray-600">$</span>
                <input
                  v-model.number="customAmount"
                  type="number"
                  min="1"
                  class="flex-grow px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600"
                  placeholder="Enter other amount"
                />
              </div>
            </div>

            <!-- Impact Text -->
            <p class="text-center text-gray-600 text-sm">
              $100 could purchase 50 kg of chlorine to disinfect health facilities, schools or water points.
            </p>

            <!-- Payment Methods -->
            <div>
              <h3 class="font-bold text-text mb-6">Select Payment Method</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <button
                  v-for="method in paymentMethods"
                  :key="method.id"
                  @click="selectedPaymentMethod = method.id; selectedDonationType = 'one-time'"
                  :class="[
                    'card p-6 transition-all text-center',
                    selectedPaymentMethod === method.id && selectedDonationType === 'one-time'
                      ? 'ring-2 ring-red-600 shadow-lg bg-red-50'
                      : 'hover:shadow-lg',
                  ]"
                >
                  <div class="text-3xl mb-3">{{ method.icon }}</div>
                  <h4 class="font-semibold text-text">{{ method.name }}</h4>
                  <p class="text-xs text-gray-600 mt-1">{{ method.description }}</p>
                </button>
              </div>

              <!-- Donation Button -->
              <Button type="button" variant="primary" size="lg" fullWidth @click="handleDonate('one-time')">
                ❤️ Donate Now
              </Button>

              <!-- Security Note -->
              <div class="flex items-center justify-center gap-2 mt-4 text-xs text-gray-600">
                <span>🔒</span>
                <p>Your donation is processed securely</p>
              </div>

              <!-- Payment Icons -->
              <div class="flex justify-center gap-4 mt-4">
                <span class="text-sm font-semibold">PayPal</span>
                <span class="text-sm font-semibold">Apple Pay</span>
                <span class="text-sm font-semibold">Google Pay</span>
              </div>
            </div>
          </div>

          <!-- MONTHLY Tab -->
          <div v-show="activeDonationTab === 'monthly'" class="space-y-8">
            <!-- Quick Amount Selection -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button
                v-for="amount in [100, 250, 500, 1000]"
                :key="amount"
                @click="selectedAmount = amount; selectedDonationType = 'monthly'"
                :class="[
                  'p-4 rounded-lg font-bold text-lg transition-all',
                  selectedAmount === amount && selectedDonationType === 'monthly'
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-900 border-2 border-gray-400 hover:bg-red-600 hover:text-white hover:border-red-600',
                ]"
              >
                ${{ amount }}/mo
              </button>
            </div>

            <!-- Custom Amount -->
            <div class="card p-6 bg-white">
              <div class="flex items-center gap-3">
                <span class="text-2xl font-bold text-gray-600">$</span>
                <input
                  v-model.number="customAmount"
                  type="number"
                  min="1"
                  class="flex-grow px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600"
                  placeholder="Enter monthly amount"
                />
              </div>
            </div>

            <!-- Impact Text -->
            <p class="text-center text-gray-600 text-sm">
              With just $50/month, you can sponsor a child's education or provide essential medical care to a family in need.
            </p>

            <!-- Payment Methods -->
            <div>
              <h3 class="font-bold text-text mb-6">Select Payment Method</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <button
                  v-for="method in paymentMethods"
                  :key="method.id"
                  @click="selectedPaymentMethod = method.id; selectedDonationType = 'monthly'"
                  :class="[
                    'card p-6 transition-all text-center',
                    selectedPaymentMethod === method.id && selectedDonationType === 'monthly'
                      ? 'ring-2 ring-red-600 shadow-lg bg-red-50'
                      : 'hover:shadow-lg',
                  ]"
                >
                  <div class="text-3xl mb-3">{{ method.icon }}</div>
                  <h4 class="font-semibold text-text">{{ method.name }}</h4>
                  <p class="text-xs text-gray-600 mt-1">{{ method.description }}</p>
                </button>
              </div>

              <!-- Donation Button -->
              <Button type="button" variant="primary" size="lg" fullWidth @click="handleDonate('monthly')">
                ❤️ Set Monthly Donation
              </Button>

              <!-- Security Note -->
              <div class="flex items-center justify-center gap-2 mt-4 text-xs text-gray-600">
                <span>🔒</span>
                <p>Your donation is processed securely</p>
              </div>

              <!-- Payment Icons -->
              <div class="flex justify-center gap-4 mt-4">
                <span class="text-sm font-semibold">PayPal</span>
                <span class="text-sm font-semibold">Apple Pay</span>
                <span class="text-sm font-semibold">Google Pay</span>
              </div>
            </div>
          </div>

          <!-- MOBILE MONEY Tab -->
          <div v-show="activeDonationTab === 'mobile-money'" class="space-y-8">
            <div class="text-center mb-8">
              <h3 class="text-2xl font-bold text-text mb-2">📱 Donate with Mobile Money</h3>
              <p class="text-gray-600">Support DKollah Foundation using your preferred mobile payment service.</p>
            </div>

            <!-- Network Selection -->
            <div>
              <h4 class="font-bold text-text mb-4">Select Network</h4>
              <div class="grid grid-cols-2 gap-4 mb-8">
                <!-- Orange Money -->
                <button
                  @click="mmSelectedNetwork = 'orange'"
                  :class="[
                    'card p-8 transition-all text-center',
                    mmSelectedNetwork === 'orange'
                      ? 'ring-2 ring-orange-500 shadow-lg bg-orange-50'
                      : 'hover:shadow-lg bg-white',
                  ]"
                >
                  <div class="text-5xl mb-3">📱</div>
                  <h5 class="font-bold text-lg text-text">Orange Money</h5>
                  <p class="text-xs text-gray-600 mt-1">Fast & Secure</p>
                </button>

                <!-- MTN Mobile Money -->
                <button
                  @click="mmSelectedNetwork = 'mtn'"
                  :class="[
                    'card p-8 transition-all text-center',
                    mmSelectedNetwork === 'mtn'
                      ? 'ring-2 ring-yellow-500 shadow-lg bg-yellow-50'
                      : 'hover:shadow-lg bg-white',
                  ]"
                >
                  <div class="text-5xl mb-3">📱</div>
                  <h5 class="font-bold text-lg text-text">MTN Mobile Money</h5>
                  <p class="text-xs text-gray-600 mt-1">Fast & Secure</p>
                </button>
              </div>
            </div>

            <!-- Form -->
            <div v-if="mmSelectedNetwork" class="card p-8 bg-white border-2 border-red-600 space-y-6">
              <!-- Donation Amount with Currency -->
              <div>
                <label class="block font-bold text-text mb-3">Donation Amount</label>
                <div class="flex gap-3">
                  <div class="flex-grow flex items-center gap-2">
                    <span class="text-xl font-bold text-gray-600">{{ mmCurrency === 'USD' ? '$' : 'LD$' }}</span>
                    <input
                      v-model.number="mmAmount"
                      type="number"
                      min="1"
                      class="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="Enter amount"
                    />
                  </div>
                  <select
                    v-model="mmCurrency"
                    class="px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 font-semibold"
                  >
                    <option value="USD">USD</option>
                    <option value="LRD">LRD</option>
                  </select>
                </div>
              </div>

              <!-- Phone Number -->
              <div>
                <label class="block font-bold text-text mb-2">Phone Number</label>
                <input
                  v-model="mmPhoneNumber"
                  type="tel"
                  class="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600"
                  :class="{ 'border-red-600 ring-2 ring-red-200': mmPhoneError }"
                  placeholder="+231 77X XXX XXX"
                />
                <p v-if="mmPhoneError" class="text-red-600 text-sm mt-2">{{ mmPhoneError }}</p>
                <p class="text-xs text-gray-500 mt-1">Enter a valid Liberian mobile number</p>
              </div>

              <!-- Optional Name -->
              <div>
                <label class="block font-bold text-text mb-2">Your Name (Optional)</label>
                <input
                  v-model="mmDonorName"
                  type="text"
                  class="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600"
                  placeholder="Your name"
                />
              </div>

              <!-- Donate Button -->
              <Button
                type="button"
                variant="primary"
                size="lg"
                fullWidth
                @click="handleMobileMoneyDonation"
              >
                ❤️ Donate Now
              </Button>
            </div>

            <!-- Empty State -->
            <div v-else class="card p-8 bg-blue-50 text-center">
              <p class="text-gray-600">Please select a network above to continue</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Confirmation Modal -->
    <div
      v-if="showConfirmationModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-lg max-w-md w-full p-8 space-y-6">
        <h3 class="text-2xl font-bold text-text">Confirm Mobile Money Donation</h3>
        <div class="space-y-4 text-gray-700">
          <p>You are about to donate:</p>
          <div class="bg-gray-50 p-4 rounded-lg space-y-3">
            <div class="flex justify-between">
              <span class="font-semibold">Network:</span>
              <span>{{ mmSelectedNetwork === 'orange' ? 'Orange Money' : 'MTN Mobile Money' }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold">Phone:</span>
              <span class="font-mono">{{ mmPhoneNumber }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-semibold">Amount:</span>
              <span>{{ mmCurrency === 'USD' ? '$' : 'LD$' }}{{ mmAmount }} {{ mmCurrency }}</span>
            </div>
          </div>
          <p class="text-sm text-gray-600">
            A payment request will be sent to your mobile phone. Please enter your Mobile Money PIN on your phone to authorize the payment.
          </p>
        </div>
        <div class="flex gap-3">
          <button
            @click="showConfirmationModal = false"
            class="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 font-semibold text-text hover:bg-gray-50"
          >
            Cancel
          </button>
          <Button
            type="button"
            variant="primary"
            fullWidth
            @click="sendPaymentRequest"
          >
            Send Payment Request
          </Button>
        </div>
      </div>
    </div>

    <!-- Processing Modal -->
    <div
      v-if="showProcessingModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg max-w-md w-full p-8 space-y-6 text-center">
        <div class="flex justify-center mb-4">
          <div class="w-16 h-16 border-4 border-red-600 border-t-red-200 rounded-full animate-spin"></div>
        </div>
        <h3 class="text-2xl font-bold text-text">Waiting for Payment...</h3>
        <p class="text-gray-600">
          A payment request has been sent to your phone. Please enter your Mobile Money PIN.
        </p>
      </div>
    </div>

    <!-- Success Modal -->
    <div
      v-if="showSuccessModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-lg max-w-md w-full p-8 space-y-6">
        <div class="text-center">
          <div class="flex justify-center mb-4">
            <div class="text-5xl">✅</div>
          </div>
          <h3 class="text-2xl font-bold text-green-600 mb-2">Donation Successful!</h3>
          <p class="text-gray-600">Thank you for supporting our mission.</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg space-y-3 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600">Transaction ID:</span>
            <span class="font-mono font-semibold">{{ transactionId }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Amount:</span>
            <span class="font-semibold">{{ mmCurrency === 'USD' ? '$' : 'LD$' }}{{ mmAmount }} {{ mmCurrency }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Payment Method:</span>
            <span class="font-semibold">{{ mmSelectedNetwork === 'orange' ? 'Orange Money' : 'MTN Mobile Money' }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Date:</span>
            <span class="font-semibold">{{ new Date().toLocaleDateString() }}</span>
          </div>
        </div>
        <div class="flex gap-3">
          <button
            @click="downloadReceipt"
            class="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 font-semibold text-text hover:bg-gray-50"
          >
            📥 Download Receipt
          </button>
          <button
            @click="closeSuccessModal"
            class="flex-1 px-4 py-3 rounded-lg bg-gray-600 text-white font-semibold hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>

    <!-- Error Modal -->
    <div
      v-if="showErrorModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-lg max-w-md w-full p-8 space-y-6">
        <div class="text-center">
          <div class="flex justify-center mb-4">
            <div class="text-5xl">❌</div>
          </div>
          <h3 class="text-2xl font-bold text-red-600 mb-2">Payment Failed</h3>
        </div>
        <div class="bg-red-50 p-4 rounded-lg">
          <p class="text-red-700 font-semibold mb-3">Possible reasons:</p>
          <ul class="space-y-2 text-sm text-red-600">
            <li>• Incorrect PIN</li>
            <li>• Insufficient balance</li>
            <li>• Payment cancelled</li>
            <li>• Request expired</li>
          </ul>
        </div>
        <div class="flex gap-3">
          <button
            @click="retryPayment"
            class="flex-1 px-4 py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700"
          >
            Try Again
          </button>
          <button
            @click="closeErrorModal"
            class="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 font-semibold text-text hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>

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

// Donation Tab State
const activeDonationTab = ref('one-time')
const selectedDonationType = ref('one-time')
const selectedAmount = ref(75)
const customAmount = ref(0)
const selectedPaymentMethod = ref('stripe')

// Mobile Money State
const mmSelectedNetwork = ref('')
const mmAmount = ref(100)
const mmCurrency = ref('USD')
const mmPhoneNumber = ref('')
const mmDonorName = ref('')
const mmPhoneError = ref('')

// Modal States
const showConfirmationModal = ref(false)
const showProcessingModal = ref(false)
const showSuccessModal = ref(false)
const showErrorModal = ref(false)
const transactionId = ref('')

// Payment Methods
const paymentMethods = [
  { id: 'stripe', name: 'Stripe', icon: '💳', description: 'Credit/Debit Card' },
  { id: 'paypal', name: 'PayPal', icon: '🅿️', description: 'PayPal Account' },
  { id: 'flutterwave', name: 'Flutterwave', icon: '🌊', description: 'African Payment' },
  { id: 'bank', name: 'Bank Transfer', icon: '🏦', description: 'Direct Transfer' },
]

const selectedPaymentMethodName = computed(() => {
  return paymentMethods.find((m) => m.id === selectedPaymentMethod.value)?.name || 'Payment'
})

// Phone Number Validation for Liberian Numbers
const validateLiberianPhone = (phone) => {
  // Liberian phone format: +231 77/76/88 XXXXXXX
  const cleanPhone = phone.replace(/\s/g, '')
  const libPhoneRegex = /^(\+231|0)(77|76|88)\d{7}$/
  
  if (!cleanPhone) {
    return 'Phone number is required'
  }
  if (!libPhoneRegex.test(cleanPhone)) {
    return 'Please enter a valid Liberian mobile number (+231 77/76/88 XXXXXXX)'
  }
  return ''
}

// Handle Mobile Money Donation
const handleMobileMoneyDonation = () => {
  mmPhoneError.value = validateLiberianPhone(mmPhoneNumber.value)
  
  if (mmPhoneError.value) {
    return
  }
  
  if (!mmAmount.value || mmAmount.value <= 0) {
    alert('Please enter a valid donation amount')
    return
  }
  
  showConfirmationModal.value = true
}

// Send Payment Request
const sendPaymentRequest = async () => {
  showConfirmationModal.value = false
  showProcessingModal.value = true
  
  try {
    // Call API to initiate payment
    const result = await initiatePayment({
      network: mmSelectedNetwork.value,
      phoneNumber: mmPhoneNumber.value,
      amount: mmAmount.value,
      currency: mmCurrency.value,
      donorName: mmDonorName.value || 'Anonymous',
    })
    
    // Simulate payment processing with delay
    await new Promise((resolve) => setTimeout(resolve, 3000))
    
    // Check payment status
    const paymentStatus = await checkPaymentStatus(result.requestId)
    
    if (paymentStatus.success) {
      transactionId.value = paymentStatus.transactionId
      showProcessingModal.value = false
      showSuccessModal.value = true
    } else {
      showProcessingModal.value = false
      showErrorModal.value = true
    }
  } catch (error) {
    console.error('Payment error:', error)
    showProcessingModal.value = false
    showErrorModal.value = true
  }
}

// Close Success Modal
const closeSuccessModal = () => {
  showSuccessModal.value = false
  resetMobileMoneyForm()
}

// Close Error Modal
const closeErrorModal = () => {
  showErrorModal.value = false
}

// Retry Payment
const retryPayment = () => {
  showErrorModal.value = false
  showConfirmationModal.value = true
}

// Download Receipt
const downloadReceipt = async () => {
  try {
    await generateReceipt({
      transactionId: transactionId.value,
      amount: mmAmount.value,
      currency: mmCurrency.value,
      network: mmSelectedNetwork.value,
      date: new Date().toISOString(),
    })
    console.log('Receipt downloaded')
  } catch (error) {
    console.error('Error downloading receipt:', error)
  }
}

// Reset Mobile Money Form
const resetMobileMoneyForm = () => {
  mmSelectedNetwork.value = ''
  mmAmount.value = 100
  mmCurrency.value = 'USD'
  mmPhoneNumber.value = ''
  mmDonorName.value = ''
  mmPhoneError.value = ''
}

// ============ API Integration Methods ============
// These are placeholder methods. Replace with actual API calls.

const initiatePayment = async (paymentData) => {
  // In production, make API call to backend
  // const response = await fetch('/api/mobile-money/initiate', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(paymentData),
  // })
  // return await response.json()
  
  // Mock implementation
  console.log('Initiating payment:', paymentData)
  return {
    requestId: `MM-${Date.now()}`,
    status: 'pending',
  }
}

const checkPaymentStatus = async (requestId) => {
  // In production, make API call to backend
  // const response = await fetch(`/api/mobile-money/status/${requestId}`)
  // return await response.json()
  
  // Mock implementation - randomly succeed or fail
  const success = Math.random() > 0.3 // 70% success rate for demo
  console.log('Checking payment status:', requestId, success ? 'SUCCESS' : 'FAILED')
  
  return {
    success,
    transactionId: success ? `TXN-${Date.now()}` : null,
    message: success ? 'Payment completed' : 'Payment failed',
  }
}

const generateReceipt = async (receiptData) => {
  // In production, make API call to backend to generate and download receipt
  // const response = await fetch('/api/receipts/generate', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(receiptData),
  // })
  // const blob = await response.blob()
  // // Trigger browser download
  // const url = window.URL.createObjectURL(blob)
  // const link = document.createElement('a')
  // link.href = url
  // link.download = `receipt-${receiptData.transactionId}.pdf`
  // link.click()
  
  // Mock implementation
  console.log('Generating receipt:', receiptData)
  alert('Receipt generation will be implemented with backend integration')
}

// ============ Other Donation Methods ============

const handleDonate = (type) => {
  alert(
    `${type.toUpperCase()} Donation of $${selectedAmount.value} via ${selectedPaymentMethodName.value}\n\nThis is a placeholder. In production, this would redirect to the payment gateway.`,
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
