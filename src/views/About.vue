<template>
 
  <main class="about-page">
    <!-- <section class="about-hero" aria-labelledby="about-title">
      <img
        src="https://res.cloudinary.com/enlxs7ct/image/upload/c_
        auto,h_683,w_1024/f_auto/q_auto/Impact3_wluou9.png"
        alt=""
      />
      <div class="about-hero__overlay" aria-hidden="true"></div>
      <div class="container about-hero__content">
        <p class="about-eyebrow">About us</p>
        <h1 id="about-title">We believe every child deserves a fair chance</h1>
        <p>
          DKollah Foundation works alongside children, families, volunteers, and
          community partners to provide practical support that helps children
          stay safe, healthy, learning, and hopeful.
        </p>
      </div>
    </section> -->
  <section class="about-banner" aria-labelledby="about-banner-title">
    <img
      class="about-banner__image"
      src="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Impact3_wluou9.png"
      alt="DKollah Foundation for Hope and Development"
    />
    
    <div class="about-banner__title-card">
      <h1 id="about-banner-title">About Us</h1>
      <p>DKollah Foundation for Hope and Development</p>
      <span class="text-gray-300">Creating lasting positive change for communities</span>
    </div>
  </section>

  <section class="about-intro-section" aria-label="About DKollah Foundation">
    <div class="about-intro">
      <div class="about-intro__content">
        <p>
          DKOLLAH Foundation for Hope and Development is a Liberian nonprofit organization dedicated to
          improving lives through education, health promotion, community development, youth empowerment,
          and humanitarian outreach across Liberia. We work with families, communities, and partners to
          ensure that vulnerable children, women, and youth have the opportunity to survive, learn, and
          thrive.
        </p>

        <details class="about-intro__more">
          <summary>Read more</summary>
          <p>
            Every year, our programs reach communities across Monrovia, Paynesville, and rural counties
            providing scholarships, skill training, safe housing, and sanitation support. Together, we are
            building a future where hope leads to lasting development.
          </p>
        </details>
      </div>

      <div class="about-intro__image-slot" aria-hidden="true"></div>
    </div>
  </section>

  <section class="about-video-section" aria-label="DKollah Foundation video">
    <div class="about-video">
      <iframe
        class="about-video__media"
        src="https://www.youtube.com/embed/FGwdpJrfTec?autoplay=1&mute=1&loop=1&playlist=FGwdpJrfTec&playsinline=1&rel=0"
        title="DKollah Foundation for Hope and Development video"
        allow="autoplay; encrypted-media; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </div>
  </section>

  <section class="about-mission-section" aria-labelledby="about-mission-title">
    <div class="about-mission">
      <div class="about-mission__image" aria-hidden="true"></div>
      <div class="about-mission__content">
        <h2 id="about-mission-title">Our Mission</h2>
        <p>
          To bring hope today and build lasting development tomorrow by empowering families,
          educating children, and strengthening communities across Liberia.
        </p>
      </div>
    </div>
  </section>

  <section class="about-challenges-section" aria-labelledby="about-challenges-title">
    <div class="about-challenges">
      <div class="about-challenges__header">
        <h2 id="about-challenges-title">The Challenges We Address</h2>
        <p>
          Too many families in Liberia face poverty, poor health, and limited access to education.
        </p>
      </div>

      <div class="about-challenges__cards">
        <RouterLink
          v-for="challenge in challengeCards"
          :key="challenge.title"
          :to="challenge.to"
          class="about-challenge-card"
        >
          <img :src="challenge.image" :alt="challenge.title" />
          <span class="about-challenge-card__body">
            <strong>{{ challenge.title }}</strong>
            <span>{{ challenge.text }}</span>
            <span class="about-challenge-card__link">Learn more</span>
          </span>
        </RouterLink>
      </div>

      <p class="about-challenges__closing">
        We believe every person deserves dignity, opportunity, and a safe environment to grow.
      </p>
    </div>
  </section>

  <section class="about-work-section" aria-labelledby="about-work-title">
    <div class="about-work">
      <h2 id="about-work-title">What We Do</h2>
      <div class="about-work__grid">
        <button
          v-for="item in workItems"
          :key="item.title"
          type="button"
          class="about-work-card"
          @click="openWorkModal(item)"
        >
          <img :src="item.image" :alt="item.title" />
          <span class="about-work-card__body">
            <span class="about-work-card__icon" aria-hidden="true">{{ item.icon }}</span>
            <span class="about-work-card__title">{{ item.title }}</span>
            <span class="about-work-card__text">{{ item.text }}</span>
            <span class="about-work-card__action">View details</span>
          </span>
        </button>
      </div>
    </div>
  </section>

  <div
    v-if="activeWorkItem"
    class="about-work-modal"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="`work-modal-${activeWorkItem.id}`"
    @click.self="closeWorkModal"
  >
    <div class="about-work-modal__panel">
      <button
        type="button"
        class="about-work-modal__close"
        aria-label="Close popup"
        @click="closeWorkModal"
      >
        ×
      </button>

      <img :src="activeWorkItem.image" :alt="activeWorkItem.title" />
      <div class="about-work-modal__content">
        <h3 :id="`work-modal-${activeWorkItem.id}`">{{ activeWorkItem.title }}</h3>
        <p>{{ activeWorkItem.description }}</p>
        <RouterLink
          class="about-work-modal__link"
          :to="activeWorkItem.to"
          @click="closeWorkModal"
        >
          {{ activeWorkItem.actionLabel }}
        </RouterLink>
      </div>
    </div>
  </div>
    <section class="about-intro section-padding" aria-labelledby="intro-title">
      <div class="container about-intro__grid">
        <div>
          <div class="about-rule" aria-hidden="true"></div>
          <h2 id="intro-title">Creating lasting positive change for children</h2>
        </div>
        <div class="about-intro__copy">
          <p>
            We exist because many children still face barriers that should never
            define their future: hunger, interrupted education, unsafe
            environments, limited family support, and moments of crisis when
            help feels out of reach.
          </p>
          <p>
            Our role is to meet those needs with compassion and discipline. We
            listen to communities, build trusted partnerships, and turn
            generosity into clear action for children and families.
          </p>
        </div>
      </div>
    </section>

    <section class="about-mission section-padding" aria-labelledby="mission-title">
      <div class="container about-mission__grid">
        <article>
          <span>01</span>
          <h2 id="mission-title">Our mission</h2>
          <p>
            To support vulnerable children and families through education,
            nutrition, care, protection, and community-led programmes that
            strengthen dignity and opportunity.
          </p>
        </article>
        <article>
          <span>02</span>
          <h2>Our vision</h2>
          <p>
            A world where every child can grow up safe, supported, educated, and
            able to imagine a future beyond the limits of hardship.
          </p>
        </article>
      </div>
    </section>

    <section class="about-breakthroughs section-padding" aria-labelledby="breakthroughs-title">
      <div class="container">
        <div class="about-section-heading">
          <div class="about-rule" aria-hidden="true"></div>
          <h2 id="breakthroughs-title">The change we work toward</h2>
          <p>
            Inspired by the global child-focused movement, our work is grounded
            in three practical ambitions for every child we serve.
          </p>
        </div>

        <div class="about-card-grid">
          <article>
            <strong>Survive</strong>
            <p>
              Children and families receive food, care, essentials, and support
              during seasons when basic needs are under pressure.
            </p>
          </article>
          <article>
            <strong>Learn</strong>
            <p>
              Children have access to school supplies, tutoring, mentoring, and
              encouragement that help them stay connected to education.
            </p>
          </article>
          <article>
            <strong>Be protected</strong>
            <p>
              Children are surrounded by safer homes, communities, and trusted
              adults who listen, notice, and respond.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="about-story" aria-labelledby="story-title">
      <div class="container about-story__grid">
        <div class="about-story__image">
          <img
            src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80"
            alt=""
          />
        </div>
        <div class="about-story__copy">
          <div class="about-rule" aria-hidden="true"></div>
          <h2 id="story-title">How we work</h2>
          <p>
            We work close to the people we serve. That means listening first,
            partnering locally, and shaping support around the needs families
            identify for their children.
          </p>
          <ul>
            <li>We keep children at the centre of every decision.</li>
            <li>We build partnerships with people who know the community.</li>
            <li>We use donations for practical, visible support.</li>
            <li>We communicate honestly about needs, progress, and impact.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="about-values section-padding" aria-labelledby="values-title">
      <div class="container">
        <div class="about-section-heading">
          <div class="about-rule" aria-hidden="true"></div>
          <h2 id="values-title">Our values</h2>
        </div>

        <div class="about-value-grid">
          <article>
            <h3>Accountability</h3>
            <p>We steward every gift with care and keep our promises clear.</p>
          </article>
          <article>
            <h3>Compassion</h3>
            <p>We meet families with dignity, patience, and practical care.</p>
          </article>
          <article>
            <h3>Partnership</h3>
            <p>We believe lasting change is built with communities, not for them.</p>
          </article>
          <article>
            <h3>Hope</h3>
            <p>We work so children can see possibility beyond hardship.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="about-cta section-padding" aria-labelledby="about-cta-title">
      <div class="container about-cta__inner">
        <h2 id="about-cta-title">Join us in standing with children</h2>
        <p>
          Learn more about our work, see our impact, or help make the next act
          of care possible.
        </p>
        <div class="about-cta__actions">
          <RouterLink to="/our-work">Our work</RouterLink>
          <RouterLink to="/our-impact">Our impact</RouterLink>
          <RouterLink to="/donate">Donate now</RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const challengeCards = [
  {
    title: 'Education Access',
    text: 'Children are denied the chance to attend school due to financial hardship.',
    to: '/programs',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Youth & Women Employment',
    text: 'Women and youth struggle with unemployment and lack of vocational opportunities.',
    to: '/programs',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Health & Sanitation',
    text: 'Communities face preventable diseases from unsafe water and poor sanitation.',
    to: '/programs',
    image: 'https://images.unsplash.com/photo-1544473244-f6895e69ad8b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Safe Housing',
    text: 'Families live in unsafe housing conditions, vulnerable to displacement and instability.',
    to: '/programs',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80',
  },
]

