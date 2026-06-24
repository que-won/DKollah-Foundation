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
          <div class="flex flex-wrap gap-2 mb-6">
            <button
              @click="activeDonationTab = 'one-time'"
              :class="[
                'flex-1 min-w-[90px] font-bold py-2 px-3 text-sm transition-colors rounded',
                activeDonationTab === 'one-time'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              ]"
            >
              ONE-TIME
            </button>
            <button
              @click="activeDonationTab = 'monthly'"
              :class="[
                'flex-1 min-w-[90px] font-bold py-2 px-3 text-sm transition-colors rounded',
                activeDonationTab === 'monthly'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              ]"
            >
              MONTHLY
            </button>
            <button
              @click="activeDonationTab = 'mobile-money'"
              :class="[
                'flex-1 min-w-[110px] font-bold py-2 px-3 text-sm transition-colors rounded',
                activeDonationTab === 'mobile-money'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              ]"
            >
              MOBILE MONEY
            </button>
          </div>

          <div v-if="activeDonationTab !== 'mobile-money'" class="space-y-4">
            <!-- Amount Buttons -->
            <div class="grid grid-cols-2 gap-3">
              <button
                v-for="amount in currentDonationAmounts"
                :key="amount"
                @click="selectedAmount = amount"
                :class="[
                  'font-bold py-2 px-3 border-2 transition-colors rounded',
                  selectedAmount === amount
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-text border-gray-300 hover:border-primary'
                ]"
              >
                ${{ amount }}
              </button>
            </div>

            <!-- Custom Amount -->
            <div class="flex items-center gap-2">
              <span class="text-lg font-bold">$</span>
              <input
                v-model.number="customAmount"
                type="number"
                placeholder="Enter other amount"
                class="flex-1 border-2 border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-primary"
                @focus="selectedAmount = null"
              />
            </div>

            <!-- Info Text -->
            <p class="text-sm text-gray-600 text-center">
              {{ activeDonationTab === 'monthly'
                ? 'A recurring gift helps us plan sustainable support for families and communities.'
                : '$100 could purchase 50 kg of chlorine to disinfect health facilities, schools or water points.'
              }}
            </p>

            <!-- Donate Button -->
            <Button variant="primary" size="lg" class="w-full mb-4" @click="goToDonatePage">
              ❤️ DONATE NOW
            </Button>
          </div>

          <div v-else class="space-y-4">
            <div class="grid grid-cols-2 gap-3">
              <button
                @click="mmSelectedNetwork = 'orange'"
                :class="[
                  'p-4 rounded-lg border-2 text-center transition-all',
                  mmSelectedNetwork === 'orange'
                    ? 'border-orange-500 bg-orange-50 shadow-sm'
                    : 'border-gray-300 bg-white hover:border-orange-500'
                ]"
              >
                <div class="text-2xl mb-2">📱</div>
                <div class="font-semibold text-text">Orange Money</div>
              </button>
              <button
                @click="mmSelectedNetwork = 'mtn'"
                :class="[
                  'p-4 rounded-lg border-2 text-center transition-all',
                  mmSelectedNetwork === 'mtn'
                    ? 'border-yellow-500 bg-yellow-50 shadow-sm'
                    : 'border-gray-300 bg-white hover:border-yellow-500'
                ]"
              >
                <div class="text-2xl mb-2">📱</div>
                <div class="font-semibold text-text">MTN Mobile Money</div>
              </button>
            </div>

            <div class="space-y-3">
              <div>
                <label class="block text-sm font-semibold text-text mb-2">Phone Number</label>
                <input
                  v-model="mmPhoneNumber"
                  type="tel"
                  placeholder="+231 77X XXX XXX"
                  class="w-full border-2 border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-primary"
                />
                <p v-if="mmPhoneError" class="text-xs text-red-600 mt-1">{{ mmPhoneError }}</p>
              </div>

              <div>
                <label class="block text-sm font-semibold text-text mb-2">Amount</label>
                <div class="flex gap-2">
                  <input
                    v-model.number="mmAmount"
                    type="number"
                    min="1"
                    class="flex-1 border-2 border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-primary"
                    placeholder="Amount"
                  />
                  <select v-model="mmCurrency" class="border-2 border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-primary">
                    <option value="USD">USD</option>
                    <option value="LRD">LRD</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-semibold text-text mb-2">Your Name (Optional)</label>
                <input
                  v-model="mmDonorName"
                  type="text"
                  placeholder="Your name"
                  class="w-full border-2 border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-primary"
                />
              </div>

              <Button variant="primary" size="lg" class="w-full" @click="handleMobileMoneyDonation">
                ❤️ DONATE NOW
              </Button>
            </div>
          </div>

          <!-- Payment Methods -->
          <div class="flex items-center justify-center gap-4 text-xs text-gray-600 mt-6">
            <span>💳</span>
            <span>PayPal</span>
            <span>Apple Pay</span>
            <span>Google Pay</span>
          </div>
          <p class="text-xs text-center text-gray-600 mt-2">🔒 Your donation is processed securely</p>
        </div>

        <div v-if="showConfirmationModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
            <h3 class="text-xl font-bold text-text mb-4">Confirm Mobile Money Donation</h3>
            <div class="space-y-3 text-sm text-gray-700">
              <p>You are about to donate:</p>
              <div class="rounded bg-gray-50 p-3 space-y-2">
                <div class="flex justify-between"><span class="font-semibold">Network:</span><span>{{ mmSelectedNetwork === 'orange' ? 'Orange Money' : 'MTN Mobile Money' }}</span></div>
                <div class="flex justify-between"><span class="font-semibold">Phone:</span><span>{{ mmPhoneNumber }}</span></div>
                <div class="flex justify-between"><span class="font-semibold">Amount:</span><span>{{ mmCurrency === 'USD' ? '$' : 'LD$' }}{{ mmAmount }} {{ mmCurrency }}</span></div>
              </div>
              <p class="text-xs text-gray-600">A payment request will be sent to your mobile phone. Please enter your Mobile Money PIN to authorize the payment.</p>
            </div>
            <div class="mt-6 flex gap-3">
              <button @click="showConfirmationModal = false" class="flex-1 rounded border-2 border-gray-300 px-4 py-2 font-semibold text-text hover:bg-gray-50">Cancel</button>
              <Button variant="primary" class="flex-1" @click="sendPaymentRequest">Send Payment Request</Button>
            </div>
          </div>
        </div>

        <div v-if="showProcessingModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div class="w-full max-w-md rounded-lg bg-white p-6 text-center shadow-2xl">
            <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <h3 class="text-xl font-bold text-text">Waiting for Payment...</h3>
            <p class="mt-2 text-sm text-gray-600">A payment request has been sent to your phone. Please enter your Mobile Money PIN.</p>
          </div>
        </div>

        <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
            <div class="text-center">
              <div class="mb-3 text-4xl">✅</div>
              <h3 class="text-xl font-bold text-green-600">Donation Successful!</h3>
              <p class="mt-2 text-sm text-gray-600">Thank you for supporting our mission.</p>
            </div>
            <div class="mt-4 rounded bg-gray-50 p-3 text-sm space-y-2">
              <div class="flex justify-between"><span class="text-gray-600">Transaction ID:</span><span class="font-semibold">{{ transactionId }}</span></div>
              <div class="flex justify-between"><span class="text-gray-600">Amount:</span><span class="font-semibold">{{ mmCurrency === 'USD' ? '$' : 'LD$' }}{{ mmAmount }} {{ mmCurrency }}</span></div>
              <div class="flex justify-between"><span class="text-gray-600">Payment Method:</span><span class="font-semibold">{{ mmSelectedNetwork === 'orange' ? 'Orange Money' : 'MTN Mobile Money' }}</span></div>
              <div class="flex justify-between"><span class="text-gray-600">Date:</span><span class="font-semibold">{{ new Date().toLocaleDateString() }}</span></div>
            </div>
            <div class="mt-6 flex gap-3">
              <button @click="downloadReceipt" class="flex-1 rounded border-2 border-gray-300 px-4 py-2 font-semibold text-text hover:bg-gray-50">Download Receipt</button>
              <button @click="closeSuccessModal" class="flex-1 rounded bg-gray-700 px-4 py-2 font-semibold text-white hover:bg-gray-800">Close</button>
            </div>
          </div>
        </div>

        <div v-if="showErrorModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
            <div class="text-center">
              <div class="mb-3 text-4xl">❌</div>
              <h3 class="text-xl font-bold text-red-600">Payment Failed</h3>
            </div>
            <div class="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">
              <p class="font-semibold mb-2">Possible reasons:</p>
              <ul class="list-disc pl-5 space-y-1">
                <li>Incorrect PIN</li>
                <li>Insufficient balance</li>
                <li>Payment cancelled</li>
                <li>Request expired</li>
              </ul>
            </div>
            <div class="mt-6 flex gap-3">
              <button @click="retryPayment" class="flex-1 rounded bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700">Try Again</button>
              <button @click="closeErrorModal" class="flex-1 rounded border-2 border-gray-300 px-4 py-2 font-semibold text-text hover:bg-gray-50">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from '@/components/ui/Button.vue'

