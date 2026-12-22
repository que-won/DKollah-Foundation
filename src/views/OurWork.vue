<template>
  <main class="work-page">
    <section
    class="relative isolate flex min-h-[420px] w-full items-end overflow-hidden border-t-4 border-sky-500 pb-8 md:min-h-[560px] md:pb-12"
    aria-labelledby="about-banner-title"
  >
    <img
      class="absolute inset-0 -z-20 h-full w-full object-cover"
      src="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/medium-shot-community-working-together.jpg_brev0d.jpg"
      alt="DKollah Foundation for Hope and Development"
    />

    <div class="absolute inset-0 -z-10 bg-slate-950/45"></div>

    <div class="mx-6 w-full max-w-[480px] bg-[#0f4b6c]/95 px-8 py-7 text-white shadow-2xl sm:mx-12 sm:px-10 sm:py-8 lg:ml-24 roundexl">
      <h1 id="about-banner-title" class="text-4xl font-extrabold leading-none tracking-normal sm:text-5xl lg:text-6xl">
       Our Projects
      </h1>
      <p class="mt-6 max-w-[360px] text-xl font-bold leading-tight text-white sm:text-xxl">
        DKollah Foundation for Hope and Development
      </p>
      <span class="mt-2 block text-[9px] leading-snug text-white/85 sm:text-[13px]">
        our project is to help community access school supplies, learning support, mentoring,
      </span>
    </div>
  </section>

    <section class="work-intro section-padding" aria-labelledby="work-intro-title">
      <div class="container work-intro__grid">
        <div>
          <div class="work-rule" aria-hidden="true"></div>
          <h2 id="work-intro-title">How we help</h2>
        </div>
        <div class="work-intro__copy">
          <p>
            We go where support can make a direct difference: classrooms,
            households, community spaces, and moments of urgent need. Our work
            is shaped with local partners, caregivers, volunteers, and the
            children whose futures are at stake.
          </p>
          <p>
            Together, we create practical solutions that respond now while
            helping families build stronger pathways for tomorrow.
          </p>
        </div>
      </div>
    </section>

    <section class="work-programmes section-padding" aria-labelledby="programmes-title">
      <div class="container">
        <div class="work-section-heading">
          <div class="work-rule" aria-hidden="true"></div>
          <h2 id="programmes-title">Our Projects</h2>
        </div>

        <div class="work-card-grid">
          <RouterLink
            v-for="project in projects"
            :key="project.slug"
            :to="{ name: 'ProjectDetail', params: { slug: project.slug } }"
            class="project-card group overflow-hidden rounded-3xl bg-white text-slate-900 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div class="project-card__image-wrapper relative overflow-hidden">
              <img
                :src="project.coverImage"
                :alt="project.title"
                class="project-card__image h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span class="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-800 shadow">
                {{ project.status || 'Active' }}
              </span>
              <div class="project-card__label absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-5 py-4 text-white">
                <p class="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">Project</p>
                <h3 class="mt-2 text-xl font-black leading-tight">{{ project.title }}</h3>
              </div>
            </div>

            <div class="project-card__body p-6">
              <p class="text-sm leading-7 text-slate-600">{{ project.description }}</p>
              <div class="mt-5 flex items-center justify-between gap-3 text-sm font-semibold text-[#0f4b6c]">
                <span>View details</span>
                <span aria-hidden="true">→</span>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="work-approach" aria-labelledby="approach-title">
      <div class="container work-approach__grid">
        <div class="work-approach__copy">
          <div class="work-rule" aria-hidden="true"></div>
          <h2 id="approach-title">A child-centred approach</h2>
          <p>
            We believe children deserve more than emergency help. They deserve
            relationships, systems, and opportunities that protect their rights
            and strengthen their future.
          </p>
          <ul>
            <li>We listen to children, caregivers, and community leaders.</li>
            <li>We design support around clear needs and measurable outcomes.</li>
            <li>We work with partners who share accountability and compassion.</li>
            <li>We keep dignity, safety, and learning at the centre of every programme.</li>
          </ul>
        </div>
        <div class="work-approach__panel">
          <strong>Every child deserves a fair chance.</strong>
          <p>
            Your support helps us turn that belief into meals, books, mentoring,
            safety, and care for children who need someone in their corner.
          </p>
          <RouterLink to="/partner">Partner with us</RouterLink>
        </div>
      </div>
    </section>
    
  </main>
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
</template>

<script setup>
import { projects } from '@/data/content'
import CTASection from '@/components/sections/CTASection.vue'
</script>

<style scoped>
.work-page {
  background: #ffffff;
  color: #101820;
}






.work-rule {
  margin-top: 50px;
  width: 48px;
  height: 4px;
  margin-bottom: 0.7rem;
  background: #34c0f7;
}

