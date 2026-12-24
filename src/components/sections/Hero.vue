<template>
  <section
    class="relative min-h-screen flex items-center overflow-hidden pt-20"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- Background Image with Overlay -->
    <div
      v-if="currentSlide.backgroundImage"
      class="absolute inset-0 z-0"
      :style="{ backgroundImage: `url(${currentSlide.backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center right' }"
    ></div>
    <div class="absolute inset-0 bg-black bg-opacity-40 z-1"></div>

    <div v-if="slides && slides.length > 1" class="absolute inset-y-0 left-4 z-20 flex items-center">
      <button
        type="button"
        @click="prevSlide"
        class="rounded-full bg-white/20 p-3 text-white shadow-lg transition hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        <span class="sr-only">Previous slide</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="h-5 w-5">
          <path fill-rule="evenodd" d="M12.293 16.293a1 1 0 0 1-1.414 0L4.586 10l6.293-6.293a1 1 0 1 1 1.414 1.414L7.414 10l4.879 4.879a1 1 0 0 1 0 1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>

    <div v-if="slides && slides.length > 1" class="absolute inset-y-0 right-4 z-20 flex items-center">
      <button
        type="button"
        @click="nextSlide"
        class="rounded-full bg-white/20 p-3 text-white shadow-lg transition hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        <span class="sr-only">Next slide</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="h-5 w-5">
          <path fill-rule="evenodd" d="M7 4.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6A1 1 0 017 16.707L12.293 11 7 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>

    <!-- Content -->
    <div class="container-custom relative w-full">
      <div class="grid md:grid-cols-3 gap-8 items-center">
        <!-- Left Content -->
        <div class="text-white md:col-span-1">
          <h1 class="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {{ currentSlide.title }}
          </h1>
          <p class="text-lg text-gray-100 mb-8 leading-relaxed italic">{{ currentSlide.subtitle }}</p>
          <div class="flex flex-col sm:flex-row gap-4">
            <Button
              v-if="currentSlide.ctaLabel || primaryCTA"
              variant="primary"
              size="lg"
              @click="handleBannerCTA"
            >
              {{ currentSlide.ctaLabel || primaryCTA }}
            </Button>
          </div>
          <div v-if="slides && slides.length > 1" class="mt-6 flex items-center gap-3">
            <!-- <button
              type="button"
              class="rounded-full bg-white/20 px-3 py-2 text-sm text-white transition hover:bg-white/30"
              @click="prevSlide"
            >
              Prev
            </button> -->
            <div class="flex items-center gap-2">
              <button
                v-for="(slide, index) in slides"
                :key="index"
                type="button"
                :class="[
                  'h-3 w-3 rounded-full transition-all',
                  index === currentSlideIndex ? 'bg-white' : 'bg-white/50'
                ]"
                @click="setSlide(index)"
              />
            </div>
            <!-- <button
              type="button"
              class="rounded-full bg-white/20 px-3 py-2 text-sm text-white transition hover:bg-white/30"
              @click="nextSlide"
            >
              Next
            </button> -->
          </div>
        </div>

        <!-- Spacing -->
        <div class="hidden md:block"></div>

        
        <!-- Right Donation CTA Box -->
        <div
          v-if="showDonationBox"
          class="md:col-span-1 h-fit rounded-[0.75rem] border border-blue-900 bg-white px-5 py-7 text-center shadow-2xl sm:px-7 lg:px-8"
        >
          <h3 class="font-poppins text-[16px] font-extrabold uppercase tracking-tight text-gray-950">
             Your donation can change a life. 
          </h3>

          <div class="mt-9 grid grid-cols-2 gap-4">
            <button
              type="button"
              @click="activeDonationTab = 'visa-card'"
              :class="[
                'border border-gray-900 px-3 py-2.5 text-xl font-medium leading-none transition-colors sm:text-[16px]',
                activeDonationTab === 'overview' || activeDonationTab === 'visa-card'
                  ? 'bg-blue-900 text-white'
                  : 'bg-white text-gray-900 hover:bg-blue-50'
              ]"
            >
              Visa Card
            </button>
            <button
              type="button"
              @click="activeDonationTab = 'mobile-money'"
              :class="[
                'border border-gray-900 px-3 py-2.5 text-xl font-medium leading-none transition-colors sm:text-[16px]',
                activeDonationTab === 'overview' || activeDonationTab === 'mobile-money'
                  ? 'bg-blue-900 text-white'
                  : 'bg-white text-gray-900 hover:bg-blue-50'
              ]"
            >
              Mobile Money
            </button>
          </div>

          <div v-if="activeDonationTab === 'overview'" class="mt-8">
            <p class="mx-auto max-w-sm text-[16px] leading-7 text-gray-950">
            Just $1 can help put a smile on a child's face by giving them access to quality education, hope, and a brighter future. Donate today and join us in making the world a better place.
            </p>

            <Button
              variant="primary"
              size="lg"
              class="mx-auto mt-16 !bg-[#34c0f7] !px-10 !py-3 !text-1xl !font-bold hover:!bg-[#34c0f7]"
              @click="handleDonateClick"
            >
              Donate Now
            </Button>

            <p class="mt-8 text-1xl leading-8 text-gray-950">
              Donate via MasterCard, Visa Card, or Mobile Money
            </p>
          </div>

          <div v-else-if="activeDonationTab === 'visa-card'" class="mt-8">
            <div class="mx-auto max-w-sm bg-white text-left">
              <div class="grid grid-cols-3 gap-0">
                <button
                  type="button"
                  @click="visaDonationType = 'one-time'"
                  :class="[
                    'min-h-12 border border-gray-200 px-2 text-xs font-extrabold uppercase transition-colors',
                    visaDonationType === 'one-time'
                      ? 'bg-blue-900 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  ]"
                >
                  One-Time
                </button>
                <button
                  type="button"
                  @click="visaDonationType = 'monthly'"
                  :class="[
                    'min-h-12 border border-gray-200 px-2 text-xs font-extrabold uppercase transition-colors',
                    visaDonationType === 'monthly'
                      ? 'bg-blue-900 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  ]"
                >
                  Monthly
                </button>
                <!-- <button
                  type="button"
                  @click="activeDonationTab = 'mobile-money'"
                  class="min-h-12 border border-gray-200 bg-white px-2 text-xs font-extrabold uppercase text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Mobile Money
                </button> -->
              </div>

              <div class="mt-5 grid grid-cols-2 gap-3">
                <button
                  v-for="amount in currentVisaAmounts"
                  :key="amount"
                  type="button"
                  @click="selectedVisaAmount = amount"
                  :class="[
                    'border py-2 text-sm font-extrabold transition-colors',
                    selectedVisaAmount === amount
                      ? 'border-[#34c0f7] bg-[#34c0f7] text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-[#34c0f7]'
                  ]"
                >
                  ${{ amount }}
                </button>
              </div>

              <div class="mt-3 flex items-center gap-2">
                <span class="text-lg font-bold text-gray-900">$</span>
                <input
                  v-model.number="visaCustomAmount"
                  type="number"
                  min="0"
                  class="min-w-0 flex-1 border border-gray-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none"
                  placeholder="0"
                  @focus="selectedVisaAmount = null"
                />
              </div>

              <p class="mt-4 text-center text-sm leading-5 text-gray-600">
                {{ visaDonationType === 'monthly'
                  ? 'Just $1 can help put a smile on a child face by giving them access to quality education, hope, and a brighter future.'
                  : 'Just $1 can help put a smile on a child face by giving them access to quality education, hope, and a brighter future.'
                }}
              </p>

              <Button
                variant="primary"
                size="lg"
                class="mt-6 w-full !rounded-md !bg-blue-900 !py-3 !font-extrabold hover:!bg-blue-900"
                @click="handleDonateClick"
              >
                Donate Now
              </Button>

              <div class="mt-5 flex items-center justify-center gap-4 text-[11px] text-gray-500">
                <span>PayPal</span>
                <span>Apple Pay</span>
                <span>Google Pay</span>
              </div>
              <p class="mt-2 text-center text-[11px] text-gray-500">
                Your donation is processed securely
              </p>
            </div>
          </div>

          <div v-else class="mt-8 space-y-4 text-left">
            <p class="text-center text-base leading-6 text-gray-950">
              Give securely from your Orange Money or MTN Mobile Money account.
            </p>

            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                @click="mmSelectedNetwork = 'orange'"
                :class="[
                  'border px-3 py-4 text-center transition-all',
                  mmSelectedNetwork === 'orange'
                    ? 'border-orange-500 bg-orange-50 shadow-sm'
                    : 'border-gray-300 bg-white hover:border-orange-500'
                ]"
              >
                <!-- <span class="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded bg-orange-100 text-xs font-bold text-orange-700">
                  OM
                </span> -->
                <span class="block text-sm font-semibold text-text">Orange Money</span>
              </button>
              <button
                type="button"
                @click="mmSelectedNetwork = 'mtn'"
                :class="[
                  'border px-2 py-4 text-center transition-all',
                  mmSelectedNetwork === 'mtn'
                    ? 'border-yellow-900 bg-yellow-50 shadow-sm'
                    : 'border-gray-300 bg-white hover:border-yellow-900'
                ]"
              >
                <!-- <span class="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded bg-yellow-100 text-xs font-bold text-yellow-700">
                  MTN
                </span> -->
                <span class="block text-sm font-semibold text-text">MTN Mobile Money</span>
              </button>
            </div>

            <div>
              <label class="mb-2 block text-sm font-semibold text-text">Amount</label>
              <div class="flex gap-2">
                <input
                  v-model.number="mmAmount"
                  type="number"
                  min="1"
                  class="min-w-0 flex-1 border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
                  placeholder="Amount"
                />
                <select v-model="mmCurrency" class="border border-gray-300 px-2 py-2 focus:border-primary focus:outline-none">
                  <option value="USD">USD</option>
                  <option value="LRD">LRD</option>
                </select>
              </div>
            </div>

            <div>
              <label class="mb-2 block text-sm font-semibold text-text">Project or Programme</label>
              <select
                v-model="mmProject"
                class="w-full border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
              >
                <option
                  v-for="option in projectOptions"
                  :key="option.value"
                  :value="option.value"
                >
                  {{ option.label }}
                </option>
              </select>
            </div>

            <div class="h-4"></div>

            <Button
              variant="primary"
              size="lg"
              class="w-full !rounded-none !bg-blue-900 !py-3 !font-bold hover:!bg-blue-700"
              @click="handleMobileMoneyContinue"
            >
              Continue
            </Button>
          </div>
        </div>

        <div v-if="showReviewModal" class="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-y-auto bg-black bg-opacity-50 p-3 sm:p-4">
          <div class="w-full max-w-xl rounded-xl bg-white p-3 shadow-2xl sm:p-4">
            <div class="flex flex-col gap-2 border-b border-slate-200 pb-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 class="text-lg font-bold text-[#0A3B5F] sm:text-lg">Payment Instructions</h3>
              <button
                type="button"
                @click="showReviewModal = false"
                class="inline-flex items-center justify-center bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                Close
              </button>
            </div>

            <div class="mt-4 space-y-3 text-left">
              <div class="rounded-1xl border border-primary/20 bg-primary/5 p-3 sm:p-4">
                <p class="mb-0 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Amount to Send</p>

                <template v-if="showBothAccounts">
                  <div class="mt-2 flex items-center gap-2">
                    <span class="text-lg font-bold text-primary">{{ mmCurrency === 'USD' ? '$' : 'LD$' }}</span>
                    <input
                      v-model.number="mmAmount"
                      type="number"
                      min="1"
                      class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-bold text-primary shadow-sm focus:border-primary focus:outline-none"
                    />
                    <select v-model="mmCurrency" class="rounded-xl border border-slate-300 bg-white px-2 py-2 text-xs font-semibold text-slate-700 focus:border-primary focus:outline-none">
                      <option value="USD">USD</option>
                      <option value="LRD">LRD</option>
                    </select>
                  </div>
                </template>

                <template v-else>
                  <p class="rounded-1xl bg-white px-2 py-2 text-base font-bold text-primary shadow-sm sm:text-lg">{{ mmCurrency === 'USD' ? '$' : 'LD$' }}{{ mmAmount }} {{ mmCurrency }}</p>
                </template>
              </div>

              <div v-if="showBothAccounts" class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Choose Payment Method</p>
                <div class="grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    @click="mmSelectedNetwork = 'orange'"
                    :class="[
                      'rounded-xl border px-3 py-3 text-left transition-all',
                      mmSelectedNetwork === 'orange'
                        ? 'border-orange-500 bg-orange-50 shadow-sm'
                        : 'border-slate-200 bg-slate-50 hover:border-orange-500'
                    ]"
                  >
                    <span class="block text-xs font-semibold text-slate-900">Orange Money</span>
                  </button>
                  <button
                    type="button"
                    @click="mmSelectedNetwork = 'mtn'"
                    :class="[
                      'rounded-xl border px-3 py-3 text-left transition-all',
                      mmSelectedNetwork === 'mtn'
                        ? 'border-yellow-700 bg-yellow-50 shadow-sm'
                        : 'border-slate-200 bg-slate-50 hover:border-yellow-700'
                    ]"
                  >
                    <span class="block text-xs font-semibold text-slate-900">MTN Mobile Money</span>
                  </button>
                </div>
              </div>

              <div class="grid gap-3 sm:grid-cols-2">
                <template v-if="showBothAccounts">
                  <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                    <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">{{ mmSelectedNetwork === 'orange' ? 'Orange Money Account' : 'MTN Mobile Money Account' }}</p>
                    <p class="rounded-1xl bg-slate-50 px-2 py-2 text-base font-semibold text-slate-900">{{ mmSelectedNetwork === 'orange' ? '0761890474' : '0880880403' }}</p>
                  </div>
                  <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                    <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Selected Project/Programme</p>
                    <p class="rounded-1xl bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-900">{{ selectedProjectLabel }}</p>
                  </div>
                </template>
                <template v-else>
                  <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                    <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">{{ mmSelectedNetwork === 'orange' ? 'Orange Money Account' : 'MTN Mobile Money Account' }}</p>
                    <p class="rounded-1xl bg-slate-50 px-2 py-2 text-base font-semibold text-slate-900">{{ mmSelectedNetwork === 'orange' ? '0761890474' : '0880880403' }}</p>
                  </div>
                  <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                    <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Selected Project/Programme</p>
                    <p class="rounded-1xl bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-900">{{ selectedProjectLabel }}</p>
                  </div>
                </template>
              </div>

              <div v-if="showBothAccounts" class="mt-2">
                <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                  <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Selected Project/Programme</p>
                  <p class="rounded-1xl bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-900">{{ selectedProjectLabel }}</p>
                </div>
              </div>

              <div class="grid gap-3 sm:grid-cols-2">
                <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                  <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Recipient Name</p>
                  <p class="rounded-1xl bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-900">Dkollah Foundation for Hope and Development</p>
                </div>
                <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                  <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Payment Network</p>
                  <p class="rounded-1xl bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-900">{{ mmSelectedNetwork === 'orange' ? 'Orange Money' : 'MTN Mobile Money' }}</p>
                </div>
              </div>

              <div class="rounded-1xl border border-slate-200 bg-white p-2 shadow-sm">
                <p class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#0A3B5F]">Reference Code</p>
                <p class="rounded-1xl bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-900">{{ referenceCode }}</p>
              </div>

              <p class="text-xs leading-5 text-slate-600">Please include the reference code when making the payment to ensure quick processing.</p>
            </div>

            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                @click="showReviewModal = false"
                class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A3B5F] transition hover:bg-slate-50">
                Back
              </button>
              <button
                type="button"
                @click="closePaymentInstructions"
                class="w-full rounded-2xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          </div>
        </div>

        <div v-if="showProcessingModal" class="fixed inset-0 z-[99999] flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div class="w-full max-w-md rounded-lg bg-white p-6 text-center shadow-2xl">
            <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <h3 class="text-xl font-bold text-text">Waiting for Payment...</h3>
            <p class="mt-2 text-sm text-gray-600">A payment request has been sent to your phone. Please enter your Mobile Money PIN.</p>
          </div>
        </div>

        <div v-if="showSuccessModal" class="fixed inset-0 z-[99999] flex items-center justify-center bg-black bg-opacity-50 p-4">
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

        <div v-if="showErrorModal" class="fixed inset-0 z-[99999] flex items-center justify-center bg-black bg-opacity-50 p-4">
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
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Button from '@/components/ui/Button.vue'
import {
  getSiteBannerDefaultImage,
  getSiteBannerImage,
  loadSiteBannerOverrides,
} from '@/services/siteBanners'

