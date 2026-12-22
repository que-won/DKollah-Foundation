<template>
  <main v-if="page" class="min-h-[65vh] bg-white">
    <section class="relative isolate overflow-hidden bg-[#0A3B5F] px-6 py-20 text-white sm:px-10">
      <img
        v-if="page.hero_media?.secure_url || page.hero_image"
        class="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
        :src="page.hero_media?.secure_url || page.hero_image"
        :alt="page.title"
      >
      <div class="absolute inset-0 -z-10 bg-slate-950/45" />
      <div class="mx-auto max-w-6xl">
        <h1 class="max-w-4xl text-4xl font-black sm:text-6xl">{{ page.hero_title || page.title }}</h1>
        <p v-if="page.hero_subtitle || page.description" class="mt-5 max-w-3xl text-lg leading-8 text-white/90">
          {{ page.hero_subtitle || page.description }}
        </p>
      </div>
    </section>
    <CmsSections :sections="sections" />
  </main>
  <main v-else-if="loading" class="grid min-h-[50vh] place-items-center text-slate-500">
    Loading page…
  </main>
  <NotFound v-else />
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import CmsSections from '@/components/cms/CmsSections.vue'
import NotFound from '@/views/NotFound.vue'
import { cmsClient } from '@/lib/cms'
import { fetchPublishedPageByPath, listPageSections } from '@/services/websiteCms'

const route = useRoute()
const page = ref(null)
const sections = ref([])
const loading = ref(true)
let requestId = 0
let pageChannel
let subscribedPageId = ''

function subscribeToPage(routePath, pageId) {
  const nextPageId = pageId || ''
  if (routePath === subscribedRoutePath.value && nextPageId === subscribedPageId) return
  pageChannel?.unsubscribe()
  subscribedRoutePath.value = routePath
  subscribedPageId = nextPageId
  if (!cmsClient) return

  let channel = cmsClient
    .channel(`public-cms-route-${routePath}`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'website_pages',
      filter: `route_path=eq.${routePath}`,
    }, loadPage)
  if (pageId) {
    channel = channel.on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'website_page_sections',
      filter: `page_id=eq.${pageId}`,
    }, loadPage)
  }
  pageChannel = channel.subscribe((status) => {
    if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
      console.error(`CMS route realtime subscription failed: ${status}`)
    }
  })
}

const subscribedRoutePath = ref('')

async function loadPage() {
  if (!cmsClient) {
    page.value = null
    loading.value = false
    return
  }

  const currentRequestId = ++requestId
  loading.value = true
  try {
    const record = await fetchPublishedPageByPath(route.path)
    if (currentRequestId !== requestId) return
    page.value = record
    const pageSections = record ? await listPageSections(record.id) : []
    if (currentRequestId !== requestId) return
    sections.value = pageSections.filter((section) => section.is_published)
    subscribeToPage(route.path, record?.id)
    if (record) {
      document.title = record.seo_title || record.title
      const description = document.querySelector('meta[name="description"]')
      if (description) description.setAttribute('content', record.seo_description || record.description || '')
    }
  } catch (error) {
    console.error('Unable to load this CMS page:', error)
    if (currentRequestId !== requestId) return
    page.value = null
    sections.value = []
    document.title = 'Page Not Found - DKollah Foundation'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', '')
  } finally {
    if (currentRequestId === requestId) loading.value = false
  }
}

onMounted(loadPage)
watch(() => route.path, loadPage)
onUnmounted(() => pageChannel?.unsubscribe())
</script>
