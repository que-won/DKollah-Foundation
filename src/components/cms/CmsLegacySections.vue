<template>
  <section v-if="page && (page.hero_title || page.hero_subtitle || page.hero_image || page.hero_media?.secure_url)" class="relative isolate overflow-hidden bg-[#0A3B5F] px-6 py-16 text-white sm:px-10">
    <img
      v-if="page.hero_media?.secure_url || page.hero_image"
      class="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      :src="page.hero_media?.secure_url || page.hero_image"
      :alt="page.title"
    >
    <div class="absolute inset-0 -z-10 bg-slate-950/40" />
    <div class="mx-auto max-w-6xl">
      <p class="text-sm font-bold uppercase tracking-[0.18em] text-sky-200">{{ page.title }}</p>
      <h1 class="mt-3 max-w-4xl text-4xl font-black sm:text-5xl">{{ page.hero_title || page.title }}</h1>
      <p v-if="page.hero_subtitle" class="mt-4 max-w-3xl text-lg leading-8 text-white/90">
        {{ page.hero_subtitle }}
      </p>
    </div>
  </section>
  <CmsSections :sections="sections" />
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import CmsSections from '@/components/cms/CmsSections.vue'
import { cmsClient } from '@/lib/cms'
import { fetchPublishedPageByPath, listPageSections } from '@/services/websiteCms'

const props = defineProps({
  routePath: { type: String, required: true },
})
const router = useRouter()
const page = ref(null)
const sections = ref([])
let requestId = 0
let pageChannel
let subscribedPageId = ''

function subscribeToPage(pageId) {
  if (pageId === subscribedPageId) return
  pageChannel?.unsubscribe()
  subscribedPageId = pageId || ''
  if (!pageId || !cmsClient) return

  pageChannel = cmsClient
    .channel(`public-cms-page-${pageId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'website_pages', filter: `id=eq.${pageId}` }, loadPage)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'website_page_sections', filter: `page_id=eq.${pageId}` }, loadPage)
    .subscribe((status) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error(`CMS page realtime subscription failed: ${status}`)
      }
    })
}

async function loadPage() {
  if (!cmsClient) {
    page.value = null
    sections.value = []
    return
  }

  const currentRequestId = ++requestId
  try {
    const record = await fetchPublishedPageByPath(props.routePath)
    if (currentRequestId !== requestId) return
    const wasPublished = Boolean(page.value)
    page.value = record?.legacy_component ? record : null
    const pageSections = page.value
      ? await listPageSections(page.value.id)
      : []
    if (currentRequestId !== requestId) return
    sections.value = pageSections.filter((section) => section.is_published)
    subscribeToPage(page.value?.id)
    if (!page.value && wasPublished) router.replace('/404')
  } catch (error) {
    console.error('Unable to load CMS sections for this page:', error)
  }
}

onMounted(loadPage)
watch(() => props.routePath, loadPage)
onUnmounted(() => pageChannel?.unsubscribe())
</script>