const router = useRouter()

const props = defineProps({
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
  bannerKey: {
    type: String,
    default: '',
  },
  primaryCTA: {
    type: String,
    default: 'Read More',
  },
  showDonationBox: {
    type: Boolean,
    default: false,
  },
  onDonateNow: {
    type: Function,
    default: null,
  },
  openReview: {
    type: [Boolean, String],
    default: false,
  },
  initialProject: {
    type: String,
    default: '',
  },
  initialProjectLabel: {
    type: String,
    default: '',
  },
  initialAmount: {
    type: [Number, String],
    default: null,
  },
  initialNetwork: {
    type: String,
    default: '',
  },
  slides: {
    type: Array,
    default: () => [],
  },
})

const currentSlideIndex = ref(0)
const currentSlide = computed(() => {
  const slide = props.slides && props.slides.length > 0
    ? props.slides[currentSlideIndex.value]
    : {
        title: props.title,
        subtitle: props.subtitle,
        backgroundImage: props.backgroundImage,
        ctaLabel: props.primaryCTA,
        to: null,
      }
  const bannerKey = slide.bannerKey || props.bannerKey
  const fallbackImage = getSiteBannerDefaultImage(bannerKey) || slide.backgroundImage
  return {
    ...slide,
    backgroundImage: getSiteBannerImage(bannerKey, fallbackImage),
  }
})