const router = useRouter()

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

const activeDonationTab = ref('one-time')
const selectedAmount = ref(100)
const customAmount = ref(0)
const oneTimeAmounts = [75, 100, 168, 550]
const monthlyAmounts = [100, 250, 500, 1000]
const currentDonationAmounts = computed(() => activeDonationTab.value === 'monthly' ? monthlyAmounts : oneTimeAmounts)

const mmSelectedNetwork = ref('')
const mmPhoneNumber = ref('')
const mmPhoneError = ref('')
const mmAmount = ref(100)
const mmCurrency = ref('USD')
const mmDonorName = ref('')
const showConfirmationModal = ref(false)
const showProcessingModal = ref(false)
const showSuccessModal = ref(false)
const showErrorModal = ref(false)
const transactionId = ref('')

const validateLiberianPhone = (phone) => {
  const cleanPhone = phone.replace(/\s/g, '')
  const libPhoneRegex = /^(\+231|0)(77|76|88)\d{7}$/

  if (!cleanPhone) return 'Phone number is required'
  if (!libPhoneRegex.test(cleanPhone)) return 'Please enter a valid Liberian mobile number (+231 77/76/88 XXXXXXX)'
  return ''
}

const goToDonatePage = () => {
  router.push('/donate')
}

const handleMobileMoneyDonation = () => {
  mmPhoneError.value = validateLiberianPhone(mmPhoneNumber.value)

  if (mmPhoneError.value) return
  if (!mmAmount.value || mmAmount.value <= 0) {
    mmPhoneError.value = 'Please enter a valid donation amount'
    return
  }

  showConfirmationModal.value = true
}