const workItems = [
  {
    id: 'education-scholarships',
    icon: '01',
    title: 'Education & Scholarships',
    text: 'Opening doors for children from low-income families.',
    description:
      'We help children stay in school through scholarships, learning support, school materials, and community partnerships that reduce the financial barriers facing low-income families.',
    to: '/programs',
    actionLabel: 'Support education',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'health-sanitation',
    icon: '02',
    title: 'Health & Sanitation',
    text: 'Delivering clean water, hygiene awareness, and medical outreach.',
    description:
      'We promote healthier communities by supporting clean water access, hygiene education, sanitation awareness, and outreach that helps families prevent avoidable illness.',
    to: '/programs',
    actionLabel: 'Improve community health',
    image: 'https://images.unsplash.com/photo-1544473244-f6895e69ad8b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'youth-women-empowerment',
    icon: '03',
    title: 'Youth & Women Empowerment',
    text: 'Providing skill training and entrepreneurship support.',
    description:
      'We create pathways for women and young people through vocational training, mentorship, entrepreneurship support, and practical skills that lead toward independence.',
    to: '/programs',
    actionLabel: 'Empower youth and women',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'home-provision',
    icon: '04',
    title: 'Home Provision',
    text: 'Offering safe housing and stability for vulnerable families.',
    description:
      'We support vulnerable families with safer housing pathways and stability-focused assistance so children, women, and caregivers can live with dignity and security.',
    to: '/programs',
    actionLabel: 'Help provide safe homes',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80',
  },
]