const slides = computed(() => props.slides || [])
const touchStartX = ref(null)
let slideTimer = null
const SLIDE_DELAY = 10000

const stopSlideRotation = () => {
  if (slideTimer !== null) {
    clearTimeout(slideTimer)
    slideTimer = null
  }
}

const restartSlideRotation = () => {
  stopSlideRotation()
  if (slides.value.length > 1) {
    slideTimer = setTimeout(() => {
      currentSlideIndex.value = (currentSlideIndex.value + 1) % slides.value.length
      restartSlideRotation()
    }, SLIDE_DELAY)
  }
}

const setSlide = (index, restart = true) => {
  if (slides.value.length === 0) return

  if (index < 0) {
    currentSlideIndex.value = slides.value.length - 1
  } else if (index >= slides.value.length) {
    currentSlideIndex.value = 0
  } else {
    currentSlideIndex.value = index
  }

  if (restart) restartSlideRotation()
}

const prevSlide = () => setSlide(currentSlideIndex.value - 1)
const nextSlide = () => setSlide(currentSlideIndex.value + 1)

const onTouchStart = (event) => {
  touchStartX.value = event.changedTouches?.[0]?.clientX || null
}

const onTouchEnd = (event) => {
  const touchEndX = event.changedTouches?.[0]?.clientX || 0
  if (touchStartX.value === null) return
  const delta = touchEndX - touchStartX.value
  if (Math.abs(delta) > 50) {
    if (delta < 0) {
      nextSlide()
    } else {
      prevSlide()
    }
  }
  touchStartX.value = null
}

