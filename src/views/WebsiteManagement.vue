<template>
  <main class="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-8">
    <div class="mx-auto max-w-7xl">
      <header class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">DKollah Foundation</p>
          <h1 class="mt-1 text-3xl font-black">Website management</h1>
          <p class="mt-2 text-slate-600">Manage navigation, pages, media, and public previews.</p>
        </div>
        <div class="flex gap-2">
          <RouterLink class="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold" to="/admin">
            Content records
          </RouterLink>
          <button v-if="user" class="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold" type="button" @click="signOut">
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
      <section v-else-if="user" class="space-y-6">
        <nav class="flex flex-wrap gap-2 border-b border-slate-200 pb-4" aria-label="Website management modules">
          <button
            v-for="module in modules"
            :key="module.key"
            class="rounded-lg px-4 py-2 text-sm font-bold"
            :class="activeModule === module.key ? 'bg-[#0f4b6c] text-white' : 'bg-white text-slate-700 hover:bg-sky-50'"
            type="button"
            :aria-current="activeModule === module.key ? 'page' : undefined"
            @click="activeModule = module.key"
          >
            {{ module.label }}
          </button>
        </nav>

        <NavigationManager v-if="activeModule === 'navigation'" />
        <PagesManager v-else-if="activeModule === 'pages'" :admin-user-id="user.id" />
        <MediaLibrary v-else-if="activeModule === 'media'" />
        <WebsitePreview v-else />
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