const activeWorkItem = ref(null)

const openWorkModal = (item) => {
  activeWorkItem.value = item
}

const closeWorkModal = () => {
  activeWorkItem.value = null
}
</script>

<style scoped>
.about-banner {
  position: relative;
  left: 50%;
  width: 100vw;
  min-height: clamp(420px, 58vw, 620px);
  margin-left: -50vw;
  overflow: hidden;
  border-top: 3px solid #32b9e8;
  background: #d9eef6;
}

.about-banner__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
}

.about-banner__eyebrow {
  position: absolute;
  left: clamp(2rem, 8vw, 5.5rem);
  bottom: clamp(12rem, 25vw, 16.5rem);
  z-index: 1;
  max-width: min(46rem, calc(100vw - 4rem));
  margin: 0;
  color: #111111;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(0.95rem, 1.4vw, 1.2rem);
  font-weight: 700;
}

.about-banner__title-card {
  position: absolute;
  left: clamp(2rem, 4.5vw, 3.5rem);
  bottom: clamp(1.5rem, 3vw, 3.2rem);
  z-index: 2;
  width: min(520px, calc(100vw - 4rem));
  padding: clamp(1rem, 2.4vw, 1.45rem) clamp(1rem, 2.4vw, 1.65rem);
  background: #0A3B5F;
  color: #ffffff;
}