const handleBannerCTA = () => {
  if (currentSlide.value?.to) {
    router.push(currentSlide.value.to)
  } else if (typeof props.onDonateNow === 'function') {
    props.onDonateNow()
  } else {
    goToDonatePage()
  }
}

onMounted(() => {
  restartSlideRotation()
  loadSiteBannerOverrides().catch((error) => {
    console.error('Unable to load public banner images:', error)
  })
})

watch(
  () => slides.value.length,
  (length) => {
    if (length > 1) {
      restartSlideRotation()
    } else {
      stopSlideRotation()
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  stopSlideRotation()
})

const activeDonationTab = ref('overview')
const visaDonationType = ref('one-time')
const selectedVisaAmount = ref(5)
const visaCustomAmount = ref(0)
const oneTimeVisaAmounts = [1, 2, 4, 5]
const monthlyVisaAmounts = [10, 15, 20, 25]
const currentVisaAmounts = computed(() =>
  visaDonationType.value === 'monthly' ? monthlyVisaAmounts : oneTimeVisaAmounts,
)

const projectOptions = [
  { value: 'Guawin Public School Renovation', label: 'Guawin Public School Renovation' },
  { value: 'Education & Capacity Building', label: 'Education & Capacity Building' },
  { value: 'Health Promotion', label: 'Health Promotion' },
  { value: 'Youth Empowerment & Skills Development', label: 'Youth Empowerment & Skills Development' },
  { value: 'Advocacy & Human Rights', label: 'Advocacy & Human Rights' },
  { value: 'community-Development', label: 'Community Development' },
  { value: 'Women & Girls Empowerment', label: 'Women & Girls Empowerment' }
]

const mmSelectedNetwork = ref('orange')
const mmAmount = ref(100)
const mmCurrency = ref('USD')
const mmProject = ref('Guawin Public School Renovation')
const mmEmail = ref('')
const mmEmailError = ref('')
const showReviewModal = ref(false)
const showProcessingModal = ref(false)
const showSuccessModal = ref(false)
const showErrorModal = ref(false)
const transactionId = ref('')
const referenceCode = ref(`REF-${Math.random().toString(36).slice(2, 10).toUpperCase()}`)

const validateEmail = (email) => {
  const emailValue = email.trim()
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailValue) return 'Email is required'
  if (!emailRegex.test(emailValue)) return 'Please enter a valid email address'
  return ''
}

