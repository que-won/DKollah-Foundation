<template>
  <main class="min-h-screen bg-slate-50 text-slate-900">
    <section v-if="!cmsClient" class="m-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950 sm:m-6">
      Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to use Website Management.
    </section>
    <section v-else-if="authChecked && !user" class="m-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-900 sm:m-6">
      Administrator access is required. <RouterLink class="font-bold underline" to="/admin">Return to sign in</RouterLink>.
    </section>
    <section v-else-if="user" class="grid min-h-screen lg:h-screen lg:grid-cols-[250px_minmax(0,1fr)] lg:overflow-hidden">
      <aside class="flex flex-col bg-[#0A3B5F] px-3 py-4 text-white shadow-xl sm:px-4 lg:sticky lg:top-0 lg:h-screen lg:self-start lg:overflow-y-auto">
        <div class="mb-5 flex items-center gap-3 px-2 py-2">
          <span class="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white shadow-sm">
            <img
              class="h-full w-full object-contain p-1"
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg"
              alt="DKollah Foundation logo"
            >
          </span>
          <div class="min-w-0">
            <p class="truncate text-sm font-extrabold">DKollah Foundation</p>
            <p class="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">Admin workspace</p>
          </div>
        </div>
        <h2 class="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-100">Admin dashboard</h2>
        <nav class="mb-4 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0" aria-label="Dashboard sections">
          <button
            v-for="module in modules"
            :key="module.key"
            class="flex shrink-0 items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-sm font-semibold transition lg:mb-1 lg:w-full lg:py-3"
            :class="activeModule === module.key ? 'bg-white text-[#0A3B5F] shadow-md' : 'text-blue-50 hover:bg-white/10'"
            type="button"
            :aria-current="activeModule === module.key ? 'page' : undefined"
            @click="selectModule(module.key)"
          >
            <span
              class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-black"
              :class="activeModule === module.key ? 'bg-blue-100 text-[#0A3B5F]' : 'bg-white/15 text-white'"
            >
              {{ module.label.charAt(0) }}
            </span>
            <span class="min-w-0 flex-1 truncate">{{ module.label }}</span>
            <svg v-if="activeModule === module.key" class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </button>
        </nav>
        <RouterLink
          class="mt-auto flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20"
          to="/"
        >
          <span>Visit public website</span>
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
          </svg>
        </RouterLink>
      </aside>

      <div class="min-w-0 lg:min-h-0 lg:overflow-y-auto">
        <header class="sticky top-0 z-40 flex min-h-[76px] flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-slate-200/90 bg-white/95 px-4 py-3 shadow-[0_4px_16px_rgba(10,59,95,0.07)] backdrop-blur-md sm:px-6 lg:px-8">
          <div class="flex min-w-0 items-center gap-3">
            <span class="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <img
                class="h-full w-full object-contain p-1"
                src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg"
                alt="DKollah Foundation logo"
              >
            </span>
            <div class="min-w-0">
              <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#168EAD]">DKollah Foundation</p>
              <h1 class="mt-0.5 truncate text-lg font-black tracking-tight text-slate-950 sm:text-xl">{{ activeLabel }}</h1>
            </div>
          </div>
          <div class="ml-auto flex items-center gap-2 sm:gap-3">
            <div class="hidden text-right sm:block">
              <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Administrator</p>
              <p class="max-w-48 truncate text-xs font-semibold text-slate-800">{{ user.email }}</p>
            </div>
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#D8F0FA] text-sm font-black text-[#0A3B5F] ring-1 ring-[#B2E2F5]" :aria-label="`Administrator ${user.email}`">
              {{ user.email?.charAt(0).toUpperCase() || 'A' }}
            </span>
            <button class="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#32B9E8] hover:bg-[#EAF8FD] hover:text-[#0A3B5F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32B9E8]" type="button" @click="signOut">
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M3 4.75A1.75 1.75 0 0 1 4.75 3h5.5A1.75 1.75 0 0 1 12 4.75V6a.75.75 0 0 1-1.5 0V4.75a.25.25 0 0 0-.25-.25h-5.5a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h5.5a.25.25 0 0 0 .25-.25V14a.75.75 0 0 1 1.5 0v1.25A1.75 1.75 0 0 1 10.25 17h-5.5A1.75 1.75 0 0 1 3 15.25V4.75Zm9.47 1.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H8a.75.75 0 0 1 0-1.5h6.19l-1.72-1.72a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
              </svg>
              Sign out
            </button>
          </div>
        </header>

        <main class="min-w-0 space-y-6 p-4 sm:p-6 lg:p-8">
          <AdminAnalytics v-if="activeModule === 'dashboard'" embedded />
          <ContentAdmin v-else-if="activeModule === 'content'" embedded />
          <BannerManager v-else-if="activeModule === 'banners'" />
          <WebsitePreview v-else />
        </main>
      </div>
    </section>
    <p v-else-if="authChecked" class="m-4 rounded-2xl border border-slate-200 bg-white p-5 text-slate-600 sm:m-6">Checking administrator access…</p>
  </main>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import AdminAnalytics from '@/views/AdminAnalytics.vue'
import BannerManager from '@/components/admin/BannerManager.vue'
import ContentAdmin from '@/views/ContentAdmin.vue'
import WebsitePreview from '@/components/admin/WebsitePreview.vue'
import { cmsClient } from '@/lib/cms'

const router = useRouter()
const user = ref(null)
const authChecked = ref(false)
const activeModule = ref('dashboard')
const modules = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'content', label: 'Content & Images' },
  { key: 'banners', label: 'Banner Management' },
  { key: 'preview', label: 'Website Preview' },
]
const activeLabel = computed(() =>
  modules.find((module) => module.key === activeModule.value)?.label || 'Dashboard'
)

function moduleFromRoute() {
  const query = router.currentRoute.value.query
  const requested = query.tab || query.module
  if (requested === 'analytics') return 'dashboard'
  return modules.some((module) => module.key === requested) ? requested : 'dashboard'
}

function selectModule(moduleKey) {
  activeModule.value = moduleKey
  router.replace({
    path: '/admin/analytics',
    query: moduleKey === 'dashboard' ? {} : { tab: moduleKey },
  })
}

watch(
  () => [router.currentRoute.value.query.tab, router.currentRoute.value.query.module],
  () => {
    activeModule.value = moduleFromRoute()
  }
)

onMounted(async () => {
  activeModule.value = moduleFromRoute()
  if (!cmsClient) {
    authChecked.value = true
    return
  }
  try {
    const { data, error } = await cmsClient.auth.getSession()
    if (error) throw error
    if (data.session?.user?.app_metadata?.role === 'admin') {
      user.value = data.session.user
    } else {
      await router.replace('/admin')
    }
  } catch (error) {
    console.error('Unable to verify Website Management access:', error)
    await router.replace('/admin')
  } finally {
    authChecked.value = true
  }
})

async function signOut() {
  const { error } = await cmsClient.auth.signOut()
  if (error) {
    console.error('Unable to sign out:', error)
    return
  }
  user.value = null
  await router.replace('/admin')
}
</script>
