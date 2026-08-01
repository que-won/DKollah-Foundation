<template>
  <div v-if="project" class="bg-slate-50">
    <section class="relative isolate overflow-hidden bg-slate-950 text-white">
      <img
        :src="project.coverImage"
        :alt="project.title"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-slate-950/70"></div>

      <div class="relative mx-auto flex min-h-[420px] max-w-6xl flex-col justify-end px-6 py-20 sm:px-8 lg:px-16">
        <RouterLink
          to="/projects"
          class="mb-6 inline-flex w-fit items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
        >
          ← Back to all projects
        </RouterLink>

        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Project spotlight</p>
        <h1 class="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
{{ project.title }}
        </h1>
        <p class="mt-5 max-w-3xl text-lg leading-8 text-slate-200">
          {{ project.description }}
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <span class="rounded-full bg-cyan-400/20 px-4 py-2 text-sm font-semibold text-cyan-200">
            {{ project.location }}
          </span>
          <span class="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
            {{ project.timeline }}
          </span>
          <span class="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
            {{ project.status }}
          </span>
        </div>
      </div>
    </section>

    <section class="border-t border-slate-200 bg-white">
      <div class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
        <div class="max-w-4xl">
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Project focus</p>
          <h2 class="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            {{ project.heroTitle || project.title }}
          </h2>
          <p class="mt-6 text-lg leading-8 text-slate-700">
            {{ project.heroDescription || project.description }}
          </p>
          <RouterLink
            v-if="project.ctaText"
            :to="project.ctaLink || '/donate'"
            class="mt-8 inline-flex items-center rounded-full bg-[#0f4b6c] px-6 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[#0d4263]"
          >
            {{ project.ctaText }}
          </RouterLink>
        </div>

        <div v-if="project.stats?.length" class="mt-14 grid gap-6 sm:grid-cols-2">
          <div
            v-for="item in project.stats"
            :key="item.value"
            class="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm"
          >
            <img :src="item.icon" :alt="item.value + ' icon'" class="mx-auto h-16 w-16" />
            <p class="mt-8 text-5xl font-black leading-none text-slate-900">{{ item.value }}</p>
            <p class="mt-4 text-base leading-7 text-slate-600">{{ item.label }}</p>
          </div>
        </div>

        <div v-if="project.howTitle" class="mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-10">
          <h3 class="text-3xl font-black text-slate-900">{{ project.howTitle }}</h3>
          <p class="mt-5 text-lg leading-8 text-slate-700">
            {{ project.howDescription }}
          </p>
        </div>
      </div>
    </section>

    <section class="border-t border-slate-200 bg-[#f8fafc]">
      <div class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
        <div class="max-w-4xl">
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Health for children</p>
          <h2 class="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
UNITING YOUTH THROUGH SPORT, TEAMWORK, AND PEACEFUL COMPETITION
          </h2>
          <p class="mt-6 text-lg leading-8 text-slate-700 font-semibold">
Sport gives young people a constructive space to learn discipline, respect, teamwork, and unity.
          </p>
          <p class="mt-6 text-lg leading-8 text-slate-700">
From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens. The tournament was designed to foster unity among youth and community members, using sports as a platform for peace, cooperation, and social cohesion.
          </p>
          <p class="mt-6 text-lg leading-8 text-slate-700">
Through organized matches and shared community participation, young people had the opportunity to build confidence, practice leadership, and strengthen relationships across communities. The tournament encouraged healthy competition while reminding participants that teamwork, discipline, and respect can create lasting bonds beyond the playing field.
          </p>
          <p class="mt-6 text-lg leading-8 text-slate-700 font-semibold">
