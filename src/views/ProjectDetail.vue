<template>
  <main class="project-detail">
    <section class="project-hero" :style="heroStyle">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <RouterLink class="back-link" to="/projects">Back to all projects</RouterLink>
        <p class="eyebrow">Project spotlight</p>
        <h1>{{ project.title }}</h1>
        <p class="hero-summary">{{ project.summary }}</p>
        <div class="project-tags">
          <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </section>

    <section class="project-focus section-shell">
      <p class="eyebrow">Project focus</p>
      <h2>{{ project.title }}</h2>
      <p>{{ project.focus }}</p>
    </section>

    <section class="project-detail-banner section-shell">
      <div class="detail-banner">
        <p class="eyebrow">{{ project.detail.kicker }}</p>
        <h2>{{ project.detail.heading }}</h2>
      </div>
    </section>

    <section class="project-details section-shell">
      <div class="detail-copy">
        <p v-for="paragraph in detailIntroParagraphs" :key="paragraph">
          {{ paragraph }}
        </p>
      </div>

      <div class="project-highlight">
        <div class="highlight-image">
          <img :src="splitImage" :alt="`${project.title} highlight image`" />
        </div>
        <div class="highlight-copy">
          <p class="eyebrow">Project highlight</p>
          <h3>{{ project.detail.kicker }}</h3>
          <p>{{ detailHighlightText }}</p>
        </div>
      </div>

      <div class="detail-copy continuation">
        <p v-for="paragraph in detailContinueParagraphs" :key="paragraph">
          {{ paragraph }}
        </p>
        <p v-if="showFinalClosing" class="strong">
          {{ project.detail.closing }}
        </p>
      </div>
    </section>

    <section class="project-overview section-shell">
      <p class="eyebrow">Project overview</p>
      <h2>What this project is doing</h2>
      <p>{{ project.overview }}</p>

      <div class="overview-grid">
        <article v-for="card in project.cards" :key="card.title" class="overview-card">
          <h3>{{ card.title }}</h3>
          <p>{{ card.text }}</p>
        </article>

        <aside class="why-card">
          <p class="eyebrow">Why it matters</p>
          <p>{{ project.why }}</p>
          <ul>
            <li v-for="item in project.impact" :key="item">{{ item }}</li>
          </ul>
        </aside>
      </div>
    </section>

    <section class="related-section section-shell">
      <div>
        <p class="eyebrow">Related projects</p>
        <h2>Explore more work</h2>
      </div>

      <div class="link-card-grid">
        <RouterLink
          v-for="related in relatedProjects"
          :key="related.slug"
          class="project-link-card"
          :to="`/projects/${related.slug}`"
        >
          <div class="project-card-image">
            <img :src="related.image || bannerBySlug[related.slug] || defaultHero" :alt="related.title" />
            <div class="project-card-overlay">
              <span>Project</span>
              <h3>{{ related.title }}</h3>
            </div>
          </div>
          <p>{{ related.summary }}</p>
          <div class="card-action">
            <strong>View details</strong>
            <span aria-hidden="true">-&gt;</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="project-all-links section-shell">
      <div class="all-projects-intro">
        <p class="eyebrow">Project quick links</p>
        <h2>See other available projects</h2>
        <p>Jump to other active projects or return to our work page for a faster browse experience.</p>
      </div>
      <div class="project-link-list">
        <RouterLink
          v-for="quick in projects"
          :key="quick.slug"
          :to="{ name: 'ProjectDetail', params: { slug: quick.slug } }"
          class="project-quick-link"
        >
          {{ quick.title }}
        </RouterLink>
        <RouterLink to="/our-work" class="project-quick-link project-quick-link--cta">
          View all projects
        </RouterLink>
      </div>
    </section>

    <section class="support-section section-shell">
      <div>
        <p class="eyebrow">Support this work</p>
        <h2>Stand with the community</h2>
      </div>

      <div class="link-card-grid">
        <a v-for="link in project.supportLinks" :key="link.title" class="project-link-card" :href="link.href">
          <div class="project-card-image">
            <img :src="link.image || bannerForProject" :alt="link.title" />
            <div class="project-card-overlay">
              <span>{{ link.kicker }}</span>
              <h3>{{ link.title }}</h3>
            </div>
          </div>
          <p>{{ link.text }}</p>
          <div class="card-action">
            <strong>Learn more</strong>
            <span aria-hidden="true">-&gt;</span>
          </div>
        </a>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const defaultHero =
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604331/26_celebration_14_hlvmsr.jpg'