.about-banner__title-card h1 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(2.25rem, 5vw, 3.35rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-banner__title-card p {
  margin: 1.2rem 0 0;
  color: #ffffff;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1rem, 2vw, 1.45rem);
  font-weight: 800;
  line-height: 1.25;
}

@media (max-width: 700px) {
  .about-banner {
    min-height: 460px;
  }

  .about-banner__eyebrow {
    right: 1rem;
    left: 1rem;
    bottom: 11rem;
  }

  .about-banner__title-card {
    right: 1rem;
    left: 1rem;
    width: auto;
  }
}

.about-intro-section {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: clamp(2.5rem, 6vw, 4.75rem) clamp(1rem, 4vw, 2.5rem);
}

.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 340px);
  align-items: stretch;
  gap: clamp(1.5rem, 4vw, 3rem);
}

.about-intro__content {
  display: grid;
  align-content: start;
  gap: 1.25rem;
}

.about-intro__content p,
.about-intro__more p {
  margin: 0;
  color: #1f2937;
  font-size: clamp(1rem, 1.5vw, 1.12rem);
  font-weight: 500;
  line-height: 1.8;
}

.about-intro__more {
  width: 100%;
}

.about-intro__more summary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 1rem;
  border-radius: 6px;
  background: #13afe3;
  color: #ffffff;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 900;
  list-style: none;
  text-transform: uppercase;
}

.about-intro__more summary::-webkit-details-marker {
  display: none;
}

.about-intro__more[open] summary {
  margin-bottom: 1rem;
  background: #0f172a;
}

.about-intro__image-slot {
  min-height: 260px;
  border-radius: 8px;
  background:
    linear-gradient(rgba(19, 175, 227, 0.14), rgba(19, 175, 227, 0.14)),
    url("https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg") center / contain no-repeat,
    #eef8fc;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
}

@media (max-width: 820px) {
  .about-intro {
    grid-template-columns: 1fr;
  }

  .about-intro__image-slot {
    min-height: 190px;
  }
}

.about-video-section {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) clamp(2.75rem, 6vw, 5rem);
}

.about-video {
  overflow: hidden;
  border-radius: 8px;
  background: #0f172a;
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.18);
}

.about-video__media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
  object-fit: cover;
}

.about-mission-section {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) clamp(3rem, 7vw, 5.5rem);
}

