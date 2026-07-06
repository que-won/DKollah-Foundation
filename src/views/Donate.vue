<template>
  <main class="donate-page">
    <Hero
      title="Hope Today, Development Tomorrow"
      subtitle="Explore our community empowerment through education, health, youth development and other opportunities"
      backgroundImage="https://res.cloudinary.com/enlxs7ct/image/upload/adorable-african-black-kids.jpg_avmj9i"
      primaryCTA="Read More"
      :showDonationBox="true"
      :onDonateNow="handleHeroDonateNow"
    />

    <section class="donation-form-section" aria-labelledby="donation-form-title">
      <div class="container donate-form-container">
        <h2 id="donation-form-title" class="donation-form-title">Start your donation</h2>
        <DonationForm id="donation-form" input-id="hero-donation-amount" class="donation-form" @submit="handleDonationSubmit" />
      </div>
    </section>

    <div v-if="showDonationModal" class="donation-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="donation-modal-title">
      <div class="donation-modal">
        <button class="donation-modal__close" @click="closeDonationModal" aria-label="Close donation dialog">×</button>
        <h2 id="donation-modal-title" class="donation-modal__title">So close to bringing a smile</h2>
        <div class="donation-modal__progress" aria-hidden="true">
          <span></span>
        </div>
        <p class="donation-modal__summary">
          You&apos;re making a <strong>{{ donationSummary.frequency }}</strong> donation of <strong>US ${{ donationSummary.amount }}</strong>
        </p>

        <template v-if="donationStep === 1">
          <p class="donation-modal__instruction">Enter your personal details</p>
              <div class="donation-modal__grid">
            <div>
              <input v-model="firstName" type="text" placeholder="First name *" />
              <p v-if="personalErrors.firstName" class="field-error">{{ personalErrors.firstName }}</p>
            </div>
            <div>
              <input v-model="lastName" type="text" placeholder="Last name *" />
              <p v-if="personalErrors.lastName" class="field-error">{{ personalErrors.lastName }}</p>
            </div>
            <div>
              <input v-model="email" type="email" placeholder="Email *" />
              <p v-if="personalErrors.email" class="field-error">{{ personalErrors.email }}</p>
            </div>
            <div class="country-select">
              <label>
                Country *
                <select v-model="country">
                  <option value="Liberia">Liberia</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                </select>
              </label>
            </div>
            <div>
              <input v-model="phone" type="tel" placeholder="+231 Mobile" />
              <p v-if="personalErrors.phone" class="field-error">{{ personalErrors.phone }}</p>
            </div>
          </div>

          <p class="donation-modal__disclaimer">
            You confirm that you&apos;re over 18 and agree to receive emails from DKollah Foundation about our work and how you can help. If you provide your phone number, we may also call you. You can opt out anytime.
          </p>

          <div class="donation-modal__payment-methods">
            <button type="button" :class="{ 'is-active': paymentMethod === 'card' }" @click="paymentMethod = 'card'">
              Card
            </button>
            <button type="button" :class="{ 'is-active': paymentMethod === 'paypal' }" @click="paymentMethod = 'paypal'">
              PayPal
            </button>
          </div>

          <button type="button" class="donation-modal__action" @click="startPaymentStep">Continue</button>
        </template>

        <template v-else>
          <p class="donation-modal__instruction">Review your payment details</p>
          <div class="donation-modal__review">
            <p><strong>Donation amount</strong> US ${{ donationSummary.amount }}</p>
            <p><strong>Frequency</strong> {{ donationSummary.frequency }}</p>
            <p><strong>Payment method</strong> {{ donationSummary.method === 'card' ? 'Card' : 'PayPal' }}</p>
          </div>

          <div class="donation-modal__payment-form">
            <label>
              Card number
              <input v-model="cardNumber" type="text" placeholder="1234 5678 9012 3456" />
            </label>
            <div class="donation-modal__split">
              <label>
                Expiration date
                <input v-model="cardExpiry" type="text" placeholder="MM/YY" />
              </label>
              <label>
                Security code
                <input v-model="cardCvc" type="text" placeholder="CVC" />
              </label>
            </div>
          </div>

          <button type="button" class="donation-modal__action donation-modal__action--primary" @click="confirmDonation">
            Donate now
          </button>
        </template>
      </div>
    </div>

    <section class="donation-guide" aria-labelledby="donation-guide-title">
      <div class="container donation-guide__inner">
        <div class="donation-guide__header">
          <div class="donation-guide__rule" aria-hidden="true"></div>
          <h2 id="donation-guide-title">How to Donate</h2>
          <p>
            Follow these simple steps to make a meaningful contribution to our
            work with children, families, and communities.
          </p>
        </div>

        <div class="donation-guide__grid">
          <article class="donation-guide__card">
            <h3>1. Choose an amount</h3>
            <p>
              Select a preset donation amount or enter a custom gift that works
              best for you.
            </p>
          </article>

          <article class="donation-guide__card">
            <h3>2. Pick the frequency</h3>
            <p>
              Decide whether your support is a one-time gift or a recurring
              monthly donation.
            </p>
          </article>

          <article class="donation-guide__card">
            <h3>3. Submit your details</h3>
            <p>
              Provide your contact information securely so we can send donation
              confirmation and updates.
            </p>
          </article>

          <article class="donation-guide__card">
            <h3>4. Complete your donation</h3>
            <p>
              Confirm your payment method and complete the transaction to start
              helping today.
            </p>
            <p class="donation-guide__note">
              Your support helps us create lasting change in communities.
            </p>
          </article>
        </div>
      </div>
    </section>

    <DonationSafeSection />
    <DonationSpendSection />
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import DonationForm from '../components/DonationForm.vue'
import DonationSafeSection from '../components/sections/DonationSafeSection.vue'
import DonationSpendSection from '../components/sections/DonationSpendSection.vue'
import Hero from '../components/sections/Hero.vue'
import { formsService } from '@/services/api/index'