.work-intro__grid,
.work-approach__grid {
   margin-top: 150px;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 6vw, 5rem);
}

.work-intro h2,
.work-programmes h2,
.work-approach h2 {
  margin: 0;
  color: #101820;
  font-size: clamp(2rem, 4vw, 3.4rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.work-intro__copy {
  display: grid;
  gap: 1rem;
}

.work-intro__copy p,
.work-card-grid p,
.work-approach p,
.work-approach li {
  margin: 0;
  color: #36413d;
  font-size: 1rem;
  line-height: 1.7;
}

.work-programmes {
  background: #34c0f7;
  margin-top: 150px;
}

.work-section-heading {
  max-width: 760px;
  margin-bottom: 1.4rem;
}

.work-card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.project-card {
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
  border-radius: 1.5rem;
  background: #ffffff;
  min-height: 420px;
  padding: 1rem;
}

.project-card__image-wrapper {
  position: relative;
  min-height: 240px;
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

@media (max-width: 900px) {
  .work-card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .work-card-grid {
    grid-template-columns: 1fr;
  }
}

.project-card__body p {
  margin: 0;
  color: #4f5d6a;
}

.project-card__body span {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.project-card:hover .project-card__image {
  transform: scale(1.04);
}

.work-approach {
  padding: clamp(2.5rem, 6vw, 5rem) 0;
  background: #ffffff;
}

.work-approach__copy {
  display: grid;
  align-content: start;
}

.work-approach__copy p {
  margin-top: 1rem;
}

.work-approach ul {
  display: grid;
  gap: 0.85rem;
  margin: 1.2rem 0 0;
  padding: 0;
  list-style: none;
}

.work-approach li {
  position: relative;
  padding-left: 1.55rem;
  font-weight: 750;
}

.work-approach li::before {
  position: absolute;
  top: 0.58rem;
  left: 0;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  background: #34c0f7;
  content: "";
}

.work-approach__panel {
  align-self: stretch;
  display: grid;
  align-content: center;
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 8px;
  background: #101820;
  color: #ffffff;
}

.work-approach__panel strong {
  color: #ffffff;
  font-size: clamp(1.65rem, 3vw, 2.4rem);
  font-weight: 950;
  line-height: 1.1;
  text-transform: uppercase;
}

.work-approach__panel p {
  margin-top: 1rem;
  color: rgba(255, 255, 255, 0.86);
}

@media (max-width: 1020px) {
  .work-card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .work-hero,
  .work-hero__content {
    min-height: 560px;
  }

  .work-intro__grid,
  .work-approach__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .work-card-grid {
    grid-template-columns: 1fr;
  }

  .work-hero h1 {
    font-size: clamp(2.35rem, 13vw, 3.8rem);
  }
}
</style>
<style scoped>
section:first-of-type ~ section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: min(100% - 2rem, 1200px);
  margin-inline: auto;
}

section:first-of-type ~ section > * {
  position: relative;
  z-index: 1;
}

section:first-of-type ~ section::before,
section:first-of-type ~ section::after {
  content: "";
  position: absolute;
  pointer-events: none;
  z-index: 0;
}

section:first-of-type ~ section::before {
  width: clamp(7rem, 18vw, 15rem);
  aspect-ratio: 1;
  border-radius: 9999px;
  background:
    radial-gradient(circle at center, rgba(14, 165, 233, 0.16) 0 38%, transparent 39%),
    radial-gradient(circle at center, rgba(220, 38, 38, 0.12) 0 62%, transparent 63%);
}

section:first-of-type ~ section::after {
  width: clamp(10rem, 28vw, 22rem);
  height: clamp(6rem, 14vw, 12rem);
  transform: rotate(-12deg);
  border-radius: 1.25rem;
  background: linear-gradient(135deg, rgba(20, 184, 166, 0.12), rgba(14, 75, 108, 0.1));
}

section:first-of-type ~ section:nth-of-type(odd)::before {
  top: 1.5rem;
  right: -4rem;
}

section:first-of-type ~ section:nth-of-type(odd)::after {
  bottom: -4rem;
  left: -5rem;
}

section:first-of-type ~ section:nth-of-type(even)::before {
  bottom: 1.5rem;
  left: -4rem;
}

section:first-of-type ~ section:nth-of-type(even)::after {
  top: -4rem;
  right: -5rem;
  transform: rotate(14deg);
}

section:first-of-type ~ section + section {
  margin-top: 1.5rem;
}

@media (min-width: 768px) {
  section:first-of-type ~ section {
    width: min(100% - 4rem, 1200px);
  }

  section:first-of-type ~ section + section {
    margin-top: 2rem;
  }
}

@media (min-width: 1024px) {
  section:first-of-type ~ section {
    width: min(100% - 6rem, 1200px);
  }

  section:first-of-type ~ section + section {
    margin-top: 2.5rem;
  }
}
</style>
