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
          <RouterLink
            class="mt-4 block rounded-lg border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            to="/admin/website"
          >
            Website pages &amp; navigation
          </RouterLink>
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

          <div class="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <input
              v-model.trim="search"
              class="rounded-lg border border-slate-300 px-3 py-2"
              type="search"
              placeholder="Search title or slug"
              aria-label="Search content"
            >
            <select v-model="publicationFilter" class="rounded-lg border border-slate-300 px-3 py-2" aria-label="Filter by publication status">
              <option value="all">All publication statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
            <select
              v-if="hasWorkflowStatus"
              v-model="workflowFilter"
              class="rounded-lg border border-slate-300 px-3 py-2"
              aria-label="Filter by project status"
            >
              <option value="all">All {{ workflowStatusLabel.toLowerCase() }} values</option>
              <option v-for="status in workflowStatuses" :key="status" :value="status">{{ status }}</option>
            </select>
          </div>

          <div class="grid gap-6 xl:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <p
                v-if="busy"
                class="py-8 text-center text-slate-500"
              >
                Loading content…
              </p>
              <p
                v-else-if="!filteredRecords.length"
                class="rounded-lg bg-slate-50 p-5 text-sm leading-6 text-slate-600"
              >
                {{ records.length ? 'No entries match the current filters.' : 'No entries are stored yet. Import the current site content to start managing it here.' }}
              </p>
              <ul
                v-else
                class="space-y-2"
              >
                <li
                  v-for="record in filteredRecords"
                  :key="record.slug"
                >
                  <div
                    class="flex items-start gap-2 rounded-xl border p-3"
                    :class="draft.slug === record.slug ? 'border-sky-500 bg-sky-50' : 'border-slate-200'"
                  >
                    <button class="min-w-0 flex-1 text-left" type="button" @click="editRecord(record)">
                      <span class="block font-bold">{{ record.title }}</span>
                      <span class="mt-1 block truncate text-xs text-slate-500">{{ record.slug }}</span>
                      <span
                        class="mt-2 inline-flex rounded-full px-2 py-1 text-xs font-bold"
                        :class="record.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'"
                      >
                        {{ record.is_published ? 'Published' : 'Draft' }}
                      </span>
                      <span
                        v-if="hasWorkflowStatus"
                        class="ml-1 mt-2 inline-flex rounded-full bg-sky-100 px-2 py-1 text-xs font-bold text-sky-900"
                      >
                        {{ record.content?.status || 'Active' }}
                      </span>
                    </button>
                    <button
                      class="shrink-0 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold hover:bg-slate-50 disabled:opacity-50"
                      type="button"
                      :disabled="busy"
                      :aria-label="`${record.is_published ? 'Unpublish' : 'Publish'} ${record.title}`"
                      @click="togglePublication(record)"
                    >
                      {{ record.is_published ? 'Unpublish' : 'Publish' }}
                    </button>
                  </div>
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
                  @input="updateNewSlug"
                >
              </label>
              <label class="block text-sm font-semibold">
                URL slug
                <input
                  v-model.trim="draft.slug"
                  class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  :pattern="isNewItem ? '[a-z0-9]+(-[a-z0-9]+)*' : undefined"
                  required
                  @input="slugAuto = false"
                >
              </label>
              <label v-if="hasWorkflowStatus" class="block text-sm font-semibold">
                {{ workflowStatusLabel }}
                <select v-model="draft.workflow_status" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option v-for="status in workflowStatuses" :key="status" :value="status">{{ status }}</option>
                </select>
                <span class="mt-1 block font-normal text-slate-500">
                  This controls the project/program lifecycle shown on related public features.
                </span>
              </label>
              <fieldset class="space-y-3 rounded-xl border border-slate-200 p-4">
                <legend class="px-1 text-sm font-bold">Content details</legend>
                <StructuredContentFields
                  v-model="contentDraft"
                  :shape="contentShape"
                />
              </fieldset>
              <label class="block text-sm font-semibold">
                Publication status
                <select v-model="draft.is_published" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option :value="false">Draft — hidden from the public site</option>
                  <option :value="true">Published — visible on the public site</option>
                </select>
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
import StructuredContentFields from '@/components/admin/StructuredContentFields.vue'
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
const contentDraft = ref({})
const contentShape = ref({})
const editing = ref(false)
const isNewItem = ref(false)
const slugAuto = ref(true)
const busy = ref(false)
const notice = ref('')
const errorMessage = ref('')
const search = ref('')
const publicationFilter = ref('all')
const workflowFilter = ref('all')
const workflowStatuses = ['Active', 'Completed', 'Closed', 'Archived', 'Inactive']
const hasWorkflowStatus = computed(() => ['programs', 'projects'].includes(selectedCollection.value))
const workflowStatusLabel = computed(() =>
  selectedCollection.value === 'projects' ? 'Project status' : 'Program status'
)
const filteredRecords = computed(() => {
  const query = search.value.toLowerCase()
  return records.value.filter((record) => {
    const matchesSearch = !query || `${record.title} ${record.slug}`.toLowerCase().includes(query)
    const matchesPublication =
      publicationFilter.value === 'all' ||
      (publicationFilter.value === 'published' ? record.is_published : !record.is_published)
    const currentWorkflowStatus = String(record.content?.status || 'Active').toLowerCase()
    const matchesWorkflow =
      !hasWorkflowStatus.value ||
      workflowFilter.value === 'all' ||
      currentWorkflowStatus === workflowFilter.value.toLowerCase()
    return matchesSearch && matchesPublication && matchesWorkflow
  })
})
const selectedLabel = computed(
  () => contentCollections.find((collection) => collection.key === selectedCollection.value)?.label
)
const collectionShape = computed(() => {
  const shape = { ...(defaultsByCollection[selectedCollection.value]?.[0] || {}) }
  delete shape.id
  delete shape.slug
  delete shape.title
  delete shape.status
  return shape
})