const donationSuccessMessage = ref('')
const showDonationModal = ref(false)
const isSubmittingDonation = ref(false)
const donationStatusMessage = ref('')
const donationStep = ref(1)
const paymentMethod = ref('card')
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const country = ref('Liberia')
const phone = ref('')
const cardNumber = ref('')
const cardExpiry = ref('')
const cardCvc = ref('')
const selectedDonation = ref({
  amount: 0,
  frequency: 'monthly',
  selectedAmount: 0,
  customAmount: null,
})
const personalErrors = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
})

const donationSummary = computed(() => {
  const amount = selectedDonation.value.amount || selectedDonation.value.selectedAmount
  return {
    amount,
    frequency: selectedDonation.value.frequency,
    method: paymentMethod.value,
  }
})

const handleDonationSubmit = (data) => {
  selectedDonation.value = {
    amount: data.amount,
    frequency: data.frequency,
    selectedAmount: data.selectedAmount,
    customAmount: data.customAmount,
  }
  paymentMethod.value = 'card'
  donationStep.value = 1
  personalErrors.value = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  }
  showDonationModal.value = true
}

const handleHeroDonateNow = () => {
  const section = document.getElementById('donation-form')
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' })
  }
}

const validatePersonalDetails = () => {
  const errors = {
    firstName: firstName.value.trim() ? '' : 'First name is required',
    lastName: lastName.value.trim() ? '' : 'Last name is required',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? '' : 'Valid email is required',
    phone: phone.value.trim() ? '' : 'Phone number is required',
  }

  personalErrors.value = errors

  return !errors.firstName && !errors.lastName && !errors.email && !errors.phone
}

const closeDonationModal = () => {
  showDonationModal.value = false
  donationStep.value = 1
}

const startPaymentStep = () => {
  if (!validatePersonalDetails()) {
    return
  }

  donationStep.value = 2
}

const resetDonationFlow = () => {
  paymentMethod.value = 'card'
  firstName.value = ''
  lastName.value = ''
  email.value = ''
  phone.value = ''
  country.value = 'Liberia'
  cardNumber.value = ''
  cardExpiry.value = ''
  cardCvc.value = ''
  donationStep.value = 1
  showDonationModal.value = false
}

const confirmDonation = async () => {
  isSubmittingDonation.value = true
  donationStatusMessage.value = ''

  const response = await formsService.submit({
    type: 'donation',
    name: `${firstName.value} ${lastName.value}`.trim(),
    email: email.value,
    phone: phone.value,
    amount: donationSummary.value.amount,
    currency: 'NGN',
    frequency: donationSummary.value.frequency,
    paymentMethod: donationSummary.value.method,
    gateway: donationSummary.value.method === 'card' ? 'manual' : 'paypal',
    notes: `Donation from ${country.value}`,
    source: window.location.href,
    userAgent: navigator.userAgent,
  })

  if (response.success) {
    donationSuccessMessage.value = `Donation confirmed: $${donationSummary.value.amount} via ${donationSummary.value.method === 'card' ? 'Card' : 'PayPal'} (${donationSummary.value.frequency}).`
    donationStatusMessage.value = response.message || 'Thank you for your donation.'
    closeDonationModal()
  } else {
    donationStatusMessage.value = response.message || 'We could not process your donation right now.'
  }

  isSubmittingDonation.value = false
}
</script>