We believe that when youth are given positive spaces to gather, compete, and grow together, communities become stronger and more peaceful.
          </p>
        </div>
      </div>
    </section>

    <section class="project-overview-section mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
      <div class="project-overview__header max-w-3xl">
        <p class="project-overview__label">Project overview</p>
        <h2 class="project-overview__title">
          What this project is doing
        </h2>
        <p class="project-overview__intro">
          {{ project.overview }}
        </p>
      </div>

      <div class="project-overview__grid mt-12 gap-10 lg:grid lg:grid-cols-[1.55fr_1fr] lg:items-start">
        <div>
          <div class="project-highlight-grid">
            <div
              v-for="item in project.highlights"
              :key="item.title"
              class="project-highlight-card"
            >
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </div>
        </div>

        <aside class="project-impact-panel">
          <div class="project-impact-panel__content">
            <p class="project-impact-panel__label">Why it matters</p>
            <p class="project-impact-panel__text">
              {{ project.impact }}
            </p>

            <ul class="project-impact-list">
              <li v-for="point in project.focusAreas" :key="point" class="project-impact-list__item">
                <span class="project-impact-list__bullet"></span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>

    <section v-if="mediaItems.length" class="border-t border-slate-200 bg-white">
      <div class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
        <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Project media</p>
        <h2 class="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
          Photos & video
        </h2>

        <div class="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div class="relative overflow-hidden rounded-3xl bg-slate-950 shadow-lg">
              <template v-if="activeMedia.type === 'video'">
                <iframe
                  :src="activeMedia.src"
                  :title="`${project.title} video`"
                  class="h-[420px] w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                ></iframe>
              </template>
              <template v-else>
                <img
                  :src="activeMedia.src"
                  :alt="`${project.title} gallery image`"
                  class="h-[420px] w-full object-cover"
                />
              </template>
            </div>
          </div>

          <div class="grid gap-3">
            <button
              v-for="(item, index) in mediaItems"
              :key="`${item.type}-${index}`"
              type="button"
              class="project-media__thumb flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left transition"
              :class="activeMediaIndex === index ? 'ring-2 ring-[#34c0f7] bg-slate-50' : 'hover:bg-slate-50'"
              @click="activeMediaIndex = index"
            >
              <span class="text-sm font-semibold text-slate-900">{{ item.label }}</span>
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0f4b6c] text-xs font-bold text-white">
                {{ item.type === 'video' ? '▶' : 'IMG' }}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Related work</p>
          <h2 class="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            Explore other projects
          </h2>
        </div>
      </div>

      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <RouterLink
          v-for="item in relatedProjects"
          :key="item.slug"
          :to="{ name: 'ProjectDetail', params: { slug: item.slug } }"
          class="project-card group overflow-hidden rounded-3xl bg-white text-slate-900 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          <div class="project-card__image-wrapper relative overflow-hidden">
            <img
              :src="item.coverImage"
              :alt="item.title"
              class="project-card__image h-56 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div class="project-card__label absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-5 py-4 text-white">
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">Project</p>
              <h3 class="mt-2 text-xl font-black leading-tight">{{ item.title }}</h3>
            </div>
          </div>

          <div class="project-card__body p-6">
            <p class="text-sm leading-7 text-slate-600">{{ item.description }}</p>
            <div class="mt-5 flex items-center justify-between gap-3 text-sm font-semibold text-[#0f4b6c]">
              <span>View details</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>

  <div v-else class="mx-auto max-w-4xl px-6 py-20 text-center sm:px-8 lg:px-16">
    <h1 class="text-3xl font-black text-slate-900">Project not found</h1>
    <p class="mt-4 text-lg text-slate-600">The project you requested is not available yet.</p>
    <RouterLink to="/projects" class="mt-8 inline-flex rounded-full bg-[#0f4b6c] px-6 py-3 text-sm font-semibold text-white">
      Return to projects
    </RouterLink>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { nextTick, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '@/data/content'

const route = useRoute()

const unitySportTextReplacements = new Map([
  ['HEALTH FOR CHILDREN', 'UNITY SPORT TOURNAMENT'],
  ['Health for children', 'Unity Sport Tournament'],
  ['Health For Children', 'Unity Sport Tournament'],
  [
    'This project combines educational materials, counseling, and community engagement so children can remain enrolled and supported through every stage of learning.',
    'This project combines organized sports, youth engagement, and community participation so young people can build confidence, teamwork, discipline, and peaceful relationships.'
  ],
  [
    'This project combines educational materials, counseling, and community engagement',
    'This project combines organized sports, youth engagement, and community participation'
  ],
  [
    'children can remain enrolled and supported through every stage of learning.',
    'young people can build confidence, teamwork, discipline, and peaceful relationships.'
  ],
  ['Student support', 'Tournament support'],
  [
    'We provide books, stationery, and learning tools for children facing financial barriers.',
    'We organize safe, structured games that give young people a positive space to compete, connect, and grow together.'
  ],
  ['Mentoring', 'Youth mentorship'],
  [
    'Volunteer mentors guide students through school challenges and confidence-building activities.',
    'Volunteers and community leaders guide participants through teamwork, discipline, leadership, and confidence-building activities.'
  ],
  [
    'Consistent school support helps reduce dropout rates, increase confidence, and create better opportunities for children and their families.',
    'Community sports help young people build confidence, form positive relationships, and stay engaged in healthy, peaceful activities.'
  ],
  [
    'Consistent school support helps reduce dropout rates, increase confidence,',
    'Community sports help young people build confidence, form positive relationships,'
  ],
  [
    'and create better opportunities for children and their families.',
    'and stay engaged in healthy, peaceful activities.'
  ],
  ['School supplies', 'Teamwork'],
  ['Learning support', 'Healthy competition']
])

onMounted(async () => {
  await nextTick()

  if (!document.body.textContent?.includes('Unity Sport Tournament')) return

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()

  while (node) {
    unitySportTextReplacements.forEach((replacement, original) => {
      if (node.nodeValue?.includes(original)) {
        node.nodeValue = node.nodeValue.replace(original, replacement)
      }
    })

    node = walker.nextNode()
  }
})
const project = computed(() => projects.find((item) => item.slug === route.params.slug) || null)

const mediaItems = computed(() => {
  if (!project.value) return []
  const items = []

  if (project.value.videoUrl) {
    items.push({ type: 'video', src: project.value.videoUrl, label: 'Video' })
  }

  project.value.gallery?.forEach((image, index) => {
    items.push({ type: 'image', src: image, label: `Photo ${index + 1}` })
  })

  return items
})

const activeMediaIndex = ref(0)

const activeMedia = computed(() => {
  if (!mediaItems.value.length) {
    return { type: 'image', src: project.value?.coverImage || '' }
  }

  return mediaItems.value[activeMediaIndex.value] || mediaItems.value[0]
})

const relatedProjects = computed(() => {
  if (!project.value) return projects.slice(0, 3)
  return projects.filter((item) => item.slug !== project.value.slug).slice(0, 3)
})

watch(
  () => route.params.slug,
  () => {
    activeMediaIndex.value = 0
  }
)
</script>

<style scoped>
.project-card {
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
  border-radius: 1.5rem;
  background: #ffffff;
  min-height: 420px;
  box-shadow: 0 30px 60px rgba(15, 23, 42, 0.08);
}

.project-card__image-wrapper {
  position: relative;
  min-height: 280px;
  border-radius: 1.25rem;
  overflow: hidden;
}

.project-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card__label {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 1rem 1.25rem;
  background: linear-gradient(180deg, rgba(15, 75, 108, 0) 0%, rgba(15, 75, 108, 0.92) 100%);
}

.project-card__body {
  display: grid;
  gap: 1rem;
  padding: 1.5rem;
}

.project-overview-section {
  position: relative;
  background: linear-gradient(180deg, #f8fbff 0%, #ffffff 100%);
}

.project-overview__label {
  margin: 0;
  color: #0f4b6c;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 0.25em;
  text-transform: uppercase;
}

.project-overview__title {
  margin: 1rem 0 0;
  font-size: clamp(2.5rem, 3vw, 3.5rem);
  line-height: 1.02;
  font-weight: 900;
  color: #082441;
}

.project-overview__intro {
  margin: 1.25rem 0 0;
  max-width: 48rem;
  color: #334155;
  font-size: 1.05rem;
  line-height: 1.85;
}

.project-overview__grid {
  display: grid;
}

.project-highlight-grid {
  display: grid;
  gap: 1.25rem;
}

.project-highlight-card {
  border-radius: 1.75rem;
  background: #ffffff;
  border: 1px solid rgba(15, 75, 108, 0.1);
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.06);
  padding: 2rem;
}

.project-highlight-card h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 900;
  color: #081a2d;
}

.project-highlight-card p {
  margin: 1rem 0 0;
  color: #475569;
  font-size: 1rem;
  line-height: 1.75;
}

.project-impact-panel {
  position: sticky;
  top: 6rem;
}

.project-impact-panel__content {
  border-radius: 2rem;
  background: #0f4b6c;
  padding: 2rem;
  color: #ffffff;
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.12);
}

.project-impact-panel__label {
  display: block;
  margin: 0 0 1rem;
  color: #7dd3fc;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 0.25em;
  text-transform: uppercase;
}

.project-impact-panel__text {
  margin: 0;
  color: #e2eff9;
  font-size: 1rem;
  line-height: 1.85;
}

.project-impact-list {
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 1rem;
}

.project-impact-list__item {
  display: flex;
  align-items: start;
  gap: 0.85rem;
  color: #dbeafe;
  font-size: 0.95rem;
  line-height: 1.8;
}

.project-impact-list__bullet {
  flex-shrink: 0;
  margin-top: 0.35rem;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 9999px;
  background: #7dd3fc;
}

.project-media__thumb {
  min-height: 5.5rem;
  transition: box-shadow 0.2s ease;
}

.project-media__thumb:hover {
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
}

.project-media__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
