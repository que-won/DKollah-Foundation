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

    <section class="project-literature section-shell">
      <p class="eyebrow">{{ project.detail.kicker }}</p>
      <h2>{{ project.detail.heading }}</h2>
      <p v-for="paragraph in project.detail.paragraphs" :key="paragraph">
        {{ paragraph }}
      </p>
      <p class="strong">{{ project.detail.closing }}</p>
    </section>

    <section class="project-media section-shell">
      <p class="eyebrow">Project media</p>
      <h2>Photos and video</h2>

      <div class="media-grid">
        <article class="video-card">
          <div class="video-frame">
            <iframe
              v-if="project.media.videoUrl"
              :src="project.media.videoUrl"
              :title="`${project.title} video`"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
            <img v-else :src="project.media.videoPoster" :alt="`${project.title} video preview`" />
          </div>
          <h3>{{ project.media.videoTitle }}</h3>
          <p>{{ project.media.videoText }}</p>
        </article>

        <div class="photo-grid">
          <figure v-for="photo in project.media.photos" :key="photo.src" class="photo-card">
            <img :src="photo.src" :alt="photo.alt" />
            <figcaption>{{ photo.caption }}</figcaption>
          </figure>
        </div>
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
            <span aria-hidden="true">→</span>
          </div>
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
            <span aria-hidden="true">→</span>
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
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80'

const projectBanners = {
  unitySport:
    'https://res.cloudinary.com/enlxs7ct/image/upload/v1785613092/sport_banner_m6wva8.png',
  slippersDonation:
    'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604326/26_celebration_10_fkuowc.jpg',
  education:
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80',
  health:
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80',
  community:
    'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=80'
}

const bannerBySlug = {
  'unity-sport-tournament': projectBanners.unitySport,
  'unity-sports-tournament': projectBanners.unitySport,
  'children-slippers-donation': projectBanners.slippersDonation,
  'slippers-donation': projectBanners.slippersDonation,
  'education-support': projectBanners.education,
  education: projectBanners.education,
  'health-for-children': projectBanners.health,
  health: projectBanners.health,
  'community-empowerment': projectBanners.community,
  empowerment: projectBanners.community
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
    href: '/volunteer'
  }
]