<style scoped>
.donate-page {
  background: #fffaf5;
  color: #1d1d1f;
}

.donate-need__callout a:hover {
  background: #043255;
}

.donation-guide {
  padding: clamp(2rem, 5vw, 4rem) 0;
  background: #ffffff;
}

.donation-guide__inner {
  width: min(1180px, calc(100% - 2rem));
  max-width: 1180px;
  margin: 0 auto;
}

.donation-guide__header {
  max-width: 760px;
  margin-bottom: 2rem;
}

.donation-guide__rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.75rem;
  background: #34c0f7;
}

.donation-guide h2 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 3vw, 2.75rem);
  font-weight: 900;
  color: #07111f;
}

.donation-guide p {
  margin: 0;
  color: #06111f;
  font-size: 1rem;
  line-height: 1.6;
}

.donation-guide__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.donation-guide__card {
  padding: 1.5rem;
  background: #f8fbff;
  border: 1px solid #e5eff7;
  border-radius: 1rem;
}

.donation-guide__card h3 {
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
  font-weight: 800;
  color: #0f172a;
}

.donation-guide__card p {
  margin: 0;
  color: #2f3d4d;
  line-height: 1.65;
}

.donation-guide__note {
  margin-top: 1rem;
  color: #03435f;
  font-weight: 700;
}

.donation-guide {
  padding: clamp(2rem, 5vw, 4rem) 0;
  background: #ffffff;
}

.donation-guide__inner {
  width: min(1180px, calc(100% - 2rem));
  max-width: 1180px;
  margin: 0 auto;
}

.donation-guide__header {
  max-width: 760px;
  margin-bottom: 2rem;
}

.donation-guide__rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.75rem;
  background: #34c0f7;
}

.donation-guide h2 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 3vw, 2.75rem);
  font-weight: 900;
  color: #07111f;
}

.donation-guide p {
  margin: 0;
  color: #06111f;
  font-size: 1rem;
  line-height: 1.6;
}

.donation-guide__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.donation-guide__card {
  padding: 1.5rem;
  background: #f8fbff;
  border: 1px solid #e5eff7;
  border-radius: 1rem;
}

.donation-guide__card h3 {
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
  font-weight: 800;
  color: #0f172a;
}

.donation-guide__card p {
  margin: 0;
  color: #2f3d4d;
  line-height: 1.65;
}

.donation-guide__note {
  margin-top: 1rem;
  color: #03435f;
  font-weight: 700;
}

.donate-need {
  padding: clamp(2rem, 5vw, 4rem) 0;
  background: #ffffff;
}

.donate-need__inner {
  width: min(1180px, calc(100% - 2rem));
  max-width: 1180px;
  margin-right: auto;
  margin-left: auto;
}

.donate-need__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(360px, 0.95fr);
  gap: clamp(1.6rem, 4vw, 3.2rem);
  align-items: stretch;
}

.donate-need__content {
  align-self: center;
}

.donate-need__rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.55rem;
  background: #34c0f7;
}

.donate-need h2 {
  margin: 0 0 1.2rem;
  color: #07111f;
  font-size: clamp(1.75rem, 4vw, 2.55rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.donate-need p {
  max-width: 760px;
  margin: 0;
  color: #06111f;
  font-size: 1rem;
  line-height: 1.42;
}

.donate-need__callout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 190px;
  gap: 1.25rem;
  align-items: center;
  margin: 1.35rem 0 1.4rem;
  padding: 1.25rem 1.25rem 1.25rem 1.2rem;
  border-top: 1px solid #a9a9a9;
  border-bottom: 1px solid #a9a9a9;
}

.donate-need__callout p {
  max-width: 560px;
  font-size: clamp(1.45rem, 3vw, 2.15rem);
  font-weight: 950;
  line-height: 1.25;
  text-transform: uppercase;
}

.donate-need__callout strong {
  color: #34c0f7;
}

.donate-need__callout a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 47px;
  padding: 0 1.3rem;
  border-radius: 4px;
  background: #009ca6;
  color: #ffffff;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.donation-form-section {
  padding: 3rem 0;
  background: #ffffff;
}

