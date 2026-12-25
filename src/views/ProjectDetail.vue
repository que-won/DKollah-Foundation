<template>
  <main class="project-detail">
    <section class="project-hero" :style="heroStyle">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <RouterLink class="back-link" to="/projects">Back to all projects</RouterLink>
        <p class="eyebrow">Project spotlight</p>
        <span class="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase text-white">
          {{ managedProjectStatus }}
        </span>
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
import { projects as managedProjects } from '@/data/content'

const route = useRoute()

const defaultHero = 'https://res.cloudinary.com/enlxs7ct/image/upload/v1786138550/School_renovation_qrsas2.jpg'

const projectBanners = {
  slippersDonation:
    'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604331/26_celebration_14_hlvmsr.jpg',
  education:
    'https://res.cloudinary.com/enlxs7ct/image/upload/v1786138550/School_renovation_qrsas2.jpg',
  unitySport:
    'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604336/sport_day_5_zn6ega.jpg',
  community:
    'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057229/sport_37_czhwrf.jpg'
}

const bannerBySlug = {
  'children-slippers-donation': projectBanners.slippersDonation,
  'slippers-donation': projectBanners.slippersDonation,
  'unity-sport-tournament': projectBanners.unitySport,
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
    title: 'July 26 Give away',
    summary:
      'On July 26, 2026, children in Gbehyi Guawin, Nimba received a special donation of slippers as the Unity Sport Tournament concluded.',
    focus:
      'The donation extended the spirit of compassion beyond the games, ensuring the tournament touched lives both on and off the field.',
    heroImage:
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604326/26_celebration_10_fkuowc.jpg',
    detailImage: projectBanners.slippersDonation,
    image: projectBanners.slippersDonation,
    tags: ['Gbehyi Guawin, Nimba', 'July 26, 2026', 'Children support'],
    media: {
      videoUrl: '',
      videoPoster: projectBanners.slippersDonation,
      videoTitle: 'July 26 Give away story',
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
    related: ['unity-sport-tournament'],
    supportLinks: defaultSupportLinks
  },
  {
    slug: 'unity-sport-tournament',
    aliases: ['unity-sports-tournament', 'sport-tournament', 'gbehyi-guawin-tournament'],
    title: 'Unity Sports Tournament',
    summary:
      'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sports Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens.',
    focus:
      'The tournament used sport to build local unity, engage youth, and celebrate community pride across the county.',
    heroImage: projectBanners.unitySport,
    detailImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057226/sport_35_xyhsdu.jpg',
    image: projectBanners.unitySport,
    tags: ['Gbehyi Guawin, Nimba', 'July 2026', 'Unity through sport'],
    media: {
      videoUrl: '',
      videoPoster: projectBanners.unitySport,
      videoTitle: 'Unity Sports Tournament story',
      videoText:
        'A visual space for the Unity Sports Tournament, showing community celebration, teamwork, and local engagement.',
      photos: [
        {
          src: projectBanners.unitySport,
          alt: 'Tournament celebration with children and families',
          caption: 'The Unity Sports Tournament brought citizens together in celebration.'
        },
        {
          src: defaultHero,
          alt: 'Players and fans celebrating at the tournament',
          caption: 'Sport as a way to strengthen local solidarity and pride.'
        }
      ]
    },
    detail: {
      kicker: 'Unity through sport',
      heading: 'Bringing community together with the Unity Sports Tournament',
      paragraphs: [
        'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sports Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens. The event celebrated competition, teamwork, and the shared values that unite communities.',
        'The tournament provided young people and families with a safe space to gather, play, and connect. It also created an opportunity for the Foundation to highlight the power of sport as a vehicle for unity, encouragement, and mutual support.',
        'Beyond the matches, the event strengthened local relationships, inspired volunteers, and demonstrated how community events can become catalysts for broader hope and opportunity.'
      ],
      closing:
        'The Unity Sports Tournament showed that when people come together around sport, they also come together around shared purpose and belonging.'
    },
    overview:
      'A large-scale community tournament that united more than 1,000 citizens in Gbehyi Guawin and celebrated youth, teamwork, and local pride.',
    cards: [
      {
        title: 'Community unity',
        text: 'The tournament brought people together to celebrate shared identity, teamwork, and local pride.'
      },
      {
        title: 'Youth engagement',
        text: 'Young participants experienced encouragement, sportsmanship, and a stronger sense of belonging.'
      }
    ],
    why:
      'Sport can be a powerful way to unite communities, highlight local talent, and build momentum for positive social change.',
    impact: ['Unity', 'Youth engagement', 'Community pride'],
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
const managedProjectStatus = computed(() => {
  const directMatch = managedProjects.find(
    (item) => normalizeSlug(item.slug) === currentSlug.value
  )
  if (directMatch) return directMatch.status || 'Active'

  const legacyMatch = projects.find(
    (item) => item.slug === currentSlug.value || item.aliases.includes(currentSlug.value)
  )
  return managedProjects.find(
    (item) => normalizeSlug(item.slug) === normalizeSlug(legacyMatch?.slug)
  )?.status || 'Active'
})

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
  () => project.value.detailImage || project.value.media.photos?.[0]?.src || project.value.image || defaultHero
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
  () => project.value.heroImage || project.value.image || bannerBySlug[currentSlug.value] || defaultHero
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
  font-size: 0.85rem;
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
  font-size: clamp(2.8rem, 5.5vw, 5.5rem);
  line-height: 0.98;
}

h2 {
  max-width: 820px;
  margin-bottom: 18px;
  font-size: clamp(2.4rem, 4vw, 4.2rem);
  line-height: 1.08;
}

h3 {
  margin-bottom: 10px;
  font-size: 1.5rem;
}

p {
  max-width: 820px;
  color: #14395b;
  font-size: 1.25rem;
  line-height: 1.8;
}

img,
iframe {
  display: block;
  width: 100%;
}

.hero-summary {
  color: #fff;
  font-size: 1.4rem;
  line-height: 1.65;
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
  font-size: 0.9rem;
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
  gap: 1.6rem;
}

.detail-copy p {
  font-size: 1.25rem;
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
  font-size: clamp(1.8rem, 2.3vw, 2.4rem);
  color: #062B43;
}

.highlight-copy p {
  font-size: 1.15rem;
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
  color: #062B43;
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
  background: #062B43;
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
