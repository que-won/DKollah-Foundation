<template>
  <div class="min-h-screen bg-slate-50">
    <section class="bg-[#0A3B5F] text-white">
      <div class="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-16">
        <div class="max-w-3xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-[#7dd3fc]">
            Media Gallery
          </p>
          <h1 class="mt-4 text-4xl font-black sm:text-5xl">
            A closer look at our work in photos and videos
          </h1>
          <p class="mt-6 text-lg text-slate-200">
            Explore moments from our programs, community outreach, and impact stories.
            Switch between photo and video collections to view or watch the latest highlights.
          </p>
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="rounded-full border px-5 py-2.5 text-sm font-semibold transition-all"
            :class="activeTab === tab.id
              ? 'border-[#34c0f7] bg-[#34c0f7] text-[#06283f] shadow-lg'
              : 'border-white/30 bg-white/10 text-white hover:bg-white/20'"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
      <div v-if="activeTab === 'photos'" class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <button
          v-for="item in photos"
          :key="item.title"
          type="button"
          class="group overflow-hidden bg-white text-left shadow-sm transition-transform hover:-translate-y-1"
          @click="openMedia(item, 'photo')"
        >
          <img :src="item.image" :alt="item.title" class="h-72 w-full object-cover" />
          <div v-if="item.title || item.description" class="p-4">
            <h2 v-if="item.title" class="text-lg font-bold text-slate-900">{{ item.title }}</h2>
            <p v-if="item.description" class="mt-2 text-sm leading-6 text-slate-600">{{ item.description }}</p>
          </div>
        </button>
      </div>

      <div v-else class="grid gap-4 lg:grid-cols-2">
        <button
          v-for="item in videos"
          :key="item.title"
          type="button"
          class="group overflow-hidden bg-white text-left shadow-sm transition-transform hover:-translate-y-1"
          @click="openMedia(item, 'video')"
        >
          <div class="aspect-video bg-slate-950">
            <iframe
              :src="item.url"
              :title="item.title"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              class="h-full w-full"
            />
          </div>
          <div v-if="item.title || item.description" class="p-4">
            <h2 v-if="item.title" class="text-lg font-bold text-slate-900">{{ item.title }}</h2>
            <p v-if="item.description" class="mt-2 text-sm leading-6 text-slate-600">{{ item.description }}</p>
          </div>
        </button>
      </div>
    </section>

    <div
      v-if="selectedMedia"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 px-4 py-6"
      @click.self="closeMedia"
    >
      <div class="relative w-full max-w-5xl rounded-none bg-white shadow-2xl">
        <button
          type="button"
          class="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-slate-800"
          @click="closeMedia"
        >
          Close
        </button>

        <div v-if="selectedMedia.type === 'photo'" class="bg-black">
          <img :src="selectedMedia.image" :alt="selectedMedia.title" class="max-h-[80vh] w-full object-contain" />
        </div>

        <div v-else class="aspect-video bg-black">
          <iframe
            :src="selectedMedia.url"
            :title="selectedMedia.title"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            class="h-full w-full"
          />
        </div>

        <div v-if="selectedMedia.title || selectedMedia.description" class="border-t border-slate-200 bg-white p-4">
          <h3 v-if="selectedMedia.title" class="text-lg font-bold text-slate-900">{{ selectedMedia.title }}</h3>
          <p v-if="selectedMedia.description" class="mt-2 text-sm leading-6 text-slate-600">{{ selectedMedia.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'photos', label: 'View Photos' },
  { id: 'videos', label: 'Watch Videos' },
]

const activeTab = ref('photos')
const selectedMedia = ref(null)

const openMedia = (item, type) => {
  selectedMedia.value = { ...item, type }
}

const closeMedia = () => {
  selectedMedia.value = null
}

const photos = [
  {
    title: 'Community outreach day',
    description: 'A day of care, support, and shared hope.',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Education support session',
    description: 'Learning, encouragement, and brighter futures.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Health and wellness drive',
    description: 'Practical care for families and communities.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'School supply distribution',
    description: '',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Community garden project',
    description: '',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Emergency response support',
    description: '',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80',
  },
]

const videos = [
  {
    title: 'Impact highlights',
    description: 'A quick look at our recent community work.',
    url: 'https://www.youtube.com/embed/ScMzIvxBSi4',
  },
  {
    title: 'Behind the scenes',
    description: '',
    url: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
  },
  {
    title: 'Program overview',
    description: '',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    title: 'Community voices',
    description: '',
    url: 'https://www.youtube.com/embed/9bZkp7q19f0',
  },
  {
    title: 'Volunteer journey',
    description: '',
    url: 'https://www.youtube.com/embed/2Vv-BfVoq4g',
  },
  {
    title: 'Stories of change',
    description: '',
    url: 'https://www.youtube.com/embed/kJQP7kiw5Fk',
  },
]
</script>