const projectBanners = {
  slippersDonation:
    'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604331/26_celebration_14_hlvmsr.jpg',
  education:
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1600&q=80'
}

const bannerBySlug = {
  'children-slippers-donation': projectBanners.slippersDonation,
  'slippers-donation': projectBanners.slippersDonation,
  'education-support': projectBanners.education,
  education: projectBanners.education
}

const defaultSupportLinks = [
  {
    kicker: 'Give',
    title: 'Support a project',
    text: 'Help DKOLLAH Foundation continue practical community work for children, youth, and families.',
    href: '/donate'
  },
  {
    kicker: 'Partner',
    title: 'Join the mission',
    text: 'Connect with the Foundation to support outreach, sponsorships, volunteer work, and local impact.',
    href: '/take-action'
  }
]

const projects = [
  {
    slug: 'children-slippers-donation',
    aliases: ['slippers-donation', 'gbehyi-guawin-slippers-donation', 'children-donation'],
    title: 'July 26 Gives away',
    summary:
      'On July 26, 2026, children in Gbehyi Guawin, Nimba received a special donation of slippers as the Unity Sport Tournament concluded.',
    focus:
      'The donation extended the spirit of compassion beyond the games, ensuring the tournament touched lives both on and off the field.',
    image: projectBanners.slippersDonation,
    tags: ['Gbehyi Guawin, Nimba', 'July 26, 2026', 'Children support'],
    media: {
      videoUrl: '',
      videoPoster: projectBanners.slippersDonation,
      videoTitle: 'July 26 Gives away story',
      videoText:
        'A visual space for the July 26 donation, showing the children, families, and community spirit around the gift.',
      photos: [
        {
          src: projectBanners.slippersDonation,
          alt: 'Children smiling together',
          caption: 'Children receiving care and attention beyond the tournament'
        },
        {
          src: defaultHero,
          alt: 'Children gathered in a community setting',
          caption: 'Compassion, dignity, and practical community support'
        }
      ]
    },
    detail: {
      kicker: 'Children support',
      heading: 'Extending compassion beyond the tournament field',
      paragraphs: [
        'The Unity Sport Tournament concluded with a heartfelt gesture on July 26, 2026, as children in Gbehyi Guawin, Nimba received a special donation of slippers. This gift extended the spirit of compassion beyond the games, ensuring the event touched lives both on and off the field.',
        'For the children who received the donation, the slippers represented more than a simple gift. They were a sign of care, dignity, and inclusion, reminding families that the Foundation\'s work is rooted in practical support as well as community celebration.',
        'The initiative was made possible through the generous support of Mr. Daniel Y. Kollah, CEO and Executive Director of the DKOLLAH Foundation, whose vision and sponsorship transformed the tournament into a memorable celebration of unity, recognition, and community upliftment.'
      ],
      closing:
        'By pairing sport with direct support for children, the Foundation helped turn a community event into a lasting act of kindness.'
    },
    overview:
      'This project provided slippers to children in Gbehyi Guawin, extending the Unity Sport Tournament\'s impact through compassion, dignity, and practical community care.',
    cards: [
      {
        title: 'Children reached',
        text: 'Children received slippers as a practical gift that supported dignity, comfort, and care beyond the tournament activities.'
      },
      {
        title: 'Sponsored support',
        text: 'Mr. Daniel Y. Kollah\'s sponsorship helped transform the event into a broader celebration of unity and community upliftment.'
      }
    ],
    why:
      'Small acts of practical support can leave a meaningful impact when they are delivered with compassion and community purpose.',
    impact: ['Child dignity', 'Community compassion', 'Practical support'],
    related: ['education-support'],
    supportLinks: defaultSupportLinks
  },
  {
    slug: 'education-support',
    aliases: ['education', 'school-support', 'student-support'],
    title: 'Education Support',
    summary:
      'Education support helps children stay in school by reducing the financial and social barriers that keep families from sustaining learning.',
    focus:
      'This project supports vulnerable students with learning materials, encouragement, and community follow-up so they can remain enrolled and motivated.',
    image: projectBanners.education,
    tags: ['Children and youth', 'Education', 'Community support'],
    media: {
      videoUrl: '',
      videoPoster: projectBanners.education,
      videoTitle: 'Education support story',
      videoText: 'A visual space for classroom support, student encouragement, and learning materials.',
      photos: [
        {
          src: projectBanners.education,
          alt: 'Students learning in a classroom',
          caption: 'Helping children remain enrolled and prepared to learn'
        },
        {
          src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
          alt: 'Books and classroom materials',
          caption: 'Learning materials that reduce school barriers'
        }
      ]
    },
    detail: {
      kicker: 'Education for children',
      heading: 'Keeping children learning, confident, and supported',
      paragraphs: [
        'For many families, the cost of school supplies, uniforms, transportation, and basic learning materials can interrupt a child\'s education. The Education Support project responds to those barriers by helping children access the practical tools they need to participate fully in school.',
        'The project also recognizes that education is not only about materials. Children need encouragement, role models, and a community that believes in their future. Through mentoring and family engagement, students receive support that strengthens confidence and helps them stay committed to learning.',
        'By helping children remain in school, the project contributes to long-term opportunity for families and communities. Every child who continues learning gains a stronger chance to build skills, make informed choices, and participate meaningfully in society.'
      ],
      closing:
        'A child who is supported in school is better prepared to build a stable, hopeful future.'
    },
    overview:
      'This project combines school materials, mentoring, and family engagement so children can remain enrolled and supported through every stage of learning.',
    cards: [
      {
        title: 'Student support',
        text: 'We provide books, stationery, and learning tools for children facing financial barriers.'
      },
      {
        title: 'Mentoring',
        text: 'Volunteer mentors guide students through school challenges and confidence-building activities.'
      }
    ],
    why:
      'Consistent school support helps reduce dropout rates, increase confidence, and create better opportunities for children and their families.',
    impact: ['School supplies', 'Learning support', 'Mentorship'],
    related: ['children-slippers-donation'],
    supportLinks: defaultSupportLinks
  }
]

