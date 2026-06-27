<template>
  <section class="safe-donation" aria-labelledby="safe-donation-title">
    <div class="container safe-donation__inner">
      <h2 id="safe-donation-title">Your donation can keep children safe</h2>

      <div class="safe-donation__tabs" role="tablist" aria-label="Donation frequency">
        <button
          type="button"
          :class="{ 'is-active': frequency === 'monthly' }"
          :aria-selected="frequency === 'monthly'"
          role="tab"
          @click="setFrequency('monthly')"
        >
          Monthly
        </button>
        <button
          type="button"
          :class="{ 'is-active': frequency === 'once' }"
          :aria-selected="frequency === 'once'"
          role="tab"
          @click="setFrequency('once')"
        >
          One-Time
        </button>
      </div>

      <div class="safe-donation__amounts" aria-label="Suggested donation amounts">
        <button
          v-for="gift in activeGifts"
          :key="`${frequency}-${gift.amount}`"
          type="button"
          :class="{ 'is-active': !customAmount && selectedAmount === gift.amount }"
          @click="selectAmount(gift.amount)"
        >
          ${{ gift.amount }}
        </button>
      </div>

      <p class="safe-donation__impact">{{ impactText }}</p>

      <label class="safe-donation__custom" for="safe-donation-amount">
        <span aria-hidden="true">$</span>
        <input
          id="safe-donation-amount"
          v-model="customAmount"
          inputmode="numeric"
          min="1"
          pattern="[0-9]*"
          placeholder="Enter other amount"
          type="number"
          @blur="normalizeCustomAmount"
        />
      </label>

      <button class="safe-donation__submit" type="button">
        <span aria-hidden="true">♥</span>
        Donate now
      </button>

      <div class="safe-donation__payments" aria-label="Accepted payment methods">
        <span class="mastercard" aria-label="Mastercard"></span>
        <strong>VISA</strong>
        <strong>PayPal</strong>
        <strong>Apple Pay</strong>
        <strong>G Pay</strong>
      </div>

      <p class="safe-donation__secure">
        <span aria-hidden="true">Lock</span>
        Your donation is processed securely
      </p>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const gifts = {
  monthly: [
    {
      amount: 15,
      impact: '$15 monthly can help keep school supplies available.',
    },
    {
      amount: 30,
      impact: '$30 monthly can help provide steady meal support.',
    },
    {
      amount: 60,
      impact: '$60 monthly can support tutoring and mentoring.',
    },
    {
      amount: 100,
      impact: '$100 monthly can help sustain family outreach.',
    },
  ],
  once: [
    {
      amount: 30,
      impact: '$30 can help provide urgent meals and essentials.',
    },
    {
      amount: 100,
      impact: '$100 can feed four malnourished children for a month.',
    },
    {
      amount: 140,
      impact: '$140 can help provide care, supplies, and family support.',
    },
    {
      amount: 600,
      impact: '$600 can help sustain lifesaving community outreach.',
    },
  ],
}

const frequency = ref('once')
const selectedAmount = ref(100)
const customAmount = ref('')

const activeGifts = computed(() => gifts[frequency.value])
const impactText = computed(() => {
  const gift = activeGifts.value.find((item) => item.amount === selectedAmount.value)

  if (customAmount.value) {
    return 'Your gift can help provide lifesaving relief for children and families.'
  }

  return gift?.impact || 'Your gift can help provide lifesaving relief.'
})

function setFrequency(value) {
  frequency.value = value
  customAmount.value = ''
  selectedAmount.value = value === 'monthly' ? 30 : 100
}

function selectAmount(amount) {
  selectedAmount.value = amount
  customAmount.value = ''
}

function normalizeCustomAmount() {
  const value = Math.max(0, Number(customAmount.value))
  customAmount.value = value ? String(value) : ''
}
</script>

<style scoped>
.safe-donation {
  padding: clamp(2.4rem, 5vw, 4rem) 0;
  background: #ffffff;
  color: #07111f;
}

.safe-donation__inner {
  width: min(790px, calc(100% - 2rem));
  max-width: 790px;
  margin-right: auto;
  margin-left: auto;
  text-align: center;
}

