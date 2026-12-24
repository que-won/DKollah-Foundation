<template>
  <main class="min-h-screen bg-slate-50 text-slate-900">
    <section v-if="!cmsClient" class="m-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950 sm:m-6">
      Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to use Website Management.
    </section>
    <section v-else-if="authChecked && !user" class="m-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-900 sm:m-6">
      Administrator access is required. <RouterLink class="font-bold underline" to="/admin">Return to sign in</RouterLink>.
    </section>
    <section v-else-if="user" class="grid min-h-screen lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside class="flex flex-col bg-[#1558B0] px-3 py-4 text-white shadow-xl sm:px-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div class="mb-5 flex items-center gap-3 px-2 py-2">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-sm font-black text-[#1558B0] shadow-sm">DK</span>
          <div class="min-w-0">
            <p class="truncate text-sm font-extrabold">DKollah Foundation</p>
            <p class="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">Admin workspace</p>
          </div>
        </div>
        <h2 class="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-100">Website modules</h2>
        <nav class="mb-4 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0" aria-label="Website management modules">
          <button
            v-for="module in modules"
            :key="module.key"
            class="flex shrink-0 items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-sm font-semibold transition lg:mb-1 lg:w-full lg:py-3"
            :class="activeModule === module.key ? 'bg-white text-[#1558B0] shadow-md' : 'text-blue-50 hover:bg-white/10'"
            type="button"
            :aria-current="activeModule === module.key ? 'page' : undefined"
            @click="activeModule = module.key"
          >
            <span
              class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-black"
              :class="activeModule === module.key ? 'bg-blue-100 text-[#1558B0]' : 'bg-white/15 text-white'"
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
          class="mb-2 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20"
          to="/admin/analytics"
        >
          <span>Analytics dashboard</span>
          <span class="text-blue-100" aria-hidden="true">↗</span>
        </RouterLink>
        <RouterLink
          class="mt-2 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20 lg:mt-auto"
          to="/admin"
        >
          <span>Content studio</span>
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
          </svg>
        </RouterLink>
      </aside>

      <div class="min-w-0">
        <header class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-700">DKollah Foundation</p>
            <h1 class="mt-0.5 text-lg font-black tracking-tight text-slate-950 sm:text-xl">Website management</h1>
          </div>
          <div class="ml-auto flex items-center gap-2 sm:gap-3">
            <div class="hidden text-right sm:block">
              <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Administrator</p>
              <p class="max-w-48 truncate text-xs font-semibold text-slate-800">{{ user.email }}</p>
            </div>
            <span class="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-black text-[#1558B0]">
              {{ user.email?.charAt(0).toUpperCase() || 'A' }}
            </span>
            <button class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" type="button" @click="signOut">
              Sign out
            </button>
          </div>
        </header>

        <main class="min-w-0 p-4 sm:p-6 lg:p-8">
          <NavigationManager v-if="activeModule === 'navigation'" />
          <PagesManager v-else-if="activeModule === 'pages'" :admin-user-id="user.id" />
          <BannerManager v-else-if="activeModule === 'banners'" />
          <MediaLibrary v-else-if="activeModule === 'media'" />
          <WebsitePreview v-else />
        </main>
      </div>
    </section>
    <p v-else-if="authChecked" class="m-4 rounded-2xl border border-slate-200 bg-white p-5 text-slate-600 sm:m-6">Checking administrator access…</p>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import NavigationManager from '@/components/admin/NavigationManager.vue'
import PagesManager from '@/components/admin/PagesManager.vue'
import BannerManager from '@/components/admin/BannerManager.vue'
import MediaLibrary from '@/components/admin/MediaLibrary.vue'
import WebsitePreview from '@/components/admin/WebsitePreview.vue'
import { cmsClient } from '@/lib/cms'

const router = useRouter()
const user = ref(null)
const authChecked = ref(false)
const activeModule = ref('navigation')
const modules = [
  { key: 'navigation', label: 'Navigation Management' },
  { key: 'pages', label: 'Pages Management' },
  { key: 'banners', label: 'Banner Management' },
  { key: 'media', label: 'Media Library' },
  { key: 'preview', label: 'Website Preview' },
]

onMounted(async () => {
  if (router.currentRoute.value.query.module === 'banners') {
    activeModule.value = 'banners'
  }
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
