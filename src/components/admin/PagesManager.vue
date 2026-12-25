<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="text-2xl font-black text-[#0A3B5F]">Pages management</h2>
        <p class="mt-1 text-sm text-slate-600">Manage page details, SEO, publication, and ordered content sections.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <input v-model="search" class="rounded-lg border border-slate-300 px-3 py-2" type="search" placeholder="Search pages" aria-label="Search pages">
        <button class="rounded-xl bg-[#0A3B5F] px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-[#062B43]" type="button" @click="createPage">
          Add page
        </button>
      </div>
    </header>

    <p v-if="errorMessage" class="rounded-lg bg-rose-50 p-3 text-sm text-rose-800" role="alert">{{ errorMessage }}</p>
    <p v-if="notice" class="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800" role="status">{{ notice }}</p>

    <div class="grid gap-6 xl:grid-cols-[minmax(240px,0.65fr)_minmax(0,1.35fr)]">
      <section class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm">
        <div class="mb-3 flex flex-wrap gap-2">
          <select v-model="statusFilter" class="rounded-lg border border-slate-300 px-3 py-2 text-sm" aria-label="Filter by publication status">
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <p v-if="loading && !pages.length" class="py-8 text-center text-sm text-slate-500">Loading pages…</p>
        <ul v-else class="space-y-2">
          <li v-for="page in filteredPages" :key="page.id">
            <button
              class="w-full rounded-xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              :class="selectedPage?.id === page.id ? 'border-sky-400 ring-2 ring-sky-100' : 'border-slate-200 hover:border-sky-200'"
              type="button"
              @click="selectPage(page)"
            >
              <span class="flex items-start justify-between gap-2">
                <span class="font-bold">{{ page.title }}</span>
                <span class="shrink-0 rounded-full px-2 py-1 text-xs font-bold" :class="page.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'">
                  {{ page.status }}
                </span>
              </span>
              <span class="mt-1 block truncate text-xs text-slate-500">{{ page.route_path }}</span>
              <span v-if="page.legacy_component" class="mt-1 block text-xs text-sky-800">Existing {{ page.legacy_component }} layout</span>
            </button>
          </li>
          <li v-if="!filteredPages.length" class="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            No pages match the selected filters.
          </li>
        </ul>
      </section>

      <section v-if="draft" class="min-w-0 space-y-6">
        <form data-no-enhance="true" class="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6" @submit.prevent="savePageDraft">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-xl font-bold">{{ isNewPage ? 'Create page' : 'Page settings' }}</h3>
              <p v-if="!isNewPage" class="mt-1 text-xs text-slate-500">Last updated {{ formatDate(draft.updated_at) }}</p>
            </div>
            <div class="flex gap-2">
              <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold" type="button" @click="previewOpen = true">
                Preview
              </button>
              <button v-if="!isNewPage" class="rounded-lg border border-rose-300 px-3 py-2 text-sm font-semibold text-rose-700" type="button" @click="removePage">
                Delete page
              </button>
            </div>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <label class="block text-sm font-semibold">
              Page title
              <input v-model.trim="draft.title" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="200" required>
            </label>
            <label class="block text-sm font-semibold">
              URL slug
              <input
                v-model.trim="draft.slug"
                class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                :readonly="Boolean(draft.legacy_component)"
                required
                @input="updateRoutePath"
              >
            </label>
            <label class="block text-sm font-semibold md:col-span-2">
              URL path
              <input
                v-model.trim="draft.route_path"
                class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                :readonly="Boolean(draft.legacy_component)"
                pattern="/.*"
                required
              >
              <span v-if="draft.legacy_component" class="mt-1 block font-normal text-slate-500">
                This page keeps its existing route and specialized Vue layout.
              </span>
            </label>
            <label class="block text-sm font-semibold md:col-span-2">
              Page description
              <textarea v-model.trim="draft.description" class="mt-1 min-h-20 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="1000" />
            </label>
            <label class="block text-sm font-semibold">
              Parent navigation menu
              <select v-model="draft.parent_menu_id" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                <option value="">No parent menu</option>
                <option v-for="menu in menus" :key="menu.id" :value="menu.id">{{ menu.label }}</option>
              </select>
            </label>
            <label class="block text-sm font-semibold">
              Publication status
              <select v-model="draft.status" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
            <label class="block text-sm font-semibold">
              Page layout
              <select v-model="draft.render_mode" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                <option value="legacy" :disabled="!draft.legacy_component">Keep existing specialized layout</option>
                <option value="cms">Use editable CMS page sections</option>
              </select>
              <span v-if="draft.legacy_component && draft.render_mode === 'cms'" class="mt-1 block font-normal text-amber-800">
                This replaces the existing {{ draft.legacy_component }} page component. Any specialized forms or interactions in it will not appear.
              </span>
            </label>
            <label class="block text-sm font-semibold">
              Hero title
              <input v-model.trim="draft.hero_title" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="200">
            </label>
            <label class="block text-sm font-semibold">
              Hero subtitle
              <input v-model.trim="draft.hero_subtitle" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="500">
            </label>
            <label class="block text-sm font-semibold md:col-span-2">
              Hero image from media library
              <select v-model="draft.hero_media_id" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                <option value="">No library image selected</option>
                <option v-for="asset in media" :key="asset.id" :value="asset.id">
                  {{ asset.alt_text || asset.cloudinary_public_id }}
                </option>
              </select>
            </label>
            <label class="block text-sm font-semibold md:col-span-2">
              Hero image URL
              <input v-model.trim="draft.hero_image" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" type="url" pattern="https://.*" placeholder="https://res.cloudinary.com/...">
            </label>
            <label class="block text-sm font-semibold">
              SEO title
              <input v-model.trim="draft.seo_title" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="200">
            </label>
            <label class="block text-sm font-semibold">
              SEO description
              <input v-model.trim="draft.seo_description" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="300">
            </label>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button class="rounded-xl bg-[#0A3B5F] px-5 py-2.5 font-bold text-white transition hover:bg-[#062B43]" :disabled="loading" type="submit">
              {{ loading ? 'Saving…' : 'Save page' }}
            </button>
            <span class="text-xs text-slate-500">Only published pages and sections are visible publicly.</span>
          </div>
        </form>

        <section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-xl font-bold">Page sections</h3>
              <p class="mt-1 text-xs text-slate-500">Drag sections to reorder. Rich text is sanitized before storage and display.</p>
            </div>
            <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold" :disabled="!draft.id" type="button" @click="newSection">
              Add section
            </button>
          </div>

          <p v-if="!draft.id" class="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Save the page before adding content sections.</p>

          <ul v-else class="space-y-2">
            <li
              v-for="(section, index) in sections"
              :key="section.id"
              class="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-sky-200 hover:bg-white"
              draggable="true"
              @dragstart="draggedSectionId = section.id"
              @dragover.prevent
              @drop="reorderSection(section.id)"
            >
              <span class="cursor-grab text-slate-400" aria-label="Drag to reorder">⠿</span>
              <button class="min-w-0 flex-1 text-left" type="button" @click="editSection(section)">
                <span class="block font-semibold">{{ section.heading || section.section_type.replace('_', ' ') }}</span>
                <span class="text-xs text-slate-500">{{ section.section_type }} · {{ section.is_published ? 'Published' : 'Draft' }}</span>
              </button>
              <span class="sr-only">Position {{ index + 1 }}</span>
            </li>
            <li v-if="!sections.length" class="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
              No additional sections yet. Existing page layouts remain intact.
            </li>
          </ul>

          <form v-if="sectionEditing" data-no-enhance="true" class="mt-5 space-y-4 border-t border-slate-200 pt-5" @submit.prevent="saveSection">
            <div class="flex items-center justify-between gap-3">
              <h4 class="font-bold">{{ sectionDraft.id ? 'Edit section' : 'New section' }}</h4>
              <button v-if="sectionDraft.id" class="text-sm font-semibold text-rose-700" type="button" @click="removeSection">
                Delete section
              </button>
            </div>
            <div class="grid gap-4 md:grid-cols-2">
              <label class="block text-sm font-semibold">
                Section type
                <select v-model="sectionDraft.section_type" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="rich_text">Rich text</option>
                  <option value="image">Image</option>
                  <option value="gallery">Image gallery</option>
                  <option value="video">Video</option>
                  <option value="download">Downloadable document</option>
                  <option value="button">Button or link</option>
                </select>
              </label>
              <label class="block text-sm font-semibold">
                Section heading
                <input v-model.trim="sectionDraft.heading" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="200">
              </label>
            </div>
            <label v-if="sectionDraft.section_type === 'rich_text'" class="block text-sm font-semibold">
              Rich text content
              <CmsRichTextEditor v-model="sectionDraft.body_html" class="mt-2" />
            </label>
            <div v-if="sectionDraft.section_type === 'image'" class="grid gap-4 md:grid-cols-2">
              <label class="block text-sm font-semibold">
                Image from media library
                <select v-model="sectionDraft.media_id" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="">Select an image</option>
                  <option v-for="asset in media" :key="asset.id" :value="asset.id">{{ asset.alt_text || asset.cloudinary_public_id }}</option>
                </select>
              </label>
              <label class="block text-sm font-semibold">
                Image caption
                <input v-model.trim="sectionDraft.section_data.caption" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
              </label>
            </div>
            <label v-if="sectionDraft.section_type === 'gallery'" class="block text-sm font-semibold">
              Gallery images
              <select v-model="sectionDraft.mediaIds" class="mt-1 min-h-32 w-full rounded-lg border border-slate-300 px-3 py-2" multiple>
                <option v-for="asset in media" :key="asset.id" :value="asset.id">{{ asset.alt_text || asset.cloudinary_public_id }}</option>
              </select>
              <span class="mt-1 block font-normal text-slate-500">Use Ctrl or Command to select multiple images.</span>
            </label>
            <div v-if="['video', 'download', 'button'].includes(sectionDraft.section_type)" class="grid gap-4 md:grid-cols-2">
              <label class="block text-sm font-semibold">
                {{ sectionDraft.section_type === 'video' ? 'Video URL (YouTube, Vimeo or Cloudinary)' : 'HTTPS URL or internal path' }}
                <input
                  v-model.trim="sectionDraft.section_data.url"
                  class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  :type="sectionDraft.section_type === 'button' ? 'text' : 'url'"
                  :placeholder="sectionDraft.section_type === 'button' ? '/about or https://example.org' : 'https://…'"
                  required
                >
              </label>
              <label v-if="sectionDraft.section_type !== 'video'" class="block text-sm font-semibold">
                Link label
                <input v-model.trim="sectionDraft.section_data.label" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" required>
              </label>
            </div>
            <label class="flex items-center gap-2 text-sm font-semibold">
              <input v-model="sectionDraft.is_published" type="checkbox">
              Publish this section when its page is published
            </label>
            <div class="flex flex-wrap gap-2">
              <button class="rounded-xl bg-[#0A3B5F] px-4 py-2 font-semibold text-white transition hover:bg-[#062B43]" :disabled="loading" type="submit">
                {{ loading ? 'Saving…' : 'Save section' }}
              </button>
              <button class="rounded-lg border border-slate-300 px-4 py-2 text-sm" type="button" @click="sectionEditing = false">
                Cancel
              </button>
            </div>
          </form>
        </section>
      </section>
    </div>

    <div v-if="previewOpen && draft" class="fixed inset-0 z-[100] overflow-y-auto bg-slate-950/70 p-4 sm:p-8" role="dialog" aria-modal="true" aria-label="Page preview">
      <div class="mx-auto max-w-5xl rounded-2xl bg-white shadow-2xl">
        <header class="flex items-center justify-between border-b border-slate-200 p-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-sky-700">Preview</p>
            <h2 class="font-bold">{{ draft.title }} <span class="font-normal text-slate-500">{{ draft.route_path }}</span></h2>
          </div>
          <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold" type="button" @click="previewOpen = false">
            Close
          </button>
        </header>
        <div class="max-h-[80vh] overflow-y-auto">
          <section class="relative isolate overflow-hidden bg-[#0A3B5F] px-6 py-16 text-white sm:px-10">
            <img
              v-if="draft.hero_media_id || draft.hero_image"
              class="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
              :src="previewHeroImage"
              :alt="draft.title"
            >
            <div class="absolute inset-0 -z-10 bg-slate-950/45" />
            <div class="mx-auto max-w-6xl">
              <h1 class="text-4xl font-black">{{ draft.hero_title || draft.title }}</h1>
              <p class="mt-4 max-w-3xl text-lg">{{ draft.hero_subtitle || draft.description }}</p>
            </div>
          </section>
          <CmsSections :sections="previewSections" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import CmsRichTextEditor from '@/components/admin/CmsRichTextEditor.vue'