const normalizeSlug = (value = '') =>
  value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const titleFromSlug = (slug) =>
  slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const currentSlug = computed(() =>
  normalizeSlug(route.params.slug || route.params.id || route.params.project || '')
)

const project = computed(() => {
  const match = projects.find(
    (item) => item.slug === currentSlug.value || item.aliases.includes(currentSlug.value)
  )

  if (match) return match

  const title = titleFromSlug(currentSlug.value) || 'Community Project'

  return {
    slug: currentSlug.value || 'community-project',
    aliases: [],
    title,
    summary:
      'This project supports the DKOLLAH Foundation mission by responding to community needs with practical service, local participation, and long-term care.',
    focus:
      'The project is shaped around the people it serves, with attention to dignity, inclusion, and sustainable community benefit.',
    image: defaultHero,
    tags: ['Community support', 'Active', 'DKOLLAH Foundation'],
    media: {
      videoUrl: '',
      videoPoster: defaultHero,
      videoTitle: `${title} story`,
      videoText: 'A visual space for project photos, video, and community moments.',
      photos: [
        {
          src: defaultHero,
          alt: `${title} project photo`,
          caption: 'Community-centered service and practical support'
        },
        {
          src: projectBanners.community,
          alt: `${title} community photo`,
          caption: 'Local participation and shared progress'
        }
      ]
    },
    detail: {
      kicker: title,
      heading: `Strengthening communities through ${title.toLowerCase()}`,
      paragraphs: [
        'Every DKOLLAH Foundation project begins with a practical need identified within the community. The work is designed to meet people where they are, respond with dignity, and create a clear path toward better opportunities.',
        'The project combines direct support with community participation, so residents are not only recipients of help but active partners in progress. This approach builds trust, improves accountability, and makes each activity more meaningful to the people it serves.',
        'By focusing on local realities, the project helps families, children, youth, and community leaders work toward stronger outcomes together.'
      ],
      closing:
        'The goal is lasting impact: stronger people, stronger families, and stronger communities.'
    },
    overview:
      'This project combines direct support, community engagement, and local partnership to create practical improvements for the people served.',
    cards: [
      {
        title: 'Community response',
        text: 'We listen to local needs and shape activities around practical support that can make a real difference.'
      },
      {
        title: 'Local participation',
        text: 'We work with residents, volunteers, and leaders so the project reflects community priorities.'
      }
    ],
    why:
      'Community-centered projects help turn urgent needs into organized action and long-term progress.',
    impact: ['Practical support', 'Community participation', 'Sustainable impact'],
    related: ['children-slippers-donation', 'education-support'],
    supportLinks: defaultSupportLinks
  }
})

