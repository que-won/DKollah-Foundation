<template>
  <div v-if="sections.length" class="cms-page-sections">
    <section
      v-for="section in sections"
      :key="section.id"
      class="mx-auto max-w-6xl px-5 py-10 sm:px-8"
    >
      <h2 v-if="section.heading" class="mb-5 text-2xl font-extrabold text-[#0A3B5F] sm:text-3xl">
        {{ section.heading }}
      </h2>
      <div v-if="section.section_type === 'rich_text'" class="cms-rich-text" v-html="sanitizeRichText(section.body_html)" />
      <figure v-else-if="section.section_type === 'image' && section.media" class="max-w-4xl">
        <img
          class="max-h-[36rem] w-full rounded-xl object-cover"
          :src="section.media.secure_url"
          :alt="section.media.alt_text || section.heading"
          loading="lazy"
        >
        <figcaption v-if="section.section_data.caption" class="mt-2 text-sm text-slate-600">
          {{ section.section_data.caption }}
        </figcaption>
      </figure>
      <div v-else-if="section.section_type === 'gallery'" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <img
          v-for="attachment in section.attachments || []"
          :key="attachment.media.id"
          class="h-64 w-full rounded-xl object-cover"
          :src="attachment.media.secure_url"
          :alt="attachment.media.alt_text || section.heading"
          loading="lazy"
        >
      </div>
      <div v-else-if="section.section_type === 'video' && safeMediaUrl(section.section_data.url)" class="aspect-video overflow-hidden rounded-xl bg-slate-900">
        <iframe
          class="h-full w-full"
          :src="safeMediaUrl(section.section_data.url)"
          :title="section.heading || 'Embedded video'"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        />
      </div>
      <a
        v-else-if="section.section_type === 'download' && safeContentUrl(section.section_data.url)"
        class="inline-flex rounded-lg bg-[#0f4b6c] px-5 py-3 font-semibold text-white hover:bg-sky-800"
        :href="safeContentUrl(section.section_data.url)"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ section.section_data.label || 'Download' }}
      </a>
      <RouterLink
        v-else-if="section.section_type === 'button' && isInternalUrl(section.section_data.url)"
        class="inline-flex rounded-lg bg-[#0f4b6c] px-5 py-3 font-semibold text-white hover:bg-sky-800"
        :to="safeContentUrl(section.section_data.url)"
      >
        {{ section.section_data.label || 'Learn more' }}
      </RouterLink>
      <a
        v-else-if="section.section_type === 'button' && safeContentUrl(section.section_data.url)"
        class="inline-flex rounded-lg bg-[#0f4b6c] px-5 py-3 font-semibold text-white hover:bg-sky-800"
        :href="safeContentUrl(section.section_data.url)"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ section.section_data.label || 'Learn more' }}
      </a>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { safeContentUrl, sanitizeRichText } from '@/lib/richText'

defineProps({
  sections: { type: Array, default: () => [] },
})

function safeMediaUrl(value) {
  const url = safeContentUrl(value)
  if (!/^https:\/\//i.test(url)) return ''
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.toLowerCase()
    if (host === 'youtu.be' || host === 'www.youtube.com' || host === 'youtube.com') {
      const videoId = host === 'youtu.be'
        ? parsed.pathname.split('/').filter(Boolean)[0]
        : parsed.searchParams.get('v') || parsed.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]
      return videoId && /^[A-Za-z0-9_-]+$/.test(videoId)
        ? `https://www.youtube.com/embed/${videoId}`
        : ''
    }
    if (host === 'player.vimeo.com' || host === 'player.cloudinary.com') return parsed.href
  } catch {
    return ''
  }
  return ''
}

function isInternalUrl(value) {
  return safeContentUrl(value).startsWith('/')
}
</script>

<style scoped>
.cms-rich-text :deep(p) {
  margin-bottom: 1rem;
  line-height: 1.8;
}

.cms-rich-text :deep(ul),
.cms-rich-text :deep(ol) {
  margin: 0 0 1rem 1.5rem;
  list-style: revert;
}

.cms-rich-text :deep(a) {
  color: #0f4b6c;
  text-decoration: underline;
}
</style>