.about-mission {
  display: grid;
  grid-template-columns: minmax(260px, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(1.5rem, 4vw, 3.25rem);
  align-items: center;
}

.about-mission__image {
  min-height: clamp(260px, 35vw, 420px);
  border-radius: 8px;
  background:
    linear-gradient(rgba(19, 175, 227, 0.08), rgba(19, 175, 227, 0.08)),
    url("https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg") center / contain no-repeat,
    #eef8fc;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
}

.about-mission__content {
  display: grid;
  gap: 1rem;
}

.about-mission__content h2 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-mission__content p {
  margin: 0;
  color: #1f2937;
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
  font-weight: 600;
  line-height: 1.75;
}

@media (max-width: 820px) {
  .about-mission {
    grid-template-columns: 1fr;
  }
}

.about-challenges-section {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) clamp(3rem, 7vw, 5.5rem);
}

.about-challenges {
  display: grid;
  gap: clamp(1.25rem, 3vw, 2rem);
  padding: clamp(1.5rem, 4vw, 2.75rem);
  border-radius: 8px;
  background: #f3f9fc;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
}

.about-challenges__header {
  display: grid;
  gap: 0.8rem;
}

.about-challenges__header h2 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(2rem, 4vw, 3.1rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-challenges__header p,
.about-challenges__closing {
  margin: 0;
  color: #1f2937;
  font-size: clamp(1rem, 1.7vw, 1.18rem);
  font-weight: 650;
  line-height: 1.75;
}

.about-challenges__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1rem, 2.5vw, 1.5rem);
}

.about-challenge-card {
  display: grid;
  overflow: hidden;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.1);
  color: #263244;
  text-decoration: none;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.about-challenge-card:hover,
.about-challenge-card:focus-visible {
  transform: translateY(-3px);
  box-shadow: 0 20px 38px rgba(15, 23, 42, 0.16);
  outline: none;
}

.about-challenge-card img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.about-challenge-card__body {
  display: grid;
  gap: 0.55rem;
  padding: 1rem;
}

.about-challenge-card__body strong {
  color: #0f172a;
  font-size: 1.08rem;
  font-weight: 900;
  line-height: 1.2;
}

.about-challenge-card__body span {
  color: #334155;
  font-size: 0.96rem;
  font-weight: 600;
  line-height: 1.55;
}

.about-challenge-card__body .about-challenge-card__link {
  color: #0284c7;
  font-size: 0.85rem;
  font-weight: 900;
  text-transform: uppercase;
}

.about-challenges__closing {
  max-width: 850px;
  color: #0f172a;
  font-weight: 800;
}

@media (max-width: 760px) {
  .about-challenges__cards {
    grid-template-columns: 1fr;
  }
}

.about-work-section {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) clamp(3rem, 7vw, 5.5rem);
}

.about-work {
  display: grid;
  gap: clamp(1.5rem, 4vw, 2.5rem);
}

.about-work h2 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(2rem, 4vw, 3.1rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-work__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.about-work-card {
  display: grid;
  align-content: start;
  gap: 0.8rem;
  min-height: 230px;
  padding: 1.25rem;
  border-radius: 8px;
  background: #ffffff;
  box-shadow:
    inset 0 0 0 1px rgba(15, 23, 42, 0.08),
    0 14px 30px rgba(15, 23, 42, 0.08);
}

.about-work-card__icon {
  display: inline-grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border-radius: 6px;
  background: #13afe3;
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 900;
}

.about-work-card h3 {
  margin: 0;
  color: #0f172a;
  font-size: 1.12rem;
  font-weight: 900;
  line-height: 1.25;
}

.about-work-card p {
  margin: 0;
  color: #334155;
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.6;
}

@media (max-width: 980px) {
  .about-work__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .about-work__grid {
    grid-template-columns: 1fr;
  }
}
.about-work-card {
  display: grid;
  overflow: hidden;
  min-height: 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: #ffffff;
  color: inherit;
  cursor: pointer;
  font: inherit;
  text-align: left;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.about-work-card:hover,
.about-work-card:focus-visible {
  transform: translateY(-3px);
  box-shadow:
    inset 0 0 0 1px rgba(15, 23, 42, 0.08),
    0 20px 38px rgba(15, 23, 42, 0.14);
  outline: none;
}

.about-work-card img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.about-work-card__body {
  display: grid;
  gap: 0.7rem;
  padding: 1rem;
}

.about-work-card__title {
  color: #0f172a;
  font-size: 1.12rem;
  font-weight: 900;
  line-height: 1.25;
}

.about-work-card__text {
  color: #334155;
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.6;
}

.about-work-card__action {
  color: #0284c7;
  font-size: 0.85rem;
  font-weight: 900;
  text-transform: uppercase;
}

.about-work-modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(15, 23, 42, 0.68);
}

.about-work-modal__panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(260px, 0.9fr) minmax(0, 1fr);
  width: min(920px, 100%);
  max-height: min(720px, calc(100vh - 2rem));
  overflow: auto;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.32);
}