.safe-donation h2 {
  margin: 0 0 0.95rem;
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.safe-donation__tabs,
.safe-donation__amounts {
  display: grid;
  overflow: visible;
}

.safe-donation__tabs {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: min(500px, 100%);
  margin: 0 auto 0.85rem;
  border: 1px solid #a8a8a8;
  border-radius: 3px;
}

.safe-donation__amounts {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-bottom: 0.65rem;
  border: 1px solid #a8a8a8;
  border-radius: 3px;
}

.safe-donation__tabs button,
.safe-donation__amounts button,
.safe-donation__submit {
  min-height: 48px;
  border: 0;
  background: #ffffff;
  color: #303030;
  font: inherit;
  font-weight: 950;
  text-transform: uppercase;
  cursor: pointer;
}

.safe-donation__tabs button + button,
.safe-donation__amounts button + button {
  border-left: 1px solid #a8a8a8;
}

.safe-donation__tabs button {
  position: relative;
}

.safe-donation__tabs button.is-active,
.safe-donation__amounts button.is-active {
  background: #0A3B5F;
  color: #ffffff;
}

.safe-donation__tabs button.is-active::after {
  position: absolute;
  right: 50%;
  bottom: -7px;
  width: 0;
  height: 0;
  border-top: 7px solid #0A3B5F;
  border-right: 7px solid transparent;
  border-left: 7px solid transparent;
  content: "";
  transform: translateX(50%);
}

.safe-donation__impact {
  min-height: 24px;
  margin: 0 0 2.1rem;
  color: #0A3B5F;
  font-size: 0.95rem;
  line-height: 1.45;
}

.safe-donation__custom {
  display: grid;
  grid-template-columns: 40px 1fr;
  align-items: center;
  margin-bottom: 1.25rem;
  border: 1px solid #a8a8a8;
  border-radius: 4px;
  text-align: left;
}

.safe-donation__custom:focus-within {
  border-color: #009ca6;
  box-shadow: 0 0 0 3px rgba(0, 156, 166, 0.16);
}

.safe-donation__custom span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 38px;
  border-right: 1px solid #d1d1d1;
  color: #07111f;
  font-size: 1.25rem;
}

.safe-donation__custom input {
  width: 100%;
  min-height: 38px;
  padding: 0 0.8rem;
  border: 0;
  color: #303030;
  font: inherit;
  font-size: 1.05rem;
  font-weight: 850;
  outline: 0;
}

.safe-donation__custom input::placeholder {
  color: #303030;
  opacity: 1;
}

.safe-donation__submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: min(416px, 100%);
  min-height: 53px;
  border-radius: 5px;
  background: #009ca6;
  color: #ffffff;
  font-size: 1.15rem;
}

.safe-donation__submit:hover {
  background: #00858e;
}

.safe-donation__submit span {
  margin-right: 0.7rem;
  font-size: 1rem;
  line-height: 1;
}

.safe-donation__payments {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  justify-content: center;
  margin-top: 0.85rem;
  color: #777777;
}

.safe-donation__payments strong {
  color: #777777;
  font-size: 0.95rem;
  font-style: italic;
  font-weight: 900;
  line-height: 1;
}

.mastercard {
  position: relative;
  width: 31px;
  height: 18px;
}

.mastercard::before,
.mastercard::after {
  position: absolute;
  top: 1px;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  content: "";
}

.mastercard::before {
  left: 0;
  background: #333333;
}

.mastercard::after {
  right: 0;
  background: rgba(51, 51, 51, 0.38);
}

.safe-donation__secure {
  display: flex;
  gap: 0.45rem;
  align-items: center;
  justify-content: center;
  margin: 0.45rem 0 0;
  color: #303030;
  font-size: 0.9rem;
}

.safe-donation__secure span {
  color: #777777;
  font-size: 0.82rem;
}

@media (max-width: 620px) {
  .safe-donation__amounts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .safe-donation__amounts button:nth-child(3) {
    border-left: 0;
    border-top: 1px solid #a8a8a8;
  }

  .safe-donation__amounts button:nth-child(4) {
    border-top: 1px solid #a8a8a8;
  }
}

@media (max-width: 420px) {
  .safe-donation__tabs,
  .safe-donation__amounts {
    grid-template-columns: 1fr;
  }

  .safe-donation__tabs button + button,
  .safe-donation__amounts button + button {
    border-top: 1px solid #a8a8a8;
    border-left: 0;
  }
}
</style>
