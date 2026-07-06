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

    <section class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
      <div class="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Project overview</p>
          <h2 class="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
            What this project is doing
          </h2>
          <p class="mt-5 text-lg leading-8 text-slate-700">
            {{ project.overview }}
          </p>

          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            <div
              v-for="item in project.highlights"
              :key="item.title"
              class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 class="text-lg font-bold text-slate-900">{{ item.title }}</h3>
              <p class="mt-2 text-sm leading-7 text-slate-600">{{ item.description }}</p>
            </div>
          </div>
        </div>

        <aside class="rounded-3xl bg-[#0f4b6c] p-8 text-white shadow-xl">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Why it matters</p>
          <p class="mt-4 text-lg leading-8 text-slate-100">
            {{ project.impact }}
          </p>

          <ul class="mt-8 space-y-3 text-sm text-slate-100">
            <li v-for="point in project.focusAreas" :key="point" class="flex items-start gap-3">
              <span class="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300"></span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <section v-if="project.gallery?.length" class="border-t border-slate-200 bg-white">
      <div class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
        <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Photo gallery</p>
        <h2 class="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
          See the project in action
        </h2>

        <div class="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <img
            :src="activeImage"
            :alt="`${project.title} gallery image`"
            class="h-[420px] w-full rounded-3xl object-cover shadow-lg"
          />

          <div class="grid grid-cols-2 gap-3">
            <button
              v-for="(image, index) in project.gallery"
              :key="image"
              type="button"
              class="overflow-hidden rounded-2xl border border-slate-200"
              :class="activeIndex === index ? 'ring-2 ring-[#34c0f7]' : ''"
              @click="activeIndex = index"
            >
              <img :src="image" :alt="`${project.title} photo ${index + 1}`" class="h-28 w-full object-cover" />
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
          class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <h3 class="text-xl font-bold text-slate-900">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-slate-600">{{ item.description }}</p>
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
import { useRoute } from 'vue-router'
import { projects } from '@/data/content'

const route = useRoute()
const activeIndex = ref(0)

const project = computed(() => projects.find((item) => item.slug === route.params.slug) || null)

const activeImage = computed(() => {
  if (!project.value?.gallery?.length) return project.value?.coverImage || ''
  return project.value.gallery[activeIndex.value] || project.value.gallery[0]
})

const relatedProjects = computed(() => {
  if (!project.value) return projects.slice(0, 3)
  return projects.filter((item) => item.slug !== project.value.slug).slice(0, 3)
})

watch(
  () => route.params.slug,
  () => {
    activeIndex.value = 0
  }
)
</script>