.about-work-modal__panel > img {
  width: 100%;
  height: 100%;
  min-height: 360px;
  object-fit: cover;
}

.about-work-modal__content {
  display: grid;
  align-content: center;
  gap: 1rem;
  padding: clamp(1.5rem, 4vw, 2.5rem);
}

.about-work-modal__content h3 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-work-modal__content p {
  margin: 0;
  color: #334155;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.75;
}

.about-work-modal__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  justify-self: start;
  min-height: 44px;
  padding: 0 1.1rem;
  border-radius: 6px;
  background: #13afe3;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 900;
  text-decoration: none;
  text-transform: uppercase;
}

.about-work-modal__close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 1;
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: #ffffff;
  color: #0f172a;
  cursor: pointer;
  font-size: 1.7rem;
  font-weight: 400;
  line-height: 1;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.18);
}

@media (max-width: 760px) {
  .about-work-modal__panel {
    grid-template-columns: 1fr;
  }

  .about-work-modal__panel > img {
    min-height: 220px;
    max-height: 300px;
  }
}
</style>

<style scoped>
.about-page {
  background: #ffffff;
  color: #101820;
}

.about-hero {
  position: relative;
  min-height: 640px;
  overflow: hidden;
  color: #ffffff;
  isolation: isolate;
}

.about-hero img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-hero__overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(8, 28, 24, 0.9), rgba(8, 28, 24, 0.5) 58%, rgba(8, 28, 24, 0.14));
}

.about-hero__content {
  margin-left: 5rem;
  display: grid;
  align-content: center;
  min-height: 640px;
  padding-top: 5rem;
  padding-bottom: 4rem;
}

.about-hero__content p {
  max-width: 600px;
  font-size: clamp(1rem, 2vw, 1.15rem);
  line-height: 1.7;
}

.about-eyebrow {
  margin: 0 0 0.8rem;
  color: #34c0f7;
  background: rgba(52, 192, 247, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: uppercase;
}

.about-hero h1 {
  max-width: 900px;
  margin: 0;
  font-size: clamp(3rem, 8vw, 5.1rem);
  font-weight: 950;
  line-height: 0.98;
  text-transform: uppercase;
}

.about-hero p:last-child {
  max-width: 720px;
  margin: 1.2rem 0 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.12rem;
  line-height: 1.7;
}

.about-rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.7rem;
  background: #34c0f7;
}

.about-intro__grid,
.about-story__grid {
  display: grid;
  justify-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 6vw, 5rem);
}