import CmsSections from '@/components/cms/CmsSections.vue'
import { safeContentUrl } from '@/lib/richText'
import {
  deletePage,
  deletePageSection,
  listMenus,
  listMedia,
  listPageSections,
  listPages,
  savePage,
  savePageSection,
  saveSectionMedia,
} from '@/services/websiteCms'

const props = defineProps({
  adminUserId: { type: String, default: '' },
})
const pages = ref([])
const menus = ref([])
const media = ref([])
const sections = ref([])
const search = ref('')
const statusFilter = ref('all')
const selectedPage = ref(null)
const draft = ref(null)
const sectionDraft = ref(null)
const sectionEditing = ref(false)
const isNewPage = ref(false)
const previewOpen = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const notice = ref('')
const draggedSectionId = ref('')
const filteredPages = computed(() => pages.value.filter((page) => {
  const query = search.value.toLowerCase()
  return (statusFilter.value === 'all' || page.status === statusFilter.value) &&
    (!query || `${page.title} ${page.route_path}`.toLowerCase().includes(query))
}))
const previewSections = computed(() => {
  const rows = [...sections.value]
  if (!sectionEditing.value || !sectionDraft.value) return rows

  const draftSection = {
    ...sectionDraft.value,
    id: sectionDraft.value.id || 'unsaved-section',
    media: media.value.find((asset) => asset.id === sectionDraft.value.media_id) || null,
    attachments: (sectionDraft.value.mediaIds || [])
      .map((id) => ({ media: media.value.find((asset) => asset.id === id) }))
      .filter((attachment) => attachment.media),
  }
  const existingIndex = rows.findIndex((section) => section.id === draftSection.id)
  if (existingIndex < 0) rows.push(draftSection)
  else rows.splice(existingIndex, 1, draftSection)
  return rows.sort((left, right) => left.sort_order - right.sort_order)
})
const previewHeroImage = computed(() =>
  media.value.find((asset) => asset.id === draft.value?.hero_media_id)?.secure_url || draft.value?.hero_image
)

