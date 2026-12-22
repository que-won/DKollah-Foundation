<template>
  <main class="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-8">
    <div class="mx-auto max-w-7xl">
      <header class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">
            DKollah Foundation
          </p>
          <h1 class="mt-1 text-3xl font-black">
            Content studio
          </h1>
          <p class="mt-2 text-slate-600">
            Manage the published content shown across your website.
          </p>
        </div>
        <button
          v-if="user"
          class="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold hover:bg-slate-50"
          type="button"
          @click="signOut"
        >
          Sign out
        </button>
        <RouterLink
          v-if="user"
          class="rounded-lg bg-[#0f4b6c] px-4 py-2 font-semibold text-white hover:bg-sky-800"
          to="/admin/website"
        >
          Website management
        </RouterLink>
      </header>

      <section
        v-if="!user"
        class="mx-auto max-w-md rounded-2xl bg-white p-7 shadow-sm"
      >
        <h2 class="text-xl font-bold">
          Administrator sign in
        </h2>
        <p class="mt-2 text-sm text-slate-600">
          Use a Supabase account granted the admin role.
        </p>
        <p
          v-if="!cmsClient"
          class="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"
          role="alert"
        >
          Supabase is not configured. Add VITE_SUPABASE_URL and
          VITE_SUPABASE_PUBLISHABLE_KEY to .env.local, then restart the dev
          server.
        </p>
        <form
          class="mt-6 space-y-4"
          data-no-enhance="true"
          @submit.prevent="signIn"
        >
          <label class="block text-sm font-semibold">
            Email
            <input
              v-model.trim="email"
              class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              name="email"
              autocomplete="username"
              type="email"
              required
            >
          </label>
          <label class="block text-sm font-semibold">
            Password
            <input
              v-model="password"
              class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              name="password"
              autocomplete="current-password"
              type="password"
              required
            >
          </label>
          <button
            class="w-full rounded-lg bg-[#0f4b6c] px-4 py-3 font-bold text-white hover:bg-sky-800"
            :disabled="busy || !cmsClient"
            type="submit"
          >
            {{ busy ? 'Signing in…' : 'Sign in' }}
          </button>
        </form>
      </section>

      <section
        v-else
        class="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]"
      >
        <aside class="h-fit rounded-2xl bg-white p-4 shadow-sm">
          <h2 class="px-3 pb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
            Content collections
          </h2>
          <button
            v-for="collection in contentCollections"
            :key="collection.key"
            class="mb-1 flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-semibold"
            :class="selectedCollection === collection.key ? 'bg-sky-50 text-sky-900' : 'text-slate-700 hover:bg-slate-50'"
            type="button"
            @click="selectCollection(collection.key)"
          >
            {{ collection.label }}
          </button>
        </aside>

        <section class="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-2xl font-bold">
                {{ selectedLabel }}
              </h2>
              <p class="mt-1 text-sm text-slate-600">
                Create, edit, publish, or remove content entries.
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
                :disabled="busy"
                type="button"
                @click="importDefaults"
              >
                Import existing site content
              </button>
              <button
                class="rounded-lg bg-[#0f4b6c] px-4 py-2 font-semibold text-white hover:bg-sky-800"
                type="button"
                @click="newItem"
              >
                Add content
              </button>
            </div>
          </div>

          <p
            v-if="notice"
            class="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
          >
            {{ notice }}
          </p>
          <p
            v-if="errorMessage"
            class="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-800"
          >
            {{ errorMessage }}
          </p>

          <div class="grid gap-6 xl:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <p
                v-if="busy"
                class="py-8 text-center text-slate-500"
              >
                Loading content…
              </p>
              <p
                v-else-if="!records.length"
                class="rounded-lg bg-slate-50 p-5 text-sm leading-6 text-slate-600"
              >
                No entries are stored yet. Import the current site content to start managing it here.
              </p>
              <ul
                v-else
                class="space-y-2"
              >
                <li
                  v-for="record in records"
                  :key="record.slug"
                >
                  <button
                    class="w-full rounded-xl border p-3 text-left"
                    :class="draft.slug === record.slug ? 'border-sky-500 bg-sky-50' : 'border-slate-200 hover:border-slate-400'"
                    type="button"
                    @click="editRecord(record)"
                  >
                    <span class="block font-bold">{{ record.title }}</span>
                    <span class="mt-1 block truncate text-xs text-slate-500">{{ record.slug }}</span>
                    <span
                      class="mt-2 inline-flex rounded-full px-2 py-1 text-xs font-bold"
                      :class="record.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'"
                    >
                      {{ record.is_published ? 'Published' : 'Draft' }}
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            <form
              v-if="editing"
              class="space-y-4 border-t border-slate-200 pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0"
              @submit.prevent="saveItem"
            >
              <div class="flex items-center justify-between gap-3">
                <h3 class="text-lg font-bold">
                  {{ isNewItem ? 'New entry' : 'Edit entry' }}
                </h3>
                <button
                  v-if="!isNewItem"
                  class="text-sm font-semibold text-rose-700 hover:underline"
                  type="button"
                  @click="deleteItem"
                >
                  Delete
                </button>
              </div>
              <label class="block text-sm font-semibold">
                Title
                <input
                  v-model.trim="draft.title"
                  class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  required
                >
              </label>
              <label class="block text-sm font-semibold">
                URL slug
                <input
                  v-model.trim="draft.slug"
                  class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  pattern="[a-zA-Z0-9][a-zA-Z0-9_-]*"
                  required
                >
              </label>
              <label class="block text-sm font-semibold">
                Other content fields (JSON)
                <textarea
                  v-model="fieldsJson"
                  class="mt-1 min-h-72 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
                  spellcheck="false"
                  required
                />
                <span class="mt-1 block font-normal text-slate-500">Edit descriptions, images, links, and other fields. Use valid JSON.</span>
              </label>
              <label class="flex items-center gap-2 text-sm font-semibold">
                <input
                  v-model="draft.is_published"
                  type="checkbox"
                >
                Published on the public site
              </label>
              <div class="flex gap-2">
                <button
                  class="rounded-lg bg-[#0f4b6c] px-4 py-2 font-bold text-white hover:bg-sky-800"
                  :disabled="busy"
                  type="submit"
                >
                  {{ busy ? 'Saving…' : 'Save changes' }}
                </button>
                <button
                  class="rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-50"
                  type="button"
                  @click="editing = false"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </section>
      </section>
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { cmsClient, contentCollections, contentService } from '@/lib/cms'
import {
  impactStories,
  newsItems,
  programs,
  projects,
  refreshContentCollection,
} from '@/data/content'