.donate-form-container {
  width: min(1180px, calc(100% - 2rem));
  margin: 0 auto;
}

.donation-form-title {
  margin-bottom: 2rem;
  font-size: clamp(2rem, 3vw, 2.75rem);
  font-weight: 900;
  color: #0f172a;
}

.donation-form {
  width: min(720px, 100%);
  margin: 0 auto;
}

  .field-error {
    margin-top: 0.3rem;
    color: #dc2626;
    font-size: 0.85rem;
    line-height: 1.3;
  }
.donation-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.45);
}

.donation-modal {
  width: min(760px, 100%);
  background: #ffffff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 36px 120px rgba(0, 0, 0, 0.24);
  position: relative;
}

.donation-modal__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  background: transparent;
  color: #111827;
  font-size: 1.75rem;
  cursor: pointer;
}

.donation-modal__title {
  margin: 0;
  padding: 1.75rem 2rem 0;
  text-align: center;
  font-size: 1.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.donation-modal__progress {
  margin: 1rem auto 0;
  width: calc(100% - 4rem);
  height: 10px;
  border-radius: 999px;
  background: #e5e7eb;
}

.donation-modal__progress span {
  display: block;
  width: 60%;
  height: 100%;
  border-radius: 999px;
  background: #ef4444;
}

.donation-modal__summary,
.donation-modal__instruction {
  margin: 1.5rem 2rem 0;
  color: #111827;
  font-size: 1rem;
}

.donation-modal__summary strong {
  color: #ef4444;
}

.donation-modal__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.5rem 2rem 0;
}

.donation-modal__grid input,
.donation-modal__grid select {
  width: 100%;
  min-height: 48px;
  padding: 0.9rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 0.95rem;
}

.country-select {
  grid-column: span 2;
}

.country-select label {
  display: block;
  width: 100%;
  font-weight: 700;
  color: #111827;
}

.country-select select {
  width: 100%;
  margin-top: 0.35rem;
}

.donation-modal__disclaimer {
  margin: 1rem 2rem 0;
  color: #4b5563;
  font-size: 0.9rem;
  line-height: 1.6;
}

.donation-modal__payment-methods {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.5rem 2rem 0;
}

.donation-modal__payment-methods button {
  min-height: 64px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  border-radius: 16px;
  font-weight: 800;
  color: #111827;
  cursor: pointer;
  transition: all 0.2s ease;
}

.donation-modal__payment-methods button.is-active,
.donation-modal__payment-methods button:hover {
  border-color: #ef4444;
  background: #fee2e2;
}

.donation-modal__action {
  width: calc(100% - 4rem);
  margin: 1.5rem 2rem 2rem;
  min-height: 56px;
  border: none;
  border-radius: 14px;
  background: #f3f4f6;
  color: #111827;
  font-weight: 800;
  cursor: pointer;
}

.donation-modal__action--primary {
  background: #ef4444;
  color: #ffffff;
}

.donation-modal__review {
  padding: 1.5rem 2rem 0;
  display: grid;
  gap: 0.75rem;
}

.donation-modal__payment-form {
  padding: 0 2rem 0;
}

.donation-modal__payment-form label {
  display: block;
  margin-bottom: 1rem;
  font-weight: 700;
  color: #111827;
}

.donation-modal__payment-form input {
  width: 100%;
  min-height: 50px;
  padding: 0.8rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  font-size: 0.95rem;
}

.donation-modal__split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

@media (max-width: 900px) {
  .donation-modal__grid,
  .donation-modal__payment-form,
  .donation-modal__review,
  .donation-modal__payment-methods,
  .donation-modal__action {
    width: 100%;
  }

  .donation-modal__grid {
    grid-template-columns: 1fr;
  }

  .country-select {
    grid-column: span 1;
  }

  .donation-modal__split {
    grid-template-columns: 1fr;
  }
}

.donate-need__body .text-red {
  color: #34c0f7;
}

.donate-need__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 900px) {
  .donate-need__grid {
    grid-template-columns: 1fr;
  }

  .donate-need__image {
    min-height: 360px;
    order: -1;
  }

  .donate-need__callout {
    grid-template-columns: 1fr;
    padding-right: 0;
    padding-left: 0;
  }

  .donate-need__callout a {
    width: fit-content;
  }
}

@media (max-width: 560px) {
  .donate-need__image {
    min-height: 280px;
  }
}
</style>
