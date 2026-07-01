<template>
  <main class="bg-slate-50 text-slate-900">
    <section class="relative overflow-hidden bg-[#0A3B5F] text-white">
      <div class="absolute inset-0 opacity-15">
        <div class="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,transparent_58%,#32B9E8_58%,#32B9E8_59%,transparent_59%,transparent_100%)]"></div>
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] bg-[length:28px_28px]"></div>
      </div>

      <div class="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          <p class="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-cyan-100 ring-1 ring-white/20">
            Our Impact
          </p>
          <h1 class="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Real stories of hope, dignity, and community progress
          </h1>
          <p class="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
            Explore how DKollah Foundation for Hope & Development works with families,
            youth, farmers, and local leaders to create practical change across Liberia.
          </p>
        </div>

        <div class="overflow-hidden rounded-2xl bg-white/10 p-3 ring-1 ring-white/20">
          <img
            :src="heroImage"
            alt="Community members participating in a development program"
            class="h-80 w-full rounded-xl object-cover shadow-2xl lg:h-[420px]"
          />
        </div>
      </div>
    </section>

    <section class="border-b border-slate-200 bg-white">
      <div class="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div v-for="stat in stats" :key="stat.label" class="rounded-2xl bg-slate-50 p-6 text-center ring-1 ring-slate-200">
          <p class="text-4xl font-black text-[#0A3B5F]">{{ stat.value }}</p>
          <p class="mt-2 text-sm font-semibold text-slate-600">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mb-8 max-w-3xl">
        <p class="text-sm font-bold uppercase tracking-wide text-[#32B9E8]">Featured story</p>
        <h2 class="mt-2 text-3xl font-bold text-[#0A3B5F]">Community-led change in action</h2>
        <p class="mt-4 text-slate-600">
          These stories highlight local voices, measurable results, and the partnerships
          behind DKollah Foundation's work.
        </p>
      </div>

      <article class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 lg:grid lg:grid-cols-[1fr_1fr]">
        <img
          :src="featuredStory.image"
          :alt="featuredStory.title"
          class="h-80 w-full object-cover lg:h-full"
        />
        <div class="flex flex-col justify-center p-6 md:p-8 lg:p-10">
          <div class="mb-4 flex flex-wrap gap-2">
            <span class="rounded-full bg-[#0A3B5F]/10 px-3 py-1 text-xs font-bold text-[#0A3B5F]">
              {{ featuredStory.location }}
            </span>
            <span class="rounded-full bg-[#32B9E8]/15 px-3 py-1 text-xs font-bold text-[#087EA4]">
              {{ featuredStory.category }}
            </span>
          </div>
          <h3 class="text-2xl font-bold leading-snug text-[#0A3B5F] md:text-3xl">
            {{ featuredStory.title }}
          </h3>
          <p class="mt-4 leading-7 text-slate-600">{{ featuredStory.description }}</p>
          <a
            href="#stories"
            class="mt-7 inline-flex w-fit items-center justify-center rounded-xl bg-[#0A3B5F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#32B9E8] hover:text-[#062C47] focus:outline-none focus:ring-4 focus:ring-cyan-100"
          >
            Explore More Stories
          </a>
        </div>
      </article>
    </section>

    <section id="stories" class="bg-white">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-sm font-bold uppercase tracking-wide text-[#32B9E8]">Latest impact</p>
            <h2 class="mt-2 text-3xl font-bold text-[#0A3B5F]">Stories from the field</h2>
          </div>
          <p class="max-w-2xl text-slate-600">
            Read about the people, places, and programs shaping stronger communities
            through education, health, agriculture, and youth empowerment.
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <article
            v-for="story in stories"
            :key="story.title"
            class="group flex h-full flex-col overflow-hidden rounded-2xl bg-slate-50 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div class="overflow-hidden">
              <img
                :src="story.image"
                :alt="story.title"
                loading="lazy"
                class="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div class="flex flex-1 flex-col p-6">
              <div class="mb-4 flex flex-wrap items-center gap-2">
                <span class="rounded-full bg-[#32B9E8]/15 px-3 py-1 text-xs font-bold text-[#087EA4]">
                  {{ story.category }}
                </span>
                <span class="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {{ story.location }}
                </span>
              </div>
              <h3 class="text-xl font-bold leading-snug text-[#0A3B5F]">{{ story.title }}</h3>
              <p class="mt-3 flex-1 text-sm leading-6 text-slate-600">{{ story.description }}</p>
              <RouterLink
                :to="{ name: 'StoryDetail', params: { slug: story.slug } }"
                class="mt-6 inline-flex w-fit items-center justify-center rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#0A3B5F] transition hover:border-[#32B9E8] hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-100"
              >
                Read Story
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-slate-50">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="grid gap-6 lg:grid-cols-3">
          <div
            v-for="pillar in pillars"
            :key="pillar.title"
            class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
          >
            <div class="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#32B9E8]/15 text-[#0A3B5F]">
              <component :is="pillar.icon" class="h-6 w-6" />
            </div>
            <h3 class="text-xl font-bold text-[#0A3B5F]">{{ pillar.title }}</h3>
            <p class="mt-3 text-sm leading-6 text-slate-600">{{ pillar.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-[#0A3B5F] text-white">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div class="max-w-2xl">
          <h2 class="text-3xl font-bold">Help us create more impact stories</h2>
          <p class="mt-4 text-lg leading-8 text-blue-50">
            Partner with DKollah Foundation to expand practical support for children,
            youth, women, farmers, and underserved communities.
          </p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row">
          <a
            href="/partner"
            class="inline-flex items-center justify-center rounded-xl bg-[#32B9E8] px-6 py-3 text-sm font-bold text-[#062C47] transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-200"
          >
            Partner With Us
          </a>
          <a
            href="/contact"
            class="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0A3B5F] focus:outline-none focus:ring-4 focus:ring-white/30"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { defineComponent, h } from 'vue'

const heroImage =
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80'

const stats = [
  { value: '25+', label: 'Communities Reached' },
  { value: '8,000+', label: 'Lives Touched' },
  { value: '40+', label: 'Local Volunteers' },
  { value: '12', label: 'Program Areas' },
]

const featuredStory = {
  title: 'A stronger path for families through local partnership',
  category: 'Community Development',
  location: 'Liberia',
  image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80',
  description:
    'Through community listening sessions, targeted support, and partner coordination, families are gaining better access to learning opportunities, health information, and practical resources that support long-term resilience.',
}

const stories = [
  {
    slug: 'keeping-children-connected-to-learning',
    title: 'Keeping children connected to learning',
    category: 'Education',
    location: 'Youth Programs',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=900&q=80',
    description:
      'Community volunteers and caregivers are helping children stay engaged in school through mentoring, supplies, and family-centered support.',
  },
  {
    slug: 'health-outreach-that-starts-with-trust',
    title: 'Health outreach that starts with trust',
    category: 'Health',
    location: 'Community Health',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
    description:
      'Local outreach activities make health messages easier to understand and help families connect with prevention and referral services.',
  },
  {
    slug: 'farmers-building-more-secure-livelihoods',
    title: 'Farmers building more secure livelihoods',
    category: 'Agriculture',
    location: 'Rural Communities',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80',
    description:
      'Training, collaboration, and practical support are helping farmers strengthen food security and improve household income opportunities.',
  },
  {
    slug: 'young-leaders-shaping-local-solutions',
    title: 'Young leaders shaping local solutions',
    category: 'Gender & Youth',
    location: 'Leadership',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    description:
      'Youth participants are gaining confidence, organizing peer activities, and contributing to development priorities in their communities.',
  },
  {
    slug: 'women-strengthening-community-resilience',
    title: 'Women strengthening community resilience',
    category: 'Women Empowerment',
    location: 'Local Groups',
    image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=900&q=80',
    description:
      'Women-led groups are sharing knowledge, supporting families, and creating pathways for stronger participation in community decisions.',
  },
  {
    slug: 'partnerships-that-turn-plans-into-progress',
    title: 'Partnerships that turn plans into progress',
    category: 'Partnerships',
    location: 'Foundation Network',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
    description:
      'Collaboration with local stakeholders helps align resources, reduce duplication, and move community priorities from ideas into action.',
  },
]

const pillars = [
  {
    title: 'Human-centered storytelling',
    description:
      'Stories focus on the people behind the progress, showing dignity, voice, and community ownership.',
    icon: createIcon('M12 21s-7-4.35-9-9a5.5 5.5 0 0 1 9-6.32A5.5 5.5 0 0 1 21 12c-2 4.65-9 9-9 9Z'),
  },
  {
    title: 'Evidence with context',
    description:
      'Impact is presented with program context, local realities, and clear outcomes that partners can understand.',
    icon: createIcon('M4 19V5m0 14h16M8 16v-5m4 5V8m4 8v-7'),
  },
  {
    title: 'Built for partnership',
    description:
      'Each story helps donors, partners, and community leaders see where collaboration can deepen results.',
    icon: createIcon('M8 12h8M12 8v8M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z'),
  },
]

function createIcon(path) {
  return defineComponent({
    setup() {
      return () =>
        h(
          'svg',
          {
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            'stroke-width': '2',
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            'aria-hidden': 'true',
          },
          [h('path', { d: path })],
        )
    },
  })
}
</script>
