<template>
  <main class="min-h-screen bg-slate-100 py-0 text-slate-900">
    <div class="w-full">
      <header class="mb-7 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-7">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-[0.22em] text-sky-700">DKollah Foundation</p>
          <div class="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 class="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Website management</h1>
            <span class="hidden text-slate-300 sm:inline">/</span>
            <p class="text-sm text-slate-600 sm:text-base">Manage your site structure and pages</p>
          </div>
        </div>
        <div v-if="user" class="ml-auto flex flex-wrap items-center gap-2 sm:gap-3">
          <div class="mr-1 hidden text-right sm:block">
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Administrator</p>
            <p class="max-w-52 truncate text-sm font-semibold text-slate-800">{{ user.email }}</p>
          </div>
          <RouterLink class="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" to="/admin">
            Content studio
          </RouterLink>
          <button class="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" type="button" @click="signOut">
            Sign out
          </button>
        </div>
      </header>

      <section v-if="!cmsClient" class="rounded-xl bg-amber-50 p-5 text-amber-950">
        Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to use Website Management.
      </section>
      <section v-else-if="authChecked && !user" class="rounded-xl bg-rose-50 p-5 text-rose-900">
        Administrator access is required. <RouterLink class="font-bold underline" to="/admin">Return to sign in</RouterLink>.
      </section>
      <section v-else-if="user" class="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside class="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-6">
          <div class="mb-4 rounded-xl bg-[#0A3B5F] px-4 py-4 text-white">
            <p class="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-200">DFoHD Admin</p>
            <p class="mt-1 font-bold">Website workspace</p>
            <p class="mt-1 text-xs text-sky-100/80">Manage the public website</p>
          </div>
          <h2 class="px-2 pb-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">Workspace</h2>
          <RouterLink
            class="mb-2 flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            to="/admin"
          >
            <span>Content Studio</span>
            <svg class="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </RouterLink>
          <nav class="space-y-1" aria-label="Website management modules">
            <button
              v-for="module in modules"
              :key="module.key"
              class="flex w-full items-center justify-between rounded-xl border border-transparent px-3 py-3 text-left text-sm font-bold transition"
              :class="activeModule === module.key ? 'border-sky-100 bg-sky-50 text-[#0A3B5F] shadow-sm' : 'text-slate-700 hover:bg-slate-50'"
              type="button"
              :aria-current="activeModule === module.key ? 'page' : undefined"
              @click="activeModule = module.key"
            >
              {{ module.label }}
              <svg v-if="activeModule === module.key" class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
              </svg>
            </button>
          </nav>
        </aside>

        <div class="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <NavigationManager v-if="activeModule === 'navigation'" />
          <PagesManager v-else-if="activeModule === 'pages'" :admin-user-id="user.id" />
          <MediaLibrary v-else-if="activeModule === 'media'" />
          <WebsitePreview v-else />
        </div>
      </section>
      <p v-else-if="authChecked" class="rounded-xl bg-white p-5 text-slate-600">Checking administrator access…</p>
    </div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import NavigationManager from '@/components/admin/NavigationManager.vue'
import PagesManager from '@/components/admin/PagesManager.vue'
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
  { key: 'media', label: 'Media Library' },
  { key: 'preview', label: 'Website Preview' },
]

onMounted(async () => {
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
