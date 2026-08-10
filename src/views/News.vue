<template>
  <main class="news-page">
    <section
      class="relative isolate flex min-h-[420px] w-full items-end overflow-hidden border-t-4 border-sky-500 pb-8 md:min-h-[560px] md:pb-12"
      aria-labelledby="about-banner-title"
    >
      <img
        class="absolute inset-0 -z-20 h-full w-full object-cover"
        src="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Impact3_wluou9.png"
        alt="DKollah Foundation for Hope and Development"
      />

      <div class="absolute inset-0 -z-10 bg-slate-950/45"></div>

      <div class="mx-6 w-full max-w-[680px] bg-[#0f4b6c]/95 px-8 py-7 text-white shadow-2xl sm:mx-12 sm:px-10 sm:py-8 lg:ml-24">
        <h1 id="about-banner-title" class="text-5xl font-extrabold leading-none tracking-normal sm:text-6xl lg:text-7xl">
          Latest News
        </h1>
        <p class="mt-6 max-w-[560px] text-2xl font-bold leading-tight text-white sm:text-3xl">
          DKollah Foundation for Hope and Development
        </p>
        <span class="mt-2 block text-lg leading-snug text-white/85 sm:text-xl">
          Get the latest updates, stories, and announcements from the foundation.
        </span>
      </div>
    </section>

    <section class="news-hero">
      <p class="news-kicker">Dkollah Foundation for Hope and Developmenty News</p>
      <h1>Latest updates from DKollah Foundation</h1>
      <p>
        Follow announcements, community stories, program updates, and upcoming
        opportunities to support the foundation's work.
      </p>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="item in newsItems"
          :key="item.slug"
          class="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="overflow-hidden">
            <img
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              class="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div class="flex flex-1 flex-col p-6">
            <div class="mb-4 flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-[#32B9E8]/15 px-3 py-1 text-xs font-bold text-[#087EA4]">
                {{ item.category }}
              </span>
              <span class="text-xs font-bold uppercase tracking-wide text-slate-500">
                {{ item.date }}
              </span>
            </div>
            <h2 class="text-xl font-bold leading-snug text-[#0A3B5F]">{{ item.title }}</h2>
            <p class="mt-3 flex-1 text-sm leading-6 text-slate-600">{{ item.excerpt }}</p>
            <RouterLink
              :to="{ name: 'NewsDetail', params: { slug: item.slug } }"
              class="mt-6 inline-flex w-fit items-center justify-center rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#0A3B5F] transition hover:border-[#32B9E8] hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-100"
            >
              Read Article
            </RouterLink>
          </div>
        </article>
      </div>
    </section>

    <section class="relative overflow-hidden border-t-4 border-[#0f4b6c] bg-white px-6 py-20 sm:px-8 lg:px-16">
      <div class="pointer-events-none absolute right-0 top-0 hidden h-full w-[42%] -skew-x-12 bg-cyan-50 lg:block"></div>
      <div class="pointer-events-none absolute left-28 top-1/2 hidden h-16 w-16 -translate-y-1/2 rotate-45 bg-red-100/70 md:block"></div>

      <div class="relative mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-extrabold leading-tight tracking-normal text-slate-900 sm:text-4xl">
          Stay Updated
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-700 sm:text-lg">
          Subscribe to our newsletter for updates on our programs and initiatives.
        </p>

        <div class="mt-8">
          <form class="mx-auto flex max-w-[520px] flex-col gap-3 sm:flex-row">
            <label class="sr-only" for="team-newsletter-email">Email address</label>
            <input
              id="team-newsletter-email"
              type="email"
              placeholder="Enter your email"
              class="min-h-11 flex-1 rounded-md border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-[#0f4b6c] focus:ring-2 focus:ring-[#0f4b6c]/20"
            />
            <button
              type="submit"
              class="min-h-11 rounded-md bg-[#073b5a] px-6 text-sm font-bold text-white transition hover:bg-[#0f4b6c]"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>

    <CTASection
      title="Make a Difference Today"
      subtitle="Your support helps us continue our mission to build hope and development in communities that need it most."
      primaryCTA="Donate Now"
      secondaryCTA="Learn More"
      backgroundImage="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg"
    />
  </main>
</template>

<script setup>
import CTASection from '@/components/sections/CTASection.vue'
import { newsItems } from '@/data/content'
</script>

<style scoped>
.news-page {
  min-height: 70vh;
  background: #f8faf7;
  color: #17211b;
}

.news-hero {
  width: min(960px, 100%);
  margin: 0 auto;
  padding: 120px 24px 88px;
}

.news-kicker {
  margin: 0 0 12px;
  color: #32B9E8;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.news-hero h1 {
  max-width: 760px;
  margin: 0 0 18px;
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  line-height: 1.05;
}

.news-hero p:last-child {
  max-width: 680px;
  margin: 0;
  color: #5e6c63;
  font-size: 1.08rem;
  line-height: 1.7;
}
</style>
