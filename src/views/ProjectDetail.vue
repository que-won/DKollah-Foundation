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
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const defaultHero =
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785613092/sport_banner_m6wva8.png'

const projects = [
  {
    slug: 'unity-sport-tournament',
    aliases: ['unity-sports-tournament', 'sport-tournament', 'unity-sport'],
    title: 'Unity Sport Tournament',
    summary:
      'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens.',
    focus:
      'The tournament was designed to foster unity among youth and community members, using sports as a platform for peace, cooperation, and social cohesion.',
    image: defaultHero,
    tags: ['Monrovia and rural counties', 'Ongoing', 'Active'],
    detail: {
      kicker: 'Unity Sport Tournament',
      heading: 'Uniting youth through sport, teamwork, and peaceful competition',
      paragraphs: [
        'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens. The tournament was designed to foster unity among youth and community members, using sports as a platform for peace, cooperation, and social cohesion.',
        'All participating teams and athletes were honored with trophies and cash prizes, recognizing their dedication and performance throughout the tournament. These awards celebrated not only athletic achievement, but also discipline, teamwork, and the positive spirit shown by the participants.',
        'The event was proudly sponsored by Mr. Daniel Y. Kollah, CEO and Executive Director of the Foundation, whose vision and support made the tournament possible. His commitment ensured that the gathering was not only a sporting success but also a meaningful celebration of community spirit, leaving a lasting impact on the people of Nimba.'
      ],
      closing:
        'The Unity Sport Tournament stands as a reminder that sport can bring people together, strengthen relationships, and inspire lasting peace across communities.'
    },
    overview:
      'This project combines organized sports, youth engagement, and community participation so young people can build confidence, teamwork, discipline, and peaceful relationships.',
    cards: [
      {
        title: 'Awards and recognition',
        text: 'Participating teams and athletes were honored with trophies and cash prizes for their dedication, discipline, and performance.'
      },
      {
        title: 'Community celebration',
        text: 'The tournament brought citizens together around peace, cooperation, social cohesion, and shared pride in Nimba County.'
      }
    ],
    why:
      'Community sports help young people and residents build positive relationships while celebrating discipline, performance, and unity.',
    impact: ['Peace building', 'Athlete recognition', 'Community unity']
  },
  // {
  //   slug: 'education-support',
  //   aliases: ['education', 'school-support', 'student-support'],
  //   title: 'Education Support',
  //   summary:
  //     'Education support helps children stay in school by reducing the financial and social barriers that keep families from sustaining learning.',
  //   focus:
  //     'This project supports vulnerable students with learning materials, encouragement, and community follow-up so they can remain enrolled and motivated.',
  //   image: defaultHero,
  //   tags: ['Children and youth', 'Education', 'Community support'],
  //   detail: {
  //     kicker: 'Education for children',
  //     heading: 'Keeping children learning, confident, and supported',
  //     paragraphs: [
  //       'For many families, the cost of school supplies, uniforms, transportation, and basic learning materials can interrupt a child’s education. The Education Support project responds to those barriers by helping children access the practical tools they need to participate fully in school.',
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
  //   impact: ['School supplies', 'Learning support', 'Mentorship']
  // },
  // {
  //   slug: 'health-for-children',
  //   aliases: ['children-health', 'health', 'healthy-start'],
  //   title: 'Health for Children',
  //   summary:
  //     'Health support protects children by improving access to basic care, prevention, and community awareness.',
  //   focus:
  //     'This project helps families understand and respond to preventable health challenges affecting children.',
  //   image: defaultHero,
  //   tags: ['Children', 'Health', 'Prevention'],
  //   detail: {
  //     kicker: 'Health for children',
  //     heading: 'Helping children grow with care, protection, and dignity',
  //     paragraphs: [
  //       'Children are most vulnerable when families lack access to basic healthcare, nutrition information, and prevention services. The Health for Children project focuses on practical community support that helps parents and caregivers make safer, healthier choices for children.',
  //       'The work includes awareness, outreach, and referrals where possible, especially for families who may not know when to seek care or how to prevent common health risks. By meeting communities with clear information, the project helps reduce avoidable harm.',
  //       'Good health gives children the strength to learn, play, and participate in family and community life. Supporting children’s health is therefore a direct investment in education, resilience, and long-term wellbeing.'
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
  //   impact: ['Prevention', 'Caregiver education', 'Child wellbeing']
  // },
  // {
  //   slug: 'community-empowerment',
  //   aliases: ['community-development', 'empowerment', 'youth-empowerment'],
  //   title: 'Community Empowerment',
  //   summary:
  //     'Community empowerment strengthens local capacity by helping people organize around shared needs and practical solutions.',
  //   focus:
  //     'This project works with residents, volunteers, and local leaders to support initiatives that improve everyday life.',
  //   image: defaultHero,
  //   tags: ['Community', 'Leadership', 'Development'],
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
  //   impact: ['Leadership', 'Participation', 'Shared responsibility']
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
    title: 'Unity Sports Tournament',
    summary:
      'Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens. ',
    focus:
      'The project is shaped around the people it serves, with attention to dignity, inclusion, and sustainable community benefit.',
    image: defaultHero,
    tags: ['Community support', 'Active', 'DKOLLAH Foundation'],
    detail: {
      kicker: title,
      heading: `Strengthening communities through ${title.toLowerCase()}`,
      paragraphs: [
        'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens. The tournament was designed to foster unity among youth and community members, using sports as a platform for peace, cooperation, and social cohesion.',
        'All participating teams and athletes were honored with trophies and cash prizes, recognizing their dedication and performance. The event was proudly sponsored by Mr. Daniel Y. Kollah, CEO and Executive Director of the Foundation, whose vision and support made the tournament possible. His commitment ensured that the gathering was not only a sporting success but also a meaningful celebration of community spirit, leaving a lasting impact on the people of Nimba.',
        'By focusing on local realities, the project helps families, children, youth, and community leaders work toward stronger outcomes together.'
      ],
      closing:
        'The Unity Sport Tournament stands as a reminder that sport can bring people together, strengthen relationships, and inspire lasting peace across communities.'
    },
    overview:
      'This project combines organized sports, youth engagement, and community participation so young people can build confidence, teamwork, discipline, and peaceful relationships.',
    cards: [
      {
        title: 'Practical support',
        text: 'We provide resources, guidance, and encouragement so children and families can participate fully in the project.'
      },
      {
        title: 'Community participation',
        text: 'We work with local leaders, volunteers, and residents to ensure the project reflects community priorities and needs.'
      }
    ],
    why:
      'Community-led action builds trust, ownership, and stronger local systems for long-term development.',
    impact: ['Peace building', 'Athlete recognition', 'Community unity']
  }
})

const heroStyle = computed(() => ({
  backgroundImage: `url("${project.value.image || defaultHero}")`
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

.project-literature {
  border-top: 1px solid #d9e4ef;
}

.project-literature .strong {
  font-weight: 800;
}

.overview-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 0.65fr);
  gap: 24px;
  margin-top: 34px;
}

.overview-card,
.why-card {
  border: 1px solid #dce7f0;
  border-radius: 8px;
  background: #fff;
  padding: 28px;
  box-shadow: 0 12px 30px rgba(0, 29, 61, 0.06);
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

@media (max-width: 760px) {
  .hero-content,
  .section-shell {
    width: min(100% - 32px, 1080px);
  }

  .project-hero {
    min-height: 520px;
  }

  .overview-grid {
    grid-template-columns: 1fr;
  }

  .overview-card:nth-child(2),
  .why-card {
    grid-column: auto;
    grid-row: auto;
  }
}
</style>