const defaultsByCollection = { programs, projects, news: newsItems, impact_stories: impactStories }
const user = ref(null)
const email = ref('')
const password = ref('')
const selectedCollection = ref('programs')
const records = ref([])
const draft = ref({})
const fieldsJson = ref('{}')
const editing = ref(false)
const isNewItem = ref(false)
const busy = ref(false)
const notice = ref('')
const errorMessage = ref('')
const selectedLabel = computed(
  () => contentCollections.find((collection) => collection.key === selectedCollection.value)?.label
)

function setError(error) {
  errorMessage.value = error instanceof Error ? error.message : String(error)
}

function clearMessages() {
  notice.value = ''
  errorMessage.value = ''
}

function isAdmin(sessionUser) {
  return sessionUser?.app_metadata?.role === 'admin'
}

async function loadRecords() {
  clearMessages()
  busy.value = true
  try {
    records.value = await contentService.list(selectedCollection.value)
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function signIn() {
  clearMessages()
  if (!cmsClient) {
    setError('Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY before signing in.')
    return
  }
  busy.value = true
  try {
    const { data, error } = await cmsClient.auth.signInWithPassword({ email: email.value, password: password.value })
    if (error) throw error
    if (!isAdmin(data.user)) {
      await cmsClient.auth.signOut()
      throw new Error('This account does not have the required administrator role.')
    }
    user.value = data.user
    await loadRecords()
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function signOut() {
  clearMessages()
  try {
    const { error } = await cmsClient.auth.signOut()
    if (error) throw error
    user.value = null
    records.value = []
    editing.value = false
  } catch (error) {
    setError(error)
  }
}

async function selectCollection(collection) {
  selectedCollection.value = collection
  editing.value = false
  await loadRecords()
}

function editRecord(record) {
  const content = { ...(record.content || {}) }
  const id = content.id
  delete content.id
  draft.value = {
    id,
    slug: record.slug,
    title: record.title,
    is_published: record.is_published,
  }
  fieldsJson.value = JSON.stringify(content, null, 2)
  isNewItem.value = false
  editing.value = true
  clearMessages()
}

function newItem() {
  draft.value = { slug: '', title: '', is_published: false }
  fieldsJson.value = '{}'
  isNewItem.value = true
  editing.value = true
  clearMessages()
}

async function saveItem() {
  clearMessages()
  let content
  try {
    content = JSON.parse(fieldsJson.value)
    if (!content || Array.isArray(content) || typeof content !== 'object') {
      throw new Error('Content fields must be a JSON object.')
    }
  } catch (error) {
    setError(error)
    return
  }

  busy.value = true
  try {
    await contentService.save(
      selectedCollection.value,
      { ...content, id: draft.value.id ?? draft.value.slug, slug: draft.value.slug, title: draft.value.title },
      draft.value.is_published
    )
    await loadRecords()
    await refreshContentCollection(selectedCollection.value)
    notice.value = 'Content saved.'
    editing.value = false
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function deleteItem() {
  if (!window.confirm(`Delete “${draft.value.title}”? This cannot be undone.`)) return
  clearMessages()
  busy.value = true
  try {
    await contentService.remove(selectedCollection.value, draft.value.slug)
    await loadRecords()
    await refreshContentCollection(selectedCollection.value)
    editing.value = false
    notice.value = 'Content deleted.'
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function importDefaults() {
  clearMessages()
  busy.value = true
  try {
    const defaults = defaultsByCollection[selectedCollection.value]
    for (const item of defaults) {
      await contentService.save(selectedCollection.value, item, true)
    }
    await loadRecords()
    await refreshContentCollection(selectedCollection.value)
    notice.value = `${defaults.length} existing site entries imported.`
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  if (!cmsClient) return
  const { data, error } = await cmsClient.auth.getSession()
  if (error) {
    setError(error)
    return
  }
  if (isAdmin(data.session?.user)) {
    user.value = data.session.user
    await loadRecords()
  }
})
</script>
