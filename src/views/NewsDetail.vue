<template>
  <div v-if="article" class="bg-slate-50 text-slate-900">
    <section class="relative overflow-hidden bg-[#0f4b6c] text-white">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_40%)]"></div>
      <div class="relative mx-auto flex min-h-[420px] max-w-7xl flex-col justify-end px-4 py-20 sm:px-6 lg:px-8">
        <RouterLink
          to="/news"
          class="mb-6 inline-flex w-fit items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
        >
          ← Back to news
        </RouterLink>

        <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Foundation news</p>
        <h1 class="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
          {{ article.title }}
        </h1>
        <p class="mt-5 max-w-3xl text-lg leading-8 text-blue-50">
          {{ article.excerpt }}
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <span class="rounded-full bg-cyan-400/20 px-4 py-2 text-sm font-semibold text-cyan-100">
            {{ article.category }}
          </span>
          <span class="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
            {{ article.date }}
          </span>
          <span class="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
            {{ article.author }}
          </span>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <img
            :src="article.image"
            :alt="article.title"
            class="h-[360px] w-full rounded-3xl object-cover shadow-lg"
          />
        </div>

        <div class="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#32B9E8]">Why it matters</p>
          <p class="mt-4 text-lg leading-8 text-slate-700">
            {{ article.highlight }}
          </p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div class="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 lg:p-10">
        <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#32B9E8]">News article</p>
        <div class="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p v-for="paragraph in article.content" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#32B9E8]">Related news</p>
          <h2 class="mt-2 text-3xl font-black text-[#0A3B5F]">More updates from the foundation</h2>
        </div>
      </div>

      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <RouterLink
          v-for="item in relatedArticles"
          :key="item.slug"
          :to="{ name: 'NewsDetail', params: { slug: item.slug } }"
          class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <h3 class="text-xl font-bold text-[#0A3B5F]">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-slate-600">{{ item.excerpt }}</p>
        </RouterLink>
      </div>
    </section>
  </div>

  <div v-else class="mx-auto max-w-4xl px-6 py-20 text-center sm:px-8 lg:px-16">
    <h1 class="text-3xl font-black text-slate-900">Article not found</h1>
    <p class="mt-4 text-lg text-slate-600">The article you requested is not available yet.</p>
    <RouterLink to="/news" class="mt-8 inline-flex rounded-full bg-[#0f4b6c] px-6 py-3 text-sm font-semibold text-white">
      Return to news
    </RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { newsItems } from '@/data/content'

const route = useRoute()

const article = computed(() => newsItems.find((item) => item.slug === route.params.slug) || null)

const relatedArticles = computed(() => {
  if (!article.value) return newsItems.slice(0, 3)
  return newsItems.filter((item) => item.slug !== article.value.slug).slice(0, 3)
})
</script>