const projects = [
  {
    slug: 'unity-sport-tournament',
    aliases: ['unity-sports-tournament', 'sport-tournament', 'unity-sport'],
    title: 'Unity Sport Tournament',
    summary:
      'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens.',
    focus:
      'The tournament was designed to foster unity among youth and community members, using sports as a platform for peace, cooperation, and social cohesion.',
    image: projectBanners.unitySport,
    tags: ['Gbehyi Guawin, Nimba', 'July 12-26, 2026', 'Community unity'],
    media: {
      videoUrl: '',
      videoPoster: projectBanners.unitySport,
      videoTitle: 'Unity Sport Tournament highlights',
      videoText:
        'A visual space for tournament highlights, team moments, awards, and community celebration.',
      photos: [
        {
          src: projectBanners.unitySport,
          alt: 'Football players celebrating during a community tournament',
          caption: 'Sport bringing youth and community members together'
        },
        {
          src: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604254/sport_day_19_eu4lpp.jpg',
          alt: 'Football team gathered on a field',
          caption: 'Teamwork, discipline, and peaceful competition'
        }
      ]
    },
    detail: {
      kicker: 'Unity Sport Tournament',
      heading: 'Uniting youth through sport, teamwork, and peaceful competition',
      paragraphs: [
        'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens. The tournament was designed to foster unity among youth and community members, using sports as a platform for peace, cooperation, and social cohesion.',
        'All participating teams and athletes were honored with trophies and cash prizes, recognizing their dedication and performance. These awards celebrated not only athletic achievement, but also discipline, teamwork, and the positive spirit shown throughout the tournament.',
        'The event was proudly sponsored by Mr. Daniel Y. Kollah, CEO and Executive Director of the Foundation, whose vision and support made the tournament possible. His commitment ensured that the gathering was not only a sporting success but also a meaningful celebration of community spirit, leaving a lasting impact on the people of Nimba.'
      ],
      closing:
        'The Unity Sport Tournament stands as a reminder that sport can bring people together, strengthen relationships, and inspire lasting peace across communities.'
    },
    overview:
      'This project used sport to bring youth and community members together for peace, cooperation, social cohesion, recognition, and shared pride in Nimba County.',
    cards: [
      {
        title: 'Awards and recognition',
        text: 'Participating teams and athletes were honored with trophies and cash prizes for their dedication and performance.'
      },
      {
        title: 'Community celebration',
        text: 'The tournament brought citizens together around unity, cooperation, and community spirit.'
      }
    ],
    why:
      'Community sports help young people and residents build positive relationships while celebrating discipline, performance, and unity.',
    impact: ['Peace building', 'Athlete recognition', 'Community unity'],
    related: ['children-slippers-donation', 'community-empowerment'],
    supportLinks: defaultSupportLinks
  },
  {
    slug: 'children-slippers-donation',
    aliases: ['slippers-donation', 'gbehyi-guawin-slippers-donation', 'children-donation'],
    title: 'Children Slippers Donation',
    summary:
      'On July 26, 2026, children in Gbehyi Guawin, Nimba received a special donation of slippers as the Unity Sport Tournament concluded.',
    focus:
      'The donation extended the spirit of compassion beyond the games, ensuring the tournament touched lives both on and off the field.',
    image: projectBanners.slippersDonation,
    tags: ['Gbehyi Guawin, Nimba', 'July 26, 2026', 'Children support'],
    media: {
      videoUrl: '',
      videoPoster: projectBanners.slippersDonation,
      videoTitle: 'Children slippers donation story',
      videoText:
        'A visual space for the July 26 donation, showing the children, families, and community spirit around the gift.',
      photos: [
        {
          src: projectBanners.slippersDonation,
          alt: 'Children smiling together',
          caption: 'Children receiving care and attention beyond the tournament'
        },
        {
          src: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604322/26_celebration_9_woy1wn.jpg',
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
    related: ['unity-sport-tournament', 'community-empowerment'],
    supportLinks: defaultSupportLinks
  },
  // {
  //   slug: 'education-support',
  //   aliases: ['education', 'school-support', 'student-support'],
  //   title: 'Education Support',
  //   summary:
  //     'Education support helps children stay in school by reducing the financial and social barriers that keep families from sustaining learning.',
  //   focus:
  //     'This project supports vulnerable students with learning materials, encouragement, and community follow-up so they can remain enrolled and motivated.',
  //   image: projectBanners.education,
  //   tags: ['Children and youth', 'Education', 'Community support'],
  //   media: {
  //     videoUrl: '',
  //     videoPoster: projectBanners.education,
  //     videoTitle: 'Education support story',
  //     videoText: 'A visual space for classroom support, student encouragement, and learning materials.',
  //     photos: [
  //       {
  //         src: projectBanners.education,
  //         alt: 'Students learning in a classroom',
  //         caption: 'Helping children remain enrolled and prepared to learn'
  //       },
  //       {
  //         src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
  //         alt: 'Books and classroom materials',
  //         caption: 'Learning materials that reduce school barriers'
  //       }
  //     ]
  //   },
  //   detail: {
  //     kicker: 'Education for children',
  //     heading: 'Keeping children learning, confident, and supported',
  //     paragraphs: [
  //       'For many families, the cost of school supplies, uniforms, transportation, and basic learning materials can interrupt a child\'s education. The Education Support project responds to those barriers by helping children access the practical tools they need to participate fully in school.',
  //       'The project also recognizes that education is not only about materials. Children need encouragement, role models, and a community that believes in their future. Through mentoring and family engagement, students receive support that strengthens confidence and helps them stay committed to learning.',
  //       'By helping children remain in school, the project contributes to long-term opportunity for families and communities. Every child who continues learning gains a stronger chance to build skills, make informed choices, and participate meaningfully in society.'
  //     ],
  //     closing:
  //       'A child who is supported in school is better prepared to build a stable, hopeful future.'
  //   },
  //   overview:
  //     'This project combines school materials, mentoring, and family engagement so children can remain enrolled and supported through every stage of learning.',
  //   cards: [
  //     {
  //       title: 'Student support',
  //       text: 'We provide books, stationery, and learning tools for children facing financial barriers.'
  //     },
  //     {
  //       title: 'Mentoring',
  //       text: 'Volunteer mentors guide students through school challenges and confidence-building activities.'
  //     }
  //   ],
  //   why:
  //     'Consistent school support helps reduce dropout rates, increase confidence, and create better opportunities for children and their families.',
  //   impact: ['School supplies', 'Learning support', 'Mentorship'],
  //   related: ['children-slippers-donation', 'community-empowerment'],
  //   supportLinks: defaultSupportLinks
  // },
  // {
  //   slug: 'health-for-children',
  //   aliases: ['children-health', 'health', 'healthy-start'],
  //   title: 'Health for Children',
  //   summary:
  //     'Health support protects children by improving access to basic care, prevention, and community awareness.',
  //   focus:
  //     'This project helps families understand and respond to preventable health challenges affecting children.',
  //   image: projectBanners.health,
  //   tags: ['Children', 'Health', 'Prevention'],
  //   media: {
  //     videoUrl: '',
  //     videoPoster: projectBanners.health,
  //     videoTitle: 'Health outreach story',
  //     videoText: 'A visual space for caregiver education, prevention outreach, and health support.',
  //     photos: [
  //       {
  //         src: projectBanners.health,
  //         alt: 'Healthcare worker supporting a patient',
  //         caption: 'Community awareness that helps protect children'
  //       },
  //       {
  //         src: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
  //         alt: 'Health worker with a child',
  //         caption: 'Caregiver education and timely prevention'
  //       }
  //     ]
  //   },
  //   detail: {
  //     kicker: 'Health for children',
  //     heading: 'Helping children grow with care, protection, and dignity',
  //     paragraphs: [
  //       'Children are most vulnerable when families lack access to basic healthcare, nutrition information, and prevention services. The Health for Children project focuses on practical community support that helps parents and caregivers make safer, healthier choices for children.',
  //       'The work includes awareness, outreach, and referrals where possible, especially for families who may not know when to seek care or how to prevent common health risks. By meeting communities with clear information, the project helps reduce avoidable harm.',
  //       'Good health gives children the strength to learn, play, and participate in family and community life. Supporting children\'s health is therefore a direct investment in education, resilience, and long-term wellbeing.'
  //     ],
  //     closing:
  //       'Every child deserves the chance to grow in a healthy environment with the care and protection they need.'
  //   },
  //   overview:
  //     'This project combines community health awareness, caregiver education, and basic support so children can grow safer and healthier.',
  //   cards: [
  //     {
  //       title: 'Health awareness',
  //       text: 'We share practical information that helps families prevent common childhood health risks.'
  //     },
  //     {
  //       title: 'Caregiver support',
  //       text: 'We encourage parents and guardians to recognize early warning signs and seek timely care.'
  //     }
  //   ],
  //   why:
  //     'Preventive health support helps families protect children before small problems become serious emergencies.',
  //   impact: ['Prevention', 'Caregiver education', 'Child wellbeing'],
  //   related: ['education-support', 'children-slippers-donation'],
  //   supportLinks: defaultSupportLinks
  // },
  // {
  //   slug: 'community-empowerment',
  //   aliases: ['community-development', 'empowerment', 'youth-empowerment'],
  //   title: 'Community Empowerment',
  //   summary:
  //     'Community empowerment strengthens local capacity by helping people organize around shared needs and practical solutions.',
  //   focus:
  //     'This project works with residents, volunteers, and local leaders to support initiatives that improve everyday life.',
  //   image: projectBanners.community,
  //   tags: ['Community', 'Leadership', 'Development'],
  //   media: {
  //     videoUrl: '',
  //     videoPoster: projectBanners.community,
  //     videoTitle: 'Community empowerment story',
  //     videoText: 'A visual space for local leadership, volunteer action, and community-led development.',
  //     photos: [
  //       {
  //         src: projectBanners.community,
  //         alt: 'Volunteers working together',
  //         caption: 'Residents and leaders working together around shared goals'
  //       },
  //       {
  //         src: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=900&q=80',
  //         alt: 'Community hands joined together',
  //         caption: 'Participation, trust, and shared responsibility'
  //       }
  //     ]
  //   },
  //   detail: {
  //     kicker: 'Community empowerment',
  //     heading: 'Building stronger communities through participation and shared responsibility',
  //     paragraphs: [
  //       'Sustainable development begins when communities are part of shaping the solutions that affect them. The Community Empowerment project supports local participation, encourages leadership, and helps residents organize around practical needs.',
  //       'The project creates space for dialogue, volunteer action, and collaboration between community members and local leaders. This approach helps people identify priorities, mobilize available resources, and take ownership of progress.',
  //       'Empowerment is not a one-time activity. It grows through trust, consistency, and the belief that every person has something valuable to contribute to the wellbeing of the community.'
  //     ],
  //     closing:
  //       'When communities are organized and included, development becomes more practical, trusted, and lasting.'
  //   },
  //   overview:
  //     'This project combines local leadership, volunteer engagement, and community dialogue to strengthen shared responsibility and action.',
  //   cards: [
  //     {
  //       title: 'Local leadership',
  //       text: 'We encourage residents and leaders to work together on priorities that matter to the community.'
  //     },
  //     {
  //       title: 'Volunteer action',
  //       text: 'We support practical service activities that bring people together around common goals.'
  //     }
  //   ],
  //   why:
  //     'Community-led action builds trust, ownership, and stronger local systems for long-term development.',
  //   impact: ['Leadership', 'Participation', 'Shared responsibility'],
  //   related: ['unity-sport-tournament', 'education-support'],
  //   supportLinks: defaultSupportLinks
  // }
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
    related: ['unity-sport-tournament', 'children-slippers-donation'],
    supportLinks: defaultSupportLinks
  }
})

const relatedProjects = computed(() =>
  project.value.related
    .map((slug) => projects.find((item) => item.slug === slug))
    .filter(Boolean)
    .slice(0, 2)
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

.media-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr);
  gap: 24px;
  margin-top: 32px;
}

.video-card,
.photo-card,
.overview-card,
.why-card,
.project-link-card {
  border: 1px solid #dce7f0;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 12px 30px rgba(0, 29, 61, 0.06);
}

.video-card {
  overflow: hidden;
}

.video-card h3,
.video-card p {
  padding-inline: 24px;
}

.video-card h3 {
  padding-top: 24px;
}

.video-card p {
  padding-bottom: 24px;
}

.video-frame {
  aspect-ratio: 16 / 9;
  background: #001d3d;
}

.video-frame iframe,
.video-frame img {
  height: 100%;
  object-fit: cover;
}

.photo-grid {
  display: grid;
  gap: 24px;
}

.photo-card {
  overflow: hidden;
  margin: 0;
}

.photo-card img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.photo-card figcaption {
  padding: 16px 18px;
  color: #14395b;
  font-weight: 700;
  line-height: 1.5;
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