const relatedProjects = computed(() =>
  project.value.related
    .map((slug) => projects.find((item) => item.slug === slug))
    .filter(Boolean)
    .slice(0, 2)
)

const splitImage = computed(
  () => project.value.media.photos?.[0]?.src || project.value.image || defaultHero
)

const detailIntroParagraphs = computed(() =>
  project.value.detail.paragraphs.slice(0, 2)
)

const detailHighlightText = computed(
  () => project.value.detail.paragraphs[2] || project.value.detail.closing
)

const detailContinueParagraphs = computed(() =>
  project.value.detail.paragraphs.length > 3
    ? project.value.detail.paragraphs.slice(3)
    : []
)

const showFinalClosing = computed(
  () => project.value.detail.paragraphs.length > 2
)

const bannerForProject = computed(
  () => project.value.image || bannerBySlug[currentSlug.value] || defaultHero
)

const heroStyle = computed(() => ({
  backgroundImage: `url("${bannerForProject.value}")`
}))
</script>

<style scoped>
.project-detail {
  background: #f6f9fc;
  color: #001d3d;
}

.project-hero {
  position: relative;
  min-height: 430px;
  display: flex;
  align-items: end;
  background-position: center;
  background-size: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 29, 61, 0.88), rgba(0, 29, 61, 0.45));
}

.hero-content,
.section-shell {
  width: min(1080px, calc(100% - 48px));
  margin: 0 auto;
}

.hero-content {
  position: relative;
  z-index: 1;
  padding: 92px 0 64px;
  color: #fff;
}

.back-link {
  display: inline-flex;
  margin-bottom: 26px;
  color: #fff;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
}

.eyebrow {
  margin: 0 0 12px;
  color: #0077a8;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.hero-content .eyebrow {
  color: #7ed5ef;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1 {
  max-width: 760px;
  margin-bottom: 18px;
  font-size: clamp(2.1rem, 5vw, 4.6rem);
  line-height: 1.02;
}

h2 {
  max-width: 820px;
  margin-bottom: 18px;
  font-size: clamp(1.9rem, 3.4vw, 3.4rem);
  line-height: 1.08;
}

h3 {
  margin-bottom: 10px;
  font-size: 1.05rem;
}

p {
  max-width: 820px;
  color: #14395b;
  line-height: 1.8;
}

img,
iframe {
  display: block;
  width: 100%;
}

.hero-summary {
  color: #fff;
  font-weight: 600;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.project-tags span {
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  padding: 8px 12px;
  color: #fff;
  font-size: 0.78rem;
  font-weight: 700;
}

.section-shell {
  padding: 72px 0;
}

.project-focus {
  background: #fff;
}

.project-literature,
.related-section {
  border-top: 1px solid #d9e4ef;
}

.project-literature .strong {
  font-weight: 800;
}

.project-detail-banner {
  background: linear-gradient(180deg, rgba(7, 82, 116, 0.06), rgba(255, 255, 255, 0.9));
  padding: 56px 0;
}

.detail-banner {
  max-width: 980px;
  margin: 0 auto;
}

.project-details {
  background: #fff;
  border-radius: 24px;
  padding: 48px 40px;
  margin-top: 32px;
}

.detail-copy {
  display: grid;
  gap: 1.25rem;
}

.detail-copy.continuation {
  margin-top: 28px;
}

.project-highlight {
  display: grid;
  grid-template-columns: minmax(280px, 1.4fr) minmax(260px, 0.7fr);
  gap: 28px;
  margin-top: 40px;
  align-items: center;
}

.highlight-image {
  overflow: hidden;
  border-radius: 24px;
  width: 100%;
  height: 360px;
  min-height: 360px;
  max-height: 360px;
  background: #e8f5fb;
}

.highlight-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.highlight-copy {
  display: grid;
  gap: 1rem;
  padding: 28px;
  border: 1px solid #d9e4ef;
  border-radius: 20px;
  background: #f7fbff;
}

.highlight-copy h3 {
  margin: 0;
  font-size: clamp(1.4rem, 2.2vw, 2rem);
  color: #073b5a;
}

.project-all-links {
  margin-top: 48px;
  padding: 48px 0 12px;
  border-top: 1px solid #d9e4ef;
}

.project-all-links .all-projects-intro {
  max-width: 980px;
  margin: 0 auto 32px;
}

.project-all-links .project-link-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
}

