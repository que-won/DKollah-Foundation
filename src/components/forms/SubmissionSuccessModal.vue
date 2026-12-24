<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-[100] grid place-items-center bg-slate-950/50 p-4"
      @click.self="close"
    >
      <section
        aria-describedby="submission-success-message"
        aria-labelledby="submission-success-title"
        aria-modal="true"
        class="w-full max-w-md rounded-2xl bg-white p-7 text-center shadow-2xl sm:p-9"
        role="dialog"
        @keydown.esc.stop.prevent="close"
      >
        <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
          <svg
            aria-hidden="true"
            class="h-9 w-9"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h2 id="submission-success-title" class="mt-5 text-2xl font-extrabold text-slate-900">
          Submission received
        </h2>
        <p id="submission-success-message" class="mt-3 text-sm leading-6 text-slate-600">
          {{ message || 'Thank you. Your submission has been saved.' }}
        </p>
        <button
          ref="closeButton"
          class="mt-7 min-w-32 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
          type="button"
          @click="close"
        >
          Done
        </button>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  message: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['close'])
const closeButton = ref(null)
let previousFocus = null

function close() {
  emit('close')
}

function handleKeydown(event) {
  if (event.key === 'Escape') close()
}

watch(() => props.show, async (isOpen) => {
  if (typeof window === 'undefined') return

  if (isOpen) {
    previousFocus = document.activeElement
    window.addEventListener('keydown', handleKeydown)
    await nextTick()
    closeButton.value?.focus()
    return
  }

  window.removeEventListener('keydown', handleKeydown)
  previousFocus?.focus?.()
  previousFocus = null
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') window.removeEventListener('keydown', handleKeydown)
})
</script>