const selectedProjectLabel = computed(() => {
  const option = projectOptions.find((item) => item.value === mmProject.value)
  if (option) return option.label
  if (props.initialProjectLabel) return props.initialProjectLabel
  return 'Selected project'
})

const goToDonatePage = () => {
  router.push('/donate')
}

const handleDonateClick = () => {
  if (typeof onDonateNow === 'function') {
    onDonateNow()
  } else {
    goToDonatePage()
  }
}

const handleMobileMoneyContinue = () => {
  mmEmailError.value = ''

  if (!mmAmount.value || mmAmount.value <= 0) {
    mmEmailError.value = 'Please enter a valid donation amount'
    return
  }

  showReviewModal.value = true
}

const confirmReviewPayment = () => {
  mmEmailError.value = validateEmail(mmEmail.value)

  if (mmEmailError.value) return

  showReviewModal.value = false
  sendPaymentRequest()
}

const sendPaymentRequest = async () => {
  showProcessingModal.value = true
  showErrorModal.value = false
  showSuccessModal.value = false

  try {
    const result = await initiatePayment({
      network: mmSelectedNetwork.value,
      amount: mmAmount.value,
      currency: mmCurrency.value,
      project: mmProject.value,
      email: mmEmail.value,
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
  showBothAccounts.value = false
}

const closeErrorModal = () => {
  showErrorModal.value = false
}

const closePaymentInstructions = () => {
  showReviewModal.value = false
  showBothAccounts.value = false
}

const showBothAccounts = ref(false)

// openReview prop triggers showing the payment instructions modal from parent
watch(
  () => props.openReview,
  (val) => {
    if (val) {
      // prefill project/network/amount if provided
      // this flow is triggered from campaign donate buttons — show both MM numbers
      showBothAccounts.value = true
      mmProject.value = props.initialProject ? String(props.initialProject) : mmProject.value
      mmAmount.value = props.initialAmount ? Number(props.initialAmount) : 10
      mmCurrency.value = 'USD'
      mmSelectedNetwork.value = props.initialNetwork === 'mtn' ? 'mtn' : 'orange'
      showReviewModal.value = true
    }
  },
  { immediate: true }
)

const retryPayment = () => {
  showErrorModal.value = false
  showReviewModal.value = true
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
  mmSelectedNetwork.value = 'orange'
  mmAmount.value = 100
  mmCurrency.value = 'USD'
  mmProject.value = 'Guawin Public School Renovation'
  mmEmail.value = ''
  mmEmailError.value = ''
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