.project-quick-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 180px;
  padding: 14px 20px;
  border-radius: 999px;
  background: #ffffff;
  color: #073b5a;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid #d5e5f1;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.project-quick-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 24px rgba(7, 59, 92, 0.08);
  background: #f0f9ff;
}

.project-quick-link--cta {
  background: #073b5a;
  color: #fff;
  border-color: transparent;
}

.overview-grid,
.link-card-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 0.65fr);
  gap: 24px;
  margin-top: 34px;
}

.overview-card,
.why-card {
  padding: 28px;
}

.overview-card:nth-child(2) {
  grid-column: 1;
}

.why-card {
  grid-column: 2;
  grid-row: 1 / span 2;
  background: #075274;
}

.why-card .eyebrow,
.why-card p,
.why-card li {
  color: #fff;
}

.why-card ul {
  display: grid;
  gap: 10px;
  margin: 22px 0 0;
  padding-left: 18px;
}

.support-section {
  padding-top: 24px;
}

.project-link-card {
  display: flex;
  min-height: 520px;
  flex-direction: column;
  overflow: hidden;
  border: 0;
  border-radius: 28px;
  background: #fff;
  color: inherit;
  text-decoration: none;
}

.project-card-image {
  position: relative;
  margin: 20px 20px 0;
  overflow: hidden;
  border-radius: 22px;
  aspect-ratio: 16 / 9;
  background: #075274;
}

.project-card-image img {
  height: 100%;
  object-fit: cover;
}

.project-card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: end;
  padding: 24px;
  background: linear-gradient(180deg, rgba(0, 29, 61, 0.08), rgba(0, 59, 92, 0.82));
}

.project-card-overlay span {
  margin-bottom: 8px;
  color: rgba(0, 29, 61, 0.55);
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.project-card-overlay h3 {
  margin: 0;
  color: #fff;
  font-size: clamp(1.35rem, 2.2vw, 2rem);
  line-height: 1.08;
}

.project-link-card > p {
  padding: 32px 48px 0;
  color: #34495e;
  font-size: clamp(1.15rem, 2vw, 1.55rem);
  line-height: 1.55;
}

.card-action {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding: 28px 48px 44px;
  color: #004b73;
  font-size: 1rem;
}

.card-action strong {
  font-size: 1.05rem;
}

.card-action span {
  font-size: 1.4rem;
  line-height: 1;
}

@media (max-width: 760px) {
  .hero-content,
  .section-shell {
    width: min(100% - 32px, 1080px);
  }

  .project-hero {
    min-height: 520px;
  }

  .media-grid,
  .overview-grid,
  .link-card-grid {
    grid-template-columns: 1fr;
  }

  .overview-card:nth-child(2),
  .why-card {
    grid-column: auto;
    grid-row: auto;
  }

  .project-link-card {
    min-height: 440px;
    border-radius: 22px;
  }

  .project-card-image {
    margin: 14px 14px 0;
    border-radius: 18px;
  }

  .project-card-overlay {
    padding: 20px;
  }

  .project-link-card > p,
  .card-action {
    padding-inline: 28px;
  }

  .card-action {
    padding-bottom: 32px;
  }
}
</style>
