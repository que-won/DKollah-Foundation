<template>
  <main class="history-page">
    <section class="history-hero" aria-labelledby="history-title">
      <div v-if="heroImage?.image" class="history-hero__image">
        <img :src="heroImage.image" :alt="heroImage.altText || ''">
      </div>
      <div class="history-hero__content">
        <p class="history-eyebrow">Our history</p>
        <h1 id="history-title">Standing with communities, one generation at a time</h1>
        <p>
          DKollah Foundation began with a simple belief: every child, family, and community deserves
          practical support, dignity, and the chance to build a stronger future.
        </p>
      </div>
    </section>

    <section class="history-intro" aria-label="Foundation story">
      <div>
        <p class="section-kicker">From purpose to action</p>
        <h2>A legacy shaped by service</h2>
      </div>
      <div class="history-intro__copy">
        <p>
          Inspired by organizations that have turned compassion into long-term impact, our story is
          rooted in listening first, responding with care, and building programs around real needs.
        </p>
        <p>
          As we grow, our work remains focused on helping children learn, supporting families in
          moments of hardship, and partnering with local leaders who know their communities best.
        </p>
      </div>
    </section>

    <section class="timeline-section" aria-labelledby="timeline-title">
      <div class="section-heading">
        <p class="section-kicker">Milestones</p>
        <h2 id="timeline-title">The road we are building</h2>
      </div>

      <div class="timeline">
        <article v-for="item in milestones" :key="item.title" class="timeline-item">
          <span class="timeline-item__year">{{ item.year }}</span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="history-promise" :class="{ 'history-promise--no-image': !promiseImage?.image }" aria-labelledby="promise-title">
      <div v-if="promiseImage?.image" class="history-promise__media">
        <img :src="promiseImage.image" :alt="promiseImage.altText || ''" loading="lazy">
      </div>
      <div class="history-promise__content">
        <p class="section-kicker">Our promise</p>
        <h2 id="promise-title">The future is part of our history</h2>
        <p>
          Our next chapter is about deepening trust, expanding access to education and care, and
          helping more young people see opportunity where hardship once stood.
        </p>
        <RouterLink class="history-button" to="/donate">Support the work</RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { historyImages } from '@/data/content'

const heroImage = computed(() => historyImages.find((image) => image.slug === 'history-hero'))
const promiseImage = computed(() => historyImages.find((image) => image.slug === 'history-promise'))

const milestones = [
  {
    year: 'Origin',
    title: 'A need becomes a calling',
    description:
      'The foundation starts from a commitment to respond to visible needs with compassion, consistency, and respect.',
  },
  {
    year: 'Growth',
    title: 'Community partnerships take shape',
    description:
      'Local relationships help guide support toward children, families, schools, and neighbors facing difficult seasons.',
  },
  {
    year: 'Today',
    title: 'Service continues with purpose',
    description:
      'Programs continue to focus on practical help, education, and a future where every person can participate with dignity.',
  },
  {
    year: 'Next',
    title: 'A wider circle of impact',
    description:
      'The foundation is building toward stronger outreach, deeper accountability, and more opportunities for lasting change.',
  },
]
</script>

<style scoped>
.history-page {
  color: #1f2933;
  background: #fffdf7;
}

.history-hero {
  position: relative;
  min-height: min(720px, 88vh);
  display: grid;
  align-items: end;
  overflow: hidden;
  background: #0A3B5F;
}

.history-hero__image {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.history-hero__image::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(10, 59, 95, 0.86), rgba(10, 59, 95, 0.42) 52%, rgba(10, 59, 95, 0.12));
  content: '';
}

.history-hero__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.02);
}

.history-hero__content {
  position: relative;
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
  padding: 136px 0 88px;
  color: #ffffff;
}

.history-eyebrow,
.section-kicker {
  margin: 0 0 14px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.history-hero h1 {
  max-width: 760px;
  margin: 0;
  font-size: clamp(2.7rem, 7vw, 6.6rem);
  line-height: 0.98;
  letter-spacing: 0;
}

.history-hero p:last-child {
  max-width: 620px;
  margin: 24px 0 0;
  font-size: clamp(1.05rem, 2vw, 1.32rem);
  line-height: 1.65;
}

.history-intro,
.timeline-section,
.history-promise {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.history-intro {
  display: grid;
  grid-template-columns: minmax(220px, 0.85fr) minmax(0, 1.15fr);
  gap: 56px;
  padding: 88px 0 72px;
}

.section-kicker {
  color: #c2410c;
}

.history-intro h2,
.section-heading h2,
.history-promise h2 {
  margin: 0;
  color: #102a43;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.08;
  letter-spacing: 0;
}

.history-intro__copy {
  display: grid;
  gap: 20px;
}

.history-intro__copy p,
.timeline-item p,
.history-promise p {
  margin: 0;
  color: #52606d;
  font-size: 1.05rem;
  line-height: 1.8;
}

.timeline-section {
  padding: 24px 0 96px;
}

.section-heading {
  max-width: 680px;
  margin-bottom: 40px;
}

.timeline {
  display: grid;
  gap: 18px;
}

.timeline-item {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 28px;
  padding: 28px;
  border: 1px solid #eadfc8;
  border-radius: 8px;
  background: #ffffff;
}

.timeline-item__year {
  color: #b42318;
  font-size: 0.9rem;
  font-weight: 800;
  text-transform: uppercase;
}

.timeline-item h3 {
  margin: 0 0 10px;
  color: #102a43;
  font-size: 1.35rem;
  line-height: 1.25;
}

.history-promise {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 0.8fr);
  gap: 48px;
  align-items: center;
  padding: 0 0 104px;
}

.history-promise--no-image {
  grid-template-columns: 1fr;
}

.history-promise__media {
  position: relative;
  min-height: 440px;
  overflow: hidden;
  border-radius: 8px;
}

.history-promise__media::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(10, 59, 95, 0.06), rgba(10, 59, 95, 0.28));
  content: '';
}

.history-promise__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.history-promise__content {
  display: grid;
  justify-items: start;
  gap: 20px;
}

.history-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 6px;
  background: #EA580C;
  color: #ffffff;
  font-weight: 800;
  text-decoration: none;
}

.history-button:hover {
  background: #C2410C;
}

@media (max-width: 820px) {
  .history-hero {
    min-height: 78vh;
  }

  .history-hero__content {
    padding: 112px 0 64px;
  }

  .history-intro,
  .history-promise {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .history-intro {
    padding: 64px 0 56px;
  }

  .timeline-section {
    padding-bottom: 72px;
  }

  .timeline-item {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 22px;
  }

  .history-promise__media {
    min-height: 320px;
  }
}
</style>