function emptyContentFromShape(shape) {
  return Object.fromEntries(Object.entries(shape).map(([key, value]) => {
    if (Array.isArray(value)) return [key, []]
    if (typeof value === 'number') return [key, null]
    if (typeof value === 'boolean') return [key, false]
    if (value && typeof value === 'object') return [key, emptyContentFromShape(value)]
    return [key, '']
  }))
}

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
  search.value = ''
  publicationFilter.value = 'all'
  workflowFilter.value = 'all'
  await loadRecords()
}

function editRecord(record) {
  const content = { ...(record.content || {}) }
  const id = content.id
  const workflowStatus = hasWorkflowStatus.value ? content.status || 'Active' : undefined
  delete content.id
  if (hasWorkflowStatus.value) delete content.status
  contentShape.value = { ...content }
  draft.value = {
    id,
    slug: record.slug,
    title: record.title,
    is_published: record.is_published,
    workflow_status: workflowStatus,
  }
  contentDraft.value = content
  isNewItem.value = false
  slugAuto.value = false
  editing.value = true
  clearMessages()
}

function newItem() {
  draft.value = {
    slug: '',
    title: '',
    is_published: false,
    workflow_status: hasWorkflowStatus.value ? 'Active' : undefined,
  }
  contentShape.value = collectionShape.value
  contentDraft.value = emptyContentFromShape(collectionShape.value)
  isNewItem.value = true
  slugAuto.value = true
  editing.value = true
  clearMessages()
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function updateNewSlug() {
  if (isNewItem.value && slugAuto.value) draft.value.slug = slugify(draft.value.title)
}

async function saveItem() {
  clearMessages()
  const content = { ...contentDraft.value }
  if (hasWorkflowStatus.value) content.status = draft.value.workflow_status || 'Active'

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

async function togglePublication(record) {
  if (
    record.is_published &&
    !window.confirm(`Unpublish "${record.title}"? It will be hidden from public pages.`)
  ) return

  clearMessages()
  busy.value = true
  const nextStatus = !record.is_published
  try {
    await contentService.setPublished(selectedCollection.value, record.slug, nextStatus)
    records.value = await contentService.list(selectedCollection.value)
    await refreshContentCollection(selectedCollection.value)
    if (draft.value.slug === record.slug) draft.value.is_published = nextStatus
    notice.value = `${record.title} is now ${nextStatus ? 'published' : 'a draft'}.`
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