const sendPaymentRequest = async () => {
  showConfirmationModal.value = false
  showProcessingModal.value = true

  try {
    const result = await initiatePayment({
      network: mmSelectedNetwork.value,
      phoneNumber: mmPhoneNumber.value,
      amount: mmAmount.value,
      currency: mmCurrency.value,
      donorName: mmDonorName.value || 'Anonymous',
    })

    await new Promise((resolve) => setTimeout(resolve, 2500))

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
    console.error('Mobile payment error', error)
    showProcessingModal.value = false
    showErrorModal.value = true
  }
}

const closeSuccessModal = () => {
  showSuccessModal.value = false
  resetMobileMoneyForm()
}

const closeErrorModal = () => {
  showErrorModal.value = false
}

const retryPayment = () => {
  showErrorModal.value = false
  showConfirmationModal.value = true
}

const downloadReceipt = async () => {
  try {
    await generateReceipt({
      transactionId: transactionId.value,
      amount: mmAmount.value,
      currency: mmCurrency.value,
      network: mmSelectedNetwork.value,
      date: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Receipt error', error)
  }
}

const resetMobileMoneyForm = () => {
  mmSelectedNetwork.value = ''
  mmPhoneNumber.value = ''
  mmPhoneError.value = ''
  mmAmount.value = 100
  mmCurrency.value = 'USD'
  mmDonorName.value = ''
}

const initiatePayment = async (paymentData) => {
  console.log('Initiating mobile payment', paymentData)
  return { requestId: `MM-${Date.now()}` }
}

const checkPaymentStatus = async (requestId) => {
  const success = Math.random() > 0.3
  return {
    success,
    transactionId: success ? `TXN-${Date.now()}` : null,
  }
}

const generateReceipt = async (receiptData) => {
  console.log('Generating receipt', receiptData)
  alert('Receipt generation will be connected to your backend service.')
}
</script>