.about-intro h2,
.about-mission h2,
.about-breakthroughs h2,
.about-story h2,
.about-values h2,
.about-cta h2 {
  margin: 0;
  color: #101820;
  font-size: clamp(2rem, 4vw, 3.45rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.about-intro__copy {
  display: grid;
  gap: 1rem;
}

.about-intro__copy p,
.about-mission p,
.about-section-heading p,
.about-card-grid p,
.about-story p,
.about-story li,
.about-value-grid p,
.about-cta p {
  margin: 0;
  color: #36413d;
  font-size: 1rem;
  line-height: 1.7;
}

.about-mission {
  background: #f5f2eb;
}

.about-mission__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.about-mission article {
  min-height: 310px;
  padding: clamp(1.4rem, 4vw, 2.3rem);
  border-top: 5px solid #e12a20;
  border-radius: 8px;
  background: #ffffff;
}

.about-mission span {
  display: block;
  margin-bottom: 1rem;
  color: #e12a20;
  font-size: 1rem;
  font-weight: 950;
}

.about-mission p {
  margin-top: 1rem;
}

.about-section-heading {
  max-width: 820px;
  margin-bottom: 1.4rem;
}

.about-section-heading p {
  margin-top: 0.85rem;
  max-width: 720px;
}

.about-card-grid,
.about-value-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.about-card-grid article {
  min-height: 250px;
  padding: 1.35rem;
  border-radius: 8px;
  background: #101820;
  color: #ffffff;
}

.about-card-grid strong {
  display: block;
  margin-bottom: 0.8rem;
  color: #ffd45a;
  font-size: 1.8rem;
  font-weight: 950;
  line-height: 1.1;
  text-transform: uppercase;
}

.about-card-grid p {
  color: rgba(255, 255, 255, 0.86);
}

.about-story {
  padding: clamp(2.5rem, 6vw, 5rem) 0;
  background: #ffffff;
}

.about-story__image {
  min-height: 430px;
  overflow: hidden;
}

.about-story__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-story__copy {
  align-self: center;
}

.about-story p {
  margin-top: 1rem;
}

.about-story ul {
  display: grid;
  gap: 0.85rem;
  margin: 1.2rem 0 0;
  padding: 0;
  list-style: none;
}

.about-story li {
  position: relative;
  padding-left: 1.55rem;
  font-weight: 750;
}

.about-story li::before {
  position: absolute;
  top: 0.58rem;
  left: 0;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  background: #e12a20;
  content: "";
}

.about-values {
  background: #f5f2eb;
}

.about-value-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.about-value-grid article {
  min-height: 190px;
  padding: 1.2rem;
  border-top: 5px solid #e12a20;
  border-radius: 8px;
  background: #ffffff;
}

.about-value-grid h3 {
  margin: 0 0 0.65rem;
  color: #101820;
  font-size: 1.15rem;
  font-weight: 950;
  text-transform: uppercase;
}

.about-cta {
  background: #e12a20;
  color: #ffffff;
  text-align: center;
}

.about-cta h2,
.about-cta p {
  color: #ffffff;
}

.about-cta__inner {
  display: grid;
  justify-items: center;
  gap: 1rem;
  max-width: 860px;
}

.about-cta p {
  max-width: 650px;
  color: rgba(255, 255, 255, 0.9);
}

.about-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  justify-content: center;
}

.about-cta__actions a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 1.25rem;
  border: 1px solid #ffffff;
  border-radius: 4px;
  color: #ffffff;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.about-cta__actions a:last-child {
  background: #ffffff;
  color: #e12a20;
}

.about-cta__actions a:hover {
  background: #ffffff;
  color: #e12a20;
}

.about-cta__actions a:last-child:hover {
  background: #101820;
  border-color: #101820;
  color: #ffffff;
}

@media (max-width: 1020px) {
  .about-value-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .about-hero,
  .about-hero__content {
    min-height: 560px;
  }

  .about-intro__grid,
  .about-story__grid,
  .about-mission__grid {
    grid-template-columns: 1fr;
  }

  .about-card-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .about-hero h1 {
    font-size: clamp(2.45rem, 14vw, 4rem);
  }

  .about-value-grid {
    grid-template-columns: 1fr;
  }
}
</style>
