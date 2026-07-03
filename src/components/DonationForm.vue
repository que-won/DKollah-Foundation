<template>
  <form class="donation-card" aria-labelledby="donation-form-title" @submit.prevent="submitForm">
    <h2 id="donation-form-title">Your donation can keep care moving</h2>

    <div class="donation-tabs" role="tablist" aria-label="Donation frequency">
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

    <div class="amount-grid" aria-label="Suggested donation amounts">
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

    <p class="donation-impact-copy">{{ impactText }}</p>

    <div class="custom-amount">
      <label :for="inputId">Any amount you give will help</label>
      <div class="money-input">
        <span aria-hidden="true">$</span>
        <input
          :id="inputId"
          v-model="customAmount"
          inputmode="numeric"
          min="1"
          pattern="[0-9]*"
          placeholder="Other amount"
          type="number"
          @blur="normalizeCustomAmount"
        />
      </div>
    </div>

    <button class="donation-submit" type="submit">
      Donate ${{ activeAmount }} {{ frequencyLabel }}
    </button>

    <div class="payment-row" aria-label="Accepted payment methods">
      <span>Visa</span>
      <span>Mastercard</span>
      <span>PayPal</span>
      <span>Apple Pay</span>
    </div>

    <p class="secure-row">
      <span aria-hidden="true">Lock</span>
      Your donation is processed securely
    </p>
  </form>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  inputId: {
    type: String,
    default: 'custom-donation-amount',
  },
  initialAmount: {
    type: Number,
    default: null,
  },
  initialFrequency: {
    type: String,
    default: 'monthly',
  },
})

const emit = defineEmits(['submit'])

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
      amount: 25,
      impact: '$25 can help provide learning materials for a child.',
    },
    {
      amount: 50,
      impact: '$50 can help provide meals and essentials.',
    },
    {
      amount: 100,
      impact: '$100 can support school and family care.',
    },
    {
      amount: 250,
      impact: '$250 can help fund a community support day.',
    },
  ],
}

const frequency = ref(props.initialFrequency)
const selectedAmount = ref(props.initialAmount || 30)
const customAmount = ref('')

watch(
  () => props.initialFrequency,
  (newFrequency) => {
    frequency.value = newFrequency || 'monthly'
  },
)

watch(
  () => props.initialAmount,
  (newAmount) => {
    if (newAmount === null || newAmount === undefined) {
      return
    }

    const amount = Number(newAmount)
    if (Number.isFinite(amount) && amount > 0) {
      const matchingGift = gifts[frequency.value].find((item) => item.amount === amount)
      if (matchingGift) {
        selectedAmount.value = amount
        customAmount.value = ''
      } else {
        selectedAmount.value = amount
        customAmount.value = String(amount)
      }
    }
  },
)

const activeGifts = computed(() => gifts[frequency.value])
const activeAmount = computed(() => Number(customAmount.value) || selectedAmount.value)
const frequencyLabel = computed(() => (frequency.value === 'monthly' ? 'monthly' : 'one-time'))
const impactText = computed(() => {
  const gift = activeGifts.value.find((item) => item.amount === selectedAmount.value)

  if (customAmount.value) {
    return 'Any amount you give helps children and families receive practical support.'
  }

  return gift?.impact || 'Your gift helps us respond where support is needed most.'
})

function setFrequency(value) {
  frequency.value = value
  customAmount.value = ''
  selectedAmount.value = value === 'monthly' ? 30 : 50
}

function selectAmount(amount) {
  selectedAmount.value = amount
  customAmount.value = ''
}

function normalizeCustomAmount() {
  const value = Math.max(0, Number(customAmount.value))
  customAmount.value = value ? String(value) : ''
}

function submitForm() {
  emit('submit', {
    amount: activeAmount.value,
    frequency: frequencyLabel.value,
    customAmount: customAmount.value ? Number(customAmount.value) : null,
    selectedAmount: selectedAmount.value,
  })
}
</script>

<style scoped>
.donation-card {
  width: 100%;
  padding: 1.5rem;
  border: 1px solid rgba(29, 29, 31, 0.08);
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.18);
}

.donation-card h2 {
  margin: 0 0 1rem;
  color: #1d1d1f;
  font-size: 1.35rem;
  line-height: 1.2;
}

.donation-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
  padding: 0.3rem;
  border-radius: 8px;
  background: #f1f2eb;
}

.donation-tabs button,
.amount-grid button,
.donation-submit {
  min-height: 48px;
  border: 0;
  border-radius: 6px;
  font: inherit;
  font-weight: 800;
  cursor: pointer;
}

.donation-tabs button {
  background: transparent;
  color: #34423d;
}

.donation-tabs button.is-active {
  background: #ffffff;
  color: #0f332a;
  box-shadow: 0 4px 14px rgba(15, 51, 42, 0.12);
}

.amount-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin: 1rem 0;
}

.amount-grid button {
  border: 2px solid #d9ded2;
  background: #ffffff;
  color: #133d33;
  font-size: 1.15rem;
}

.amount-grid button.is-active {
  border-color: #0A3B5F;
  background: #0A3B5F;
  color: #ffffff;
}

.donation-impact-copy {
  min-height: 56px;
  margin: 0 0 1rem;
  color: #34423d;
  font-weight: 700;
  line-height: 1.45;
}

.custom-amount label {
  display: block;
  margin-bottom: 0.45rem;
  color: #1d1d1f;
  font-size: 0.9rem;
  font-weight: 800;
}

.money-input {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  border: 2px solid #d9ded2;
  border-radius: 6px;
  overflow: hidden;
}

.money-input:focus-within {
  border-color: #34c0f7;
}

.money-input span {
  padding: 0 0.9rem;
  color: #57645f;
  font-weight: 900;
}

.money-input input {
  width: 100%;
  min-height: 50px;
  border: 0;
  color: #1d1d1f;
  font: inherit;
  font-weight: 800;
  outline: 0;
}

.donation-submit {
  width: 100%;
  margin-top: 1rem;
  background: #34c0f7;
  color: #150101;
  text-transform: uppercase;
}

.donation-submit:hover {
  background: #34c0f7;
}

.payment-row,
.secure-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  margin-top: 1rem;
  color: #57645f;
  font-size: 0.84rem;
}

.payment-row span {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 0.55rem;
  border: 1px solid #d9ded2;
  border-radius: 4px;
  background: #ffffff;
  color: #34423d;
  font-weight: 800;
}

.secure-row {
  gap: 0.35rem;
  font-weight: 800;
}

@media (max-width: 560px) {
  .donation-card {
    padding: 1rem;
  }

  .amount-grid {
    grid-template-columns: 1fr;
  }
}
</style>