function showError(error) {
  errorMessage.value = error instanceof Error ? error.message : String(error)
}

function clearMessages() {
  errorMessage.value = ''
  notice.value = ''
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function updateRoutePath() {
  if (isNewPage.value) draft.value.route_path = `/${draft.value.slug}`
}

function formatDate(value) {
  if (!value) return 'not saved yet'
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
}

async function loadData() {
  loading.value = true
  clearMessages()
  try {
    const [pageRows, menuRows, mediaRows] = await Promise.all([listPages(), listMenus(), listMedia()])
    pages.value = pageRows
    menus.value = menuRows
    media.value = mediaRows
    if (selectedPage.value) {
      selectedPage.value = pageRows.find((page) => page.id === selectedPage.value.id) || null
      draft.value = selectedPage.value ? { ...selectedPage.value } : null
      sections.value = selectedPage.value ? await listPageSections(selectedPage.value.id) : []
    }
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function selectPage(page) {
  loading.value = true
  clearMessages()
  try {
    selectedPage.value = page
    draft.value = { ...page, parent_menu_id: page.parent_menu_id || '' }
    isNewPage.value = false
    sectionEditing.value = false
    sections.value = await listPageSections(page.id)
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

function createPage() {
  selectedPage.value = null
  sections.value = []
  sectionEditing.value = false
  isNewPage.value = true
  draft.value = {
    slug: '',
    route_path: '',
    parent_menu_id: '',
    title: '',
    description: '',
    hero_image: '',
    hero_media_id: '',
    hero_title: '',
    hero_subtitle: '',
    seo_title: '',
    seo_description: '',
    legacy_component: null,
    render_mode: 'cms',
    status: 'draft',
    sort_order: pages.value.length,
  }
  clearMessages()
}

async function savePageDraft() {
  loading.value = true
  clearMessages()
  try {
    const record = {
      ...draft.value,
      slug: draft.value.slug || slugify(draft.value.title),
      route_path: draft.value.route_path || `/${slugify(draft.value.title)}`,
      parent_menu_id: draft.value.parent_menu_id || null,
      hero_image: draft.value.hero_image || null,
      hero_media_id: draft.value.hero_media_id || null,
      created_by: isNewPage.value ? props.adminUserId || null : draft.value.created_by,
      updated_by: props.adminUserId || null,
    }
    const saved = await savePage(record)
    selectedPage.value = saved
    draft.value = { ...saved, parent_menu_id: saved.parent_menu_id || '' }
    isNewPage.value = false
    pages.value = await listPages()
    notice.value = 'Page settings saved.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function removePage() {
  if (!window.confirm(`Delete "${draft.value.title}"? Pages linked from navigation cannot be deleted until those links are removed.`)) return
  loading.value = true
  clearMessages()
  try {
    await deletePage(draft.value.id)
    draft.value = null
    selectedPage.value = null
    sections.value = []
    await loadData()
    notice.value = 'Page deleted.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

function newSection() {
  sectionDraft.value = {
    page_id: draft.value.id,
    section_type: 'rich_text',
    heading: '',
    body_html: '',
    section_data: { url: '', label: '', caption: '' },
    media_id: null,
    mediaIds: [],
    sort_order: sections.value.length,
    is_published: true,
    created_by: props.adminUserId || null,
  }
  sectionEditing.value = true
  clearMessages()
}

function editSection(section) {
  sectionDraft.value = {
    id: section.id,
    page_id: section.page_id,
    section_type: section.section_type,
    heading: section.heading,
    body_html: section.body_html,
    section_data: { url: '', label: '', caption: '', ...(section.section_data || {}) },
    media_id: section.media_id || '',
    mediaIds: (section.attachments || [])
      .map((attachment) => attachment.media?.id)
      .filter(Boolean),
    sort_order: section.sort_order,
    is_published: section.is_published,
  }
  sectionEditing.value = true
  clearMessages()
}

function validateSectionUrl(section) {
  if (!['video', 'download', 'button'].includes(section.section_type)) return true
  const url = String(section.section_data.url || '').trim()
  if (section.section_type === 'button' && safeContentUrl(url).startsWith('/')) return true
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') throw new Error()
    if (section.section_type === 'video') {
      const allowedHosts = ['youtube.com', 'www.youtube.com', 'youtu.be', 'player.vimeo.com', 'player.cloudinary.com']
      if (!allowedHosts.includes(parsed.hostname.toLowerCase())) throw new Error()
    }
    return true
  } catch {
    showError(new Error('Enter a secure HTTPS URL. Videos must use YouTube, Vimeo, or Cloudinary.'))
    return false
  }
}

async function saveSection() {
  clearMessages()
  if (!validateSectionUrl(sectionDraft.value)) return
  if (sectionDraft.value.section_type === 'image' && !sectionDraft.value.media_id) {
    showError(new Error('Select an image from the media library.'))
    return
  }
  if (sectionDraft.value.section_type === 'gallery' && !sectionDraft.value.mediaIds.length) {
    showError(new Error('Select at least one gallery image.'))
    return
  }
  loading.value = true
  try {
    const section = {
      id: sectionDraft.value.id,
      page_id: sectionDraft.value.page_id,
      section_type: sectionDraft.value.section_type,
      heading: sectionDraft.value.heading,
      body_html: sectionDraft.value.body_html,
      section_data: sectionDraft.value.section_data,
      media_id: sectionDraft.value.section_type === 'image' ? sectionDraft.value.media_id : null,
      sort_order: sectionDraft.value.sort_order,
      is_published: sectionDraft.value.is_published,
      created_by: sectionDraft.value.created_by || props.adminUserId || null,
    }
    const saved = await savePageSection(section)
    await saveSectionMedia(
      saved.id,
      section.section_type === 'gallery' ? sectionDraft.value.mediaIds : []
    )
    sections.value = await listPageSections(draft.value.id)
    sectionEditing.value = false
    notice.value = 'Page section saved.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function removeSection() {
  if (!window.confirm('Delete this section from the page?')) return
  loading.value = true
  clearMessages()
  try {
    await deletePageSection(sectionDraft.value.id)
    sections.value = await listPageSections(draft.value.id)
    sectionEditing.value = false
    notice.value = 'Page section deleted.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function reorderSection(targetId) {
  if (!draggedSectionId.value || draggedSectionId.value === targetId) return
  const from = sections.value.findIndex((section) => section.id === draggedSectionId.value)
  const to = sections.value.findIndex((section) => section.id === targetId)
  const [moved] = sections.value.splice(from, 1)
  sections.value.splice(to, 0, moved)
  loading.value = true
  clearMessages()
  try {
    await Promise.all(sections.value.map((section, index) => {
      const row = { ...section }
      delete row.media
      delete row.attachments
      return savePageSection({ ...row, sort_order: index })
    }))
    notice.value = 'Section order saved.'
  } catch (error) {
    showError(error)
    sections.value = await listPageSections(draft.value.id)
  } finally {
    draggedSectionId.value = ''
    loading.value = false
  }
}

onMounted(loadData)
</script>
