<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-[#062B43]/70 p-4 backdrop-blur-sm"
      @click.self="requestClose"
    >
      <section
        ref="dialog"
        aria-labelledby="admin-login-title"
        aria-modal="true"
        class="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-white/70 bg-white shadow-2xl shadow-slate-950/25"
        role="dialog"
        tabindex="-1"
      >
        <div class="h-1.5 bg-[#32B9E8]" />
        <div class="p-6 sm:p-8">
          <div class="mb-6 flex items-start justify-between gap-4">
            <div>
              <span class="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
                <img
                  class="h-full w-full object-contain p-1"
                  src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg"
                  alt="DKollah Foundation logo"
                >
              </span>
              <p class="mt-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0A3B5F]">
                Administrator portal
              </p>
              <h2 id="admin-login-title" class="mt-1 text-2xl font-black tracking-tight text-slate-950">
                Welcome back
              </h2>
              <p class="mt-2 text-sm leading-6 text-slate-600">
                Sign in with your authorized administrator account.
              </p>
            </div>
            <button
              ref="closeButton"
              class="grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32B9E8] disabled:opacity-50"
              type="button"
              aria-label="Close administrator sign in"
              :disabled="busy"
              @click="requestClose"
            >
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <p
            v-if="!cmsClient"
            class="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-900"
            role="alert"
          >
            Administrator sign-in is unavailable because Supabase is not configured.
          </p>
          <p
            v-if="errorMessage"
            class="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-5 text-rose-800"
            role="alert"
          >
            {{ errorMessage }}
          </p>

          <form class="space-y-4" data-no-enhance="true" @submit.prevent="signIn">
            <label class="block text-sm font-bold text-slate-800">
              Email address
              <input
                ref="emailInput"
                v-model.trim="email"
                class="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#32B9E8] focus:ring-4 focus:ring-[#32B9E8]/15"
                name="email"
                autocomplete="username"
                type="email"
                placeholder="admin@example.org"
                required
              >
            </label>
            <label class="block text-sm font-bold text-slate-800">
              Password
              <span class="relative mt-2 block">
                <input
                  v-model="password"
                  class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-16 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#32B9E8] focus:ring-4 focus:ring-[#32B9E8]/15"
                  name="password"
                  autocomplete="current-password"
                  :type="passwordVisible ? 'text' : 'password'"
                  placeholder="Enter your password"
                  required
                >
                <button
                  class="absolute inset-y-0 right-2 my-auto h-9 rounded-lg px-2 text-xs font-bold text-slate-500 transition hover:bg-slate-100 hover:text-[#0A3B5F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#32B9E8]"
                  type="button"
                  :aria-label="passwordVisible ? 'Hide password' : 'Show password'"
                  @click="passwordVisible = !passwordVisible"
                >
                  {{ passwordVisible ? 'Hide' : 'Show' }}
                </button>
              </span>
            </label>
            <button
              class="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A3B5F] px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#062B43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32B9E8] disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="busy || !cmsClient"
              type="submit"
            >
              <svg v-if="busy" class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              {{ busy ? 'Signing in…' : 'Sign in to dashboard' }}
            </button>
          </form>

          <p class="mt-5 border-t border-slate-100 pt-4 text-center text-xs leading-5 text-slate-500">
            Access is limited to accounts granted the administrator role.
          </p>
        </div>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { cmsClient } from '@/lib/cms'

const emit = defineEmits(['close', 'authenticated'])
const dialog = ref(null)
const closeButton = ref(null)
const emailInput = ref(null)
const email = ref('')
const password = ref('')
const passwordVisible = ref(false)
const busy = ref(false)
const errorMessage = ref('')
let previousFocus
let previousBodyOverflow

function requestClose() {
  if (!busy.value) emit('close')
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    requestClose()
    return
  }

  if (event.key !== 'Tab') return
  const focusable = dialog.value?.querySelectorAll(
    'input:not(:disabled), button:not(:disabled)'
  )
  if (!focusable?.length) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

async function signIn() {
  if (!cmsClient || busy.value) return
  busy.value = true
  errorMessage.value = ''

  try {
    const { data, error } = await cmsClient.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })
    if (error) throw error
    if (data.user?.app_metadata?.role !== 'admin') {
      const { error: signOutError } = await cmsClient.auth.signOut()
      if (signOutError) throw signOutError
      throw new Error('This account does not have the required administrator role.')
    }
    emit('authenticated')
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : String(error)
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  previousFocus = document.activeElement
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  document.body.classList.add('admin-login-open')
  window.addEventListener('keydown', handleKeydown)
  await nextTick()
  emailInput.value?.focus()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = previousBodyOverflow || ''
  document.body.classList.remove('admin-login-open')
  previousFocus?.focus?.()
})
</script>
