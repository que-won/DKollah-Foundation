<template>
  <main class="about-page">
 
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
      <div class="about-intro__intro-row">
        <p class="about-intro__lead">
          The DKollah Foundation for Hope and Development was founded by Mr. 
          Daniel Y. Kollah, who serves as the Chief Executive Officer, Founder, and Chief 
          Financier of all its projects and activities. His vision for a better Liberia, rooted in 
          compassion and service, gave birth to an organization that is committed to transforming lives 
          and communities across the nation. From its inception, the Foundation has stood as a beacon of 
          hope, driven by the belief that every individual
           deserves the opportunity to survive, learn, and thrive.  
        </p>

        <div class="about-intro__image-slot" aria-hidden="true"></div>
      </div>

      <details class="about-intro__more">
          <summary>Read more</summary>
          <p>
            As a Liberian nonprofit organization, the DKollah Foundation dedicates its 
            efforts to improving lives through education, health promotion, community development,
             youth empowerment, and humanitarian outreach. These pillars form the core of its 
             mission, ensuring that vulnerable children, women, and youth are not left behind in 
             the pursuit of progress. By working closely with families, communities, and partners, 
             the Foundation creates sustainable solutions that
             address immediate needs while laying the groundwork for long‑term development.  
          </p>
          <p>
            Education remains at the heart of the Foundation’s work, 
            with initiatives that provide scholarships, literacy programs, 
            and vocational training to empower young people. In the area of health, the 
            Foundation promotes awareness, preventive care, and outreach services to strengthen 
            community well‑being. Its community development projects focus on housing, sanitation, 
            and empowerment, while youth empowerment programs nurture leadership, entrepreneurship, 
            and skills training. Humanitarian outreach ensures that the most vulnerable especially children 
            and women receive protection, support, and opportunities to rebuild their lives.  
            </p>
            <p>
            The DKollah Foundation is more than an organization; it is a movement 
            of hope and resilience. Guided by the vision of its founder, Mr. Daniel Y. 
            Kollah, it continues to inspire change, uplift communities, and build a future where
             every Liberian can live with dignity and opportunit
            </p>

        </details>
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
 <hr class=" border-4 border-blue-900" />
  <section class="about-mission-section" aria-labelledby="about-mission-title">
    <div class="about-mission">
      <div class="about-mission__image" aria-hidden="true"></div>
      <div class="about-mission__content">
        <h2 id="about-mission-title">Our Mission</h2>
        <p>
          Our mission is to empower vulnerable individuals and communities through quality education, 
          youth and women empowerment, sports development, healthcare support, skills training, 
          environmental sustainability, and humanitarian assistance. We are committed to promoting hope, 
          self-reliance, and sustainable development by 
          creating opportunities that improve lives and strengthen communities across Liberia.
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
<hr class=" w-48  border-t-8 ml-auto border-blue-900" />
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
<hr class=" my-4 border-1 border-blue-900" />

  <section class="about-approach-section" aria-labelledby="about-approach-title">
    <div class="about-approach">
      <h2 id="about-approach-title">Our Approach</h2>
      <div class="about-approach__grid">
        <article class="about-approach-card">
          <div class="about-approach-card__media">
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80"
              alt="Community leaders working together"
            />
            <span class="about-approach-card__number" aria-hidden="true">01</span>
          </div>
          <div class="about-approach-card__body">
            <h3>Community-driven</h3>
            <p>We partner with local leaders and families to design solutions that last.</p>
          </div>
        </article>

        <article class="about-approach-card">
          <div class="about-approach-card__media">
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80"
              alt="Children and families receiving support"
            />
            <span class="about-approach-card__number" aria-hidden="true">02</span>
          </div>
          <div class="about-approach-card__body">
            <h3>Inclusive</h3>
            <p>We focus on the most disadvantaged, ensuring no one is left behind.</p>
          </div>
        </article>

        <article class="about-approach-card">
          <div class="about-approach-card__media">
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80"
              alt="Team planning sustainable community programs"
            />
            <span class="about-approach-card__number" aria-hidden="true">03</span>
          </div>
          <div class="about-approach-card__body">
            <h3>Sustainable</h3>
            <p>Our programs build resilience and self-reliance for long-term impact.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="about-vision-section" aria-labelledby="about-vision-title">
    <div class="about-vision">
      <div class="about-vision__image" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1100&q=80"
          alt=""
        />
      </div>

      <div class="about-vision__content">
        <h2 id="about-vision-title">Vision Statement</h2>
        <p>
          To build a society where every individual has access to quality education, 
          equal opportunities, improved healthcare, sustainable livelihoods, and the hope to 
          achieve their full potential, creating resilient, 
          empowered, and prosperous communities across Liberia and beyond.
        </p>
      </div>
    </div>
  </section>

  <section class="about-accountability-section" aria-labelledby="about-accountability-title">
    <div class="about-accountability">
      <div class="about-accountability__content">
        <h2 id="about-accountability-title">Accountability &amp; Transparency</h2>
        <p>
          We are committed to honesty, openness, and responsible stewardship in all our 
          actions and decisions. We uphold the highest standards of integrity by ensuring that our 
          resources are managed efficiently, our processes are transparent, and we remain accountable to our 
          beneficiaries, partners, donors, and the communities we serve.
        </p>
      </div>
    </div>
  </section>


  <section class="home-newsletter-section" aria-labelledby="home-newsletter-title">
    <div class="home-newsletter">
      <h2 id="home-newsletter-title">Stay Updated</h2>
      <p>Subscribe to our newsletter for updates on our programs and initiatives.</p>
      <form class="home-newsletter__form" aria-label="Newsletter signup">
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          autocomplete="email"
        />
        <button type="submit">Subscribe</button>
      </form>
    </div>
  </section>

  <section class="about-difference-section" aria-labelledby="about-difference-title">
    <div class="about-difference">
      <span class="about-section-kicker">Take action</span>
      <h2 id="about-difference-title">Make a Difference Today</h2>
      <p>
        Your support helps us continue our mission to build hope and development in
        communities that need it most.
      </p>
      <div class="about-difference__actions">
        <RouterLink to="/donate">Donate Now</RouterLink>
        <RouterLink to="/programs">Learn More</RouterLink>
      </div>
    </div>
  </section>

  </main>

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
    <!-- <section class="about-intro section-padding" aria-labelledby="intro-title">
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
    </section> -->

    <!-- <section class="about-mission section-padding" aria-labelledby="mission-title">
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
    </section> -->

    <!-- <section class="about-breakthroughs section-padding" aria-labelledby="breakthroughs-title">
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
    </section> -->

    <!-- <section class="about-story" aria-labelledby="story-title">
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
    </section> -->

    <!-- <section class="about-values section-padding" aria-labelledby="values-title">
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
    </section> -->

    <!-- <section class="about-cta section-padding" aria-labelledby="about-cta-title">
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
    </section> -->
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
  gap: clamp(1.5rem, 4vw, 2.25rem);
}

.about-intro__intro-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 320px);
  align-items: start;
  gap: clamp(1rem, 3vw, 1.75rem);
}

.about-intro__lead,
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
  width: min(100%, 320px);
  min-height: 260px;
  border-radius: 8px;
  background:
    linear-gradient(rgba(19, 175, 227, 0.14), rgba(19, 175, 227, 0.14)),
    url("https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg") center / contain no-repeat,
    #eef8fc;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
  align-self: flex-start;
}

@media (max-width: 820px) {
  .about-intro__intro-row {
    grid-template-columns: 1fr;
  }

  .about-intro__image-slot {
    width: 100%;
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
  width: 100%;
  margin-left: 0;
  margin-right: 0;
  margin-bottom: 100px;
  padding: 0;
  
}

.about-mission {
  display: grid;
  grid-template-columns: minmax(360px, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(1.5rem, 4vw, 3.25rem);
  align-items: center;
  margin-right: 80px;
}

.about-mission__image {
  min-height: clamp(260px, 23vw, 820px);
  border-radius: 0px;
  margin-left: 80px;
  background:
    linear-gradient(rgba(19, 175, 227, 0.07), rgba(19, 175, 227, 0.07)),
    url("https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Impacts_2_fonf7x.png") center / contain no-repeat,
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

.about-approach-section {
  width: min(100%, 1200px);
  margin: 80px auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) clamp(3rem, 7vw, 5.5rem);
}

.about-approach {
  display: grid;
  gap: clamp(1.5rem, 4vw, 2.5rem);
}

.about-approach h2 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(2rem, 4vw, 3.1rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-approach__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 2.5vw, 1.5rem);
}

.about-approach-card {
  display: grid;
  overflow: hidden;
  min-height: 100%;
  padding: 0;
  border-radius: 8px;
  background: #ffffff;
  color: #0f172a;
  box-shadow:
    inset 0 0 0 1px rgba(15, 23, 42, 0.08),
    0 16px 34px rgba(15, 23, 42, 0.12);
}

.about-approach-card__media {
  position: relative;
  min-height: 210px;
  overflow: hidden;
  background: #d9eef6;
}

.about-approach-card__media::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.06), rgba(15, 23, 42, 0.28));
  content: "";
}

.about-approach-card__media img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 210px;
  object-fit: cover;
  transition: transform 220ms ease;
}

.about-approach-card:hover .about-approach-card__media img {
  transform: scale(1.04);
}

.about-approach-card__body {
  display: grid;
  gap: 0.85rem;
  padding: clamp(1.15rem, 3vw, 1.5rem);
}

.about-approach-card__number {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  z-index: 1;
  display: inline-grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 6px;
  background: #13afe3;
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 900;
}

.about-approach-card h3 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(1.25rem, 2.4vw, 1.65rem);
  font-weight: 900;
  line-height: 1.15;
}

.about-approach-card p {
  margin: 0;
  color: #334155;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.65;
}

@media (max-width: 860px) {
  .about-approach__grid {
    grid-template-columns: 1fr;
  }
}

.about-vision-section {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) clamp(3rem, 7vw, 5.5rem);
}

.about-vision {
  display: grid;
  grid-template-columns: minmax(280px, 0.95fr) minmax(0, 1.05fr);
  overflow: hidden;
  border-radius: 8px;
  background: #0f172a;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.14);
}

.about-vision__image {
  min-height: clamp(360px, 42vw, 520px);
  background: #d9eef6;
}

.about-vision__image img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  object-fit: cover;
}

.about-vision__content {
  display: grid;
  align-content: center;
  gap: 1.2rem;
  padding: clamp(1.5rem, 5vw, 3.25rem);
  color: #ffffff;
}

.about-vision__content h2 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-vision__content p {
  margin: 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: clamp(1rem, 1.8vw, 1.2rem);
  font-weight: 700;
  line-height: 1.65;
}

.about-vision__content ul {
  display: grid;
  gap: 0.85rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-vision__content li {
  position: relative;
  padding-left: 1.7rem;
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  font-weight: 650;
  line-height: 1.6;
}

.about-vision__content li::before {
  position: absolute;
  top: 0.55rem;
  left: 0;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 999px;
  background: #13afe3;
  content: "";
}

@media (max-width: 860px) {
  .about-vision {
    grid-template-columns: 1fr;
  }

  .about-vision__image {
    min-height: 280px;
  }
}

.about-accountability-section {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) clamp(3rem, 7vw, 5.5rem);
}

.about-accountability {
  position: relative;
  display: grid;
  min-height: clamp(360px, 42vw, 520px);
  place-items: center;
  overflow: hidden;
  border-radius: 8px;
  background:
    linear-gradient(rgba(15, 23, 42, 0.58), rgba(15, 23, 42, 0.68)),
    url("https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80") center / cover no-repeat;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.14);
}

.about-accountability__content {
  display: grid;
  gap: 1rem;
  width: min(760px, calc(100% - 2rem));
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.94);
  color: #0f172a;
  text-align: center;
}

.about-accountability__content h2 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(2rem, 4vw, 3.1rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-accountability__content p {
  margin: 0;
  color: #334155;
  font-size: clamp(1rem, 1.8vw, 1.18rem);
  font-weight: 650;
  line-height: 1.75;
}

.about-updates-section
 {
  position: relative;
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: clamp(3rem, 5vw, 4rem) clamp(1rem, 4vw, 2.5rem);
}

.about-updates {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 0.75fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: center;
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.1);
}

.about-section-kicker {
  color: #0284c7;
  font-size: 0.82rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.about-updates__content,
.about-difference {
  display: grid;
  gap: 1rem;
}

.about-updates__content h2,
.about-difference h2 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(2rem, 4vw, 3.15rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0;
}

.about-updates__content p,
.about-difference p {
  margin: 0;
  color: #334155;
  font-size: clamp(1rem, 1.8vw, 1.18rem);
  font-weight: 650;
  line-height: 1.75;
}

.about-updates__form {
  display: grid;
  gap: 0.7rem;
}

.about-updates__form label {
  color: #0f172a;
  font-size: 0.9rem;
  font-weight: 900;
}

.about-updates__form div {
  display: flex;
  gap: 0.65rem;
}

.about-updates__form input {
  min-width: 0;
  flex: 1;
  height: 48px;
  border: 1px solid rgba(15, 23, 42, 0.16);
  border-radius: 6px;
  padding: 0 0.9rem;
  color: #0f172a;
  font: inherit;
}

.about-updates__form button,
.about-difference__actions a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  border: 0;
  border-radius: 6px;
  background: #13afe3;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 900;
  padding: 0 1.2rem;
  text-decoration: none;
  text-transform: uppercase;
}

.about-difference {
  position: relative;
  overflow: hidden;
  align-items: center;
  justify-items: center;
  min-height: 260px;
  padding: clamp(2rem, 5vw, 3.5rem);
  border-radius: 8px;
  background:
    linear-gradient(rgba(15, 23, 42, 0.78), rgba(15, 23, 42, 0.72)),
    url("https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=80") center / cover no-repeat;
  color: #ffffff;
  text-align: center;
  box-shadow: 0 22px 52px rgba(15, 23, 42, 0.16);
}

.about-difference .about-section-kicker,
.about-difference h2,
.about-difference p {
  color: #ffffff;
}

.about-difference p {
  max-width: 720px;
}

.about-difference__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  justify-content: center;
}

.about-difference__actions a:last-child {
  background: #ffffff;
  color: #0f172a;
}

@media (max-width: 820px) {
  .about-updates {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .about-updates__form div {
    flex-direction: column;
  }
}
.about-page {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 8% 18%, rgba(19, 175, 227, 0.1) 0 0.5rem, transparent 0.55rem),
    radial-gradient(circle at 92% 32%, rgba(234, 88, 12, 0.12) 0 0.45rem, transparent 0.5rem),
    radial-gradient(circle at 18% 76%, rgba(15, 23, 42, 0.08) 0 0.4rem, transparent 0.45rem),
    linear-gradient(90deg, rgba(15, 23, 42, 0.035) 1px, transparent 1px),
    linear-gradient(180deg, rgba(15, 23, 42, 0.03) 1px, transparent 1px),
    linear-gradient(135deg, rgba(19, 175, 227, 0.08) 0 18%, transparent 18% 100%),
    linear-gradient(315deg, rgba(15, 23, 42, 0.05) 0 14%, transparent 14% 100%),
    #ffffff;
  background-size:
    auto,
    auto,
    auto,
    72px 72px,
    72px 72px,
    auto,
    auto,
    auto;
}

.about-page::before,
.about-page::after {
  position: absolute;
  z-index: 0;
  pointer-events: none;
  content: "";
}

.about-page::before {
  top: 720px;
  right: -150px;
  width: 360px;
  height: 360px;
  border: 34px solid rgba(19, 175, 227, 0.12);
  border-radius: 32px;
  transform: rotate(18deg);
}

.about-page::after {
  bottom: 14%;
  left: -120px;
  width: 360px;
  height: 300px;
  background: rgba(234, 88, 12, 0.08);
  clip-path: polygon(0 0, 100% 20%, 82% 100%, 0 78%);
  transform: rotate(-8deg);
}

.about-page > section {
  position: relative;
  z-index: 1;
}

.about-intro-section,
.about-video-section,
.about-mission-section,
.about-challenges-section,
.about-work-section,
.about-approach-section,
.about-vision-section,
.about-accountability-section {
  position: relative;
}

.about-intro-section::after,
.about-video-section::after,
.about-work-section::after,
.about-approach-section::after {
  position: absolute;
  right: clamp(1rem, 4vw, 2.5rem);
  bottom: clamp(1.1rem, 2vw, 1.7rem);
  z-index: -1;
  width: min(22vw, 190px);
  height: 3px;
  border-radius: 99px;
  background: linear-gradient(90deg, #13afe3, rgba(19, 175, 227, 0));
  content: "";
}

.about-video-section::after,
.about-approach-section::after {
  right: auto;
  left: clamp(1rem, 4vw, 2.5rem);
  background: linear-gradient(90deg, rgba(234, 88, 12, 0.82), rgba(234, 88, 12, 0));
}

.about-video-section,
.about-accountability-section {
  background:
    linear-gradient(90deg, transparent 0, transparent clamp(1rem, 4vw, 2.5rem), rgba(19, 175, 227, 0.055) clamp(1rem, 4vw, 2.5rem), rgba(19, 175, 227, 0.055) calc(100% - clamp(1rem, 4vw, 2.5rem)), transparent calc(100% - clamp(1rem, 4vw, 2.5rem))),
    transparent;
}

.about-mission-section,
.about-work-section {
  background:
    linear-gradient(90deg, transparent 0, transparent clamp(1rem, 4vw, 2.5rem), rgba(15, 23, 42, 0.035) clamp(1rem, 4vw, 2.5rem), rgba(15, 23, 42, 0.035) calc(100% - clamp(1rem, 4vw, 2.5rem)), transparent calc(100% - clamp(1rem, 4vw, 2.5rem))),
    transparent;
}

.about-intro-section::before,
.about-work-section::before,
.about-vision-section::before,
.about-mission-section::after,
.about-challenges-section::after,
.about-accountability-section::after,
.about-mission-section::before,
.about-challenges-section::before {
  position: absolute;
  z-index: -1;
  width: min(40vw, 420px);
  height: min(22vw, 240px);
  background: rgba(19, 175, 227, 0.07);
  clip-path: polygon(10% 0, 100% 0, 88% 100%, 0 78%);
  content: "";
}

.about-intro-section::before {
  top: 2rem;
  right: -7rem;
}

.about-work-section::before {
  top: -1.5rem;
  left: -8rem;
  background: rgba(15, 23, 42, 0.045);
}

.about-vision-section::before {
  right: -8rem;
  bottom: 1rem;
  background: rgba(234, 88, 12, 0.075);
}

.about-mission-section::before,
.about-challenges-section::before {
  width: clamp(84px, 12vw, 138px);
  height: clamp(84px, 12vw, 138px);
  border: 18px solid rgba(19, 175, 227, 0.11);
  border-radius: 999px;
  background: transparent;
  clip-path: none;
}

.about-mission-section::before {
  top: 1.2rem;
  left: clamp(1rem, 4vw, 2.5rem);
}

.about-challenges-section::before {
  right: clamp(1rem, 4vw, 2.5rem);
  bottom: 1rem;
  border-color: rgba(234, 88, 12, 0.12);
}

.about-mission-section::after {
  right: -5rem;
  bottom: 2rem;
  width: min(34vw, 320px);
  height: min(20vw, 190px);
  background: rgba(19, 175, 227, 0.06);
  transform: rotate(8deg);
}

.about-challenges-section::after {
  top: 1rem;
  left: -7rem;
  width: min(30vw, 300px);
  height: min(18vw, 180px);
  background: rgba(234, 88, 12, 0.06);
  transform: rotate(-12deg);
}

.about-accountability-section::after {
  top: -2rem;
  right: -6rem;
  width: min(32vw, 340px);
  height: min(18vw, 190px);
  background: rgba(15, 23, 42, 0.055);
  transform: rotate(12deg);
}

.about-banner {
  border-top: 0;
}

.about-intro__image-slot,
.about-mission__image {
  box-shadow: 0 16px 34px rgba(15, 23, 42, 0.08);
}

.about-challenges {
  background: rgba(243, 249, 252, 0.86);
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.08);
}

.about-challenge-card,
.about-work-card,
.about-approach-card {
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1);
}

.about-challenge-card:hover,
.about-challenge-card:focus-visible,
.about-work-card:hover,
.about-work-card:focus-visible {
  box-shadow: 0 22px 44px rgba(15, 23, 42, 0.15);
}

.about-video,
.about-vision,
.about-accountability {
  box-shadow: 0 22px 50px rgba(15, 23, 42, 0.13);
}

@media (max-width: 760px) {
  .about-page::before,
  .about-page::after,
  .about-intro-section::before,
  .about-work-section::before,
  .about-vision-section::before,
  .about-video-section::after,
  .about-approach-section::after,
  .about-intro-section::after,
  .about-work-section::after,
  .about-mission-section::before,
  .about-challenges-section::before,
  .about-mission-section::after,
  .about-challenges-section::after,
  .about-accountability-section::after {
    opacity: 0.55;
  }
}
/* Circle-only page decoration overrides */
.about-page {
  background:
    radial-gradient(circle at 8% 12%, rgba(19, 175, 227, 0.08) 0 120px, transparent 121px),
    radial-gradient(circle at 94% 34%, rgba(234, 88, 12, 0.08) 0 150px, transparent 151px),
    radial-gradient(circle at 12% 72%, rgba(15, 23, 42, 0.045) 0 170px, transparent 171px),
    #ffffff;
}

.about-page::before,
.about-page::after,
.about-intro-section::before,
.about-intro-section::after,
.about-video-section::after,
.about-mission-section::before,
.about-mission-section::after,
.about-challenges-section::before,
.about-challenges-section::after,
.about-work-section::before,
.about-work-section::after,
.about-approach-section::after,
.about-vision-section::before,
.about-accountability-section::after {
  border-radius: 999px;
  clip-path: none;
  pointer-events: none;
}

.about-page::before {
  top: 680px;
  right: -170px;
  width: 360px;
  height: 360px;
  border: 0;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.92) 0 43%, transparent 44%),
    conic-gradient(from 80deg, rgba(19, 175, 227, 0.18), rgba(234, 88, 12, 0.12), rgba(19, 175, 227, 0.18));
  transform: none;
}

.about-page::after {
  bottom: 10%;
  left: -150px;
  width: 320px;
  height: 320px;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.9) 0 48%, transparent 49%),
    conic-gradient(from 220deg, rgba(234, 88, 12, 0.14), rgba(19, 175, 227, 0.13), rgba(15, 23, 42, 0.08), rgba(234, 88, 12, 0.14));
  transform: none;
}

.about-intro-section::before {
  top: 2.5rem;
  right: -90px;
  width: 220px;
  height: 220px;
  background: radial-gradient(circle, rgba(19, 175, 227, 0.12) 0 58%, transparent 59%);
}

.about-intro-section::after,
.about-video-section::after,
.about-work-section::after,
.about-approach-section::after {
  right: clamp(1rem, 6vw, 4rem);
  bottom: 1.2rem;
  width: 86px;
  height: 86px;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.95) 0 42%, transparent 43%),
    conic-gradient(from 140deg, rgba(19, 175, 227, 0.22), rgba(234, 88, 12, 0.15), rgba(19, 175, 227, 0.22));
}

.about-video-section::after,
.about-approach-section::after {
  right: auto;
  left: clamp(1rem, 6vw, 4rem);
}

.about-mission-section::before {
  top: 0.4rem;
  left: clamp(1rem, 4vw, 2.5rem);
  width: 138px;
  height: 138px;
  border: 16px solid rgba(19, 175, 227, 0.14);
  background: transparent;
}

.about-mission-section::after {
  right: -70px;
  bottom: 2rem;
  width: 210px;
  height: 210px;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.9) 0 50%, transparent 51%),
    conic-gradient(from 20deg, rgba(19, 175, 227, 0.16), rgba(234, 88, 12, 0.12), rgba(19, 175, 227, 0.16));
  transform: none;
}

.about-challenges-section::before {
  right: clamp(1rem, 4vw, 2.5rem);
  bottom: 0.4rem;
  width: 120px;
  height: 120px;
  border: 14px solid rgba(234, 88, 12, 0.14);
  background: transparent;
}

.about-challenges-section::after {
  top: 0.5rem;
  left: -95px;
  width: 230px;
  height: 230px;
  background: radial-gradient(circle, rgba(234, 88, 12, 0.1) 0 62%, transparent 63%);
  transform: none;
}

.about-work-section::before {
  top: -1rem;
  left: -110px;
  width: 260px;
  height: 260px;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.94) 0 46%, transparent 47%),
    conic-gradient(from 190deg, rgba(15, 23, 42, 0.08), rgba(19, 175, 227, 0.16), rgba(234, 88, 12, 0.1), rgba(15, 23, 42, 0.08));
}

.about-vision-section::before {
  right: -120px;
  bottom: 1rem;
  width: 280px;
  height: 280px;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.92) 0 50%, transparent 51%),
    conic-gradient(from 45deg, rgba(234, 88, 12, 0.15), rgba(19, 175, 227, 0.14), rgba(234, 88, 12, 0.15));
}

.about-accountability-section::after {
  top: -3rem;
  right: -80px;
  width: 210px;
  height: 210px;
  background: radial-gradient(circle, rgba(19, 175, 227, 0.11) 0 58%, transparent 59%);
  transform: none;
}

.about-updates-section::before,
.about-difference-section::before {
  position: absolute;
  z-index: -1;
  border-radius: 999px;
  pointer-events: none;
  content: "";
}

.about-updates-section::before {
  top: -2rem;
  left: -90px;
  width: 220px;
  height: 220px;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.92) 0 48%, transparent 49%),
    conic-gradient(from 160deg, rgba(19, 175, 227, 0.16), rgba(234, 88, 12, 0.1), rgba(19, 175, 227, 0.16));
}

.about-difference-section::before {
  right: -70px;
  bottom: 1rem;
  width: 160px;
  height: 160px;
  border: 18px solid rgba(19, 175, 227, 0.14);
}

@media (max-width: 760px) {
  .about-page::before,
  .about-page::after {
    width: 220px;
    height: 220px;
  }

  .about-intro-section::before,
  .about-mission-section::after,
  .about-challenges-section::after,
  .about-work-section::before,
  .about-vision-section::before,
  .about-accountability-section::after {
    width: 150px;
    height: 150px;
  }

  .about-intro-section::after,
  .about-video-section::after,
  .about-work-section::after,
  .about-approach-section::after {
    width: 58px;
    height: 58px;
  }
}
/* Home-style newsletter section */
.about-updates-section {
  left: 50%;
  width: 100vw;
  margin-left: -50vw;
  padding: clamp(5rem, 8vw, 6.8rem) clamp(1rem, 4vw, 2.5rem);
  background:
    linear-gradient(120deg, transparent 0 64%, #eafaff 64% 100%),
    #ffffff;
}

.about-updates-section::before {
  position: absolute;
  top: 0;
  right: 0;
  left: auto;
  z-index: 0;
  width: min(29vw, 540px);
  height: 9px;
  border: 0;
  border-radius: 0;
  background: #0c3d5c;
  content: "";
}

.about-updates-section::after {
  position: absolute;
  bottom: clamp(2.2rem, 5vw, 4.6rem);
  left: clamp(3rem, 9vw, 7rem);
  z-index: 0;
  width: clamp(64px, 7vw, 96px);
  height: clamp(64px, 7vw, 96px);
  border-radius: 0;
  background: #fae9ec;
  content: "";
  transform: rotate(45deg);
}

.about-updates {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  justify-items: center;
  gap: clamp(1.8rem, 4vw, 2.8rem);
  width: min(760px, 100%);
  margin: 0 auto;
  padding: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  text-align: center;
}

.about-updates .about-section-kicker {
  display: none;
}

.about-updates__content {
  justify-items: center;
  gap: 1.35rem;
}

.about-updates__content h2 {
  color: #26262d;
  font-size: clamp(2.25rem, 4vw, 3rem);
  line-height: 1.05;
}

.about-updates__content p {
  max-width: 690px;
  color: #334155;
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 500;
  line-height: 1.45;
}

.about-updates__content p {
  font-size: 0;
}

.about-updates__content p::after {
  display: block;
  content: "Subscribe to our newsletter for updates on our programs and initiatives.";
  color: #334155;
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 500;
  line-height: 1.45;
}

.about-updates__form {
  width: min(760px, 100%);
}

.about-updates__form label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.about-updates__form div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 158px;
  gap: 0.9rem;
}

.about-updates__form input {
  height: 62px;
  border: 1px solid #cdd6e1;
  border-radius: 8px;
  background: #ffffff;
  padding: 0 1.35rem;
  color: #0f172a;
  font-size: 1.12rem;
}

.about-updates__form input::placeholder {
  color: #9aa5b5;
}

.about-updates__form button {
  min-height: 62px;
  border-radius: 8px;
  background: #0c3d5c;
  font-size: 1.05rem;
  text-transform: none;
}

@media (max-width: 700px) {
  .about-updates-section {
    padding-block: 4.5rem;
    background:
      linear-gradient(150deg, transparent 0 48%, #eafaff 48% 100%),
      #ffffff;
  }

  .about-updates-section::after {
    opacity: 0.7;
  }

  .about-updates__form div {
    grid-template-columns: 1fr;
  }
}
/* Use the same Home-page newsletter design on About */
.about-updates-section {
  display: none !important;
}

.home-newsletter-section {
  position: relative;
  left: 50%;
  width: 100vw;
  margin-left: -50vw;
  padding: clamp(3rem, 5vw, 4rem) clamp(1rem, 4vw, 2.5rem);
  overflow: hidden;
  background:
    linear-gradient(120deg, transparent 0 64%, #eafaff 64% 100%),
    #ffffff;
}

.home-newsletter-section::before {
  position: absolute;
  top: 0;
  right: 0;
  width: min(29vw, 540px);
  height: 9px;
  background: #0c3d5c;
  content: "";
}

.home-newsletter-section::after {
  position: absolute;
  bottom: clamp(2.2rem, 5vw, 4.6rem);
  left: clamp(3rem, 9vw, 7rem);
  width: clamp(64px, 7vw, 96px);
  height: clamp(64px, 7vw, 96px);
  background: #fae9ec;
  content: "";
  transform: rotate(45deg);
}

.home-newsletter {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  width: min(760px, 100%);
  margin: 0 auto;
  text-align: center;
}

.home-newsletter h2 {
  margin: 0;
  color: #26262d;
  font-size: clamp(2.25rem, 4vw, 3rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: 0;
}

.home-newsletter p {
  max-width: 690px;
  margin: 1.55rem 0 2.65rem;
  color: #334155;
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 500;
  line-height: 1.45;
}

.home-newsletter__form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 158px;
  gap: 0.9rem;
  width: min(760px, 100%);
}

.home-newsletter__form input {
  min-width: 0;
  height: 62px;
  border: 1px solid #cdd6e1;
  border-radius: 8px;
  background: #ffffff;
  padding: 0 1.35rem;
  color: #0f172a;
  font: inherit;
  font-size: 1.12rem;
}

.home-newsletter__form input::placeholder {
  color: #9aa5b5;
}

.home-newsletter__form button {
  min-height: 62px;
  border: 0;
  border-radius: 8px;
  background: #0c3d5c;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-size: 1.05rem;
  font-weight: 900;
}

@media (max-width: 700px) {
  .home-newsletter-section {
    padding-block: 4.5rem;
    background:
      linear-gradient(150deg, transparent 0 48%, #eafaff 48% 100%),
      #ffffff;
  }

  .home-newsletter-section::after {
    opacity: 0.7;
  }

  .home-newsletter__form {
    grid-template-columns: 1fr;
  }
}
/* Home-style final CTA section */
.about-difference-section {
  left: 50%;
  width: 100vw;
  margin-left: -50vw;
  padding: 0;
}

.about-difference {
  position: relative;
  display: grid;
  justify-items: center;
  min-height: clamp(210px, 3vw, 270px);
  padding: clamp(4.5rem, 3vw, 5.8rem) clamp(1rem, 4vw, 2.5rem);
  border-radius: 0;
  background:
    linear-gradient(90deg, rgba(8, 36, 91, 0.94), rgba(9, 75, 117, 0.84), rgba(28, 185, 214, 0.74)),
    url("https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=80") center / cover no-repeat;
  box-shadow: none;
  color: #ffffff;
  text-align: center;
}

.about-difference::before,
.about-difference::after {
  position: absolute;
  top: 0;
  bottom: 0;
  width: min(18vw, 260px);
  background: rgba(70, 210, 231, 0.28);
  content: "";
  transform: skewX(-13deg);
  transform-origin: top;
}

.about-difference::before {
  right: 8vw;
}

.about-difference::after {
  right: -4vw;
  background: rgba(70, 210, 231, 0.18);
}

.about-difference .about-section-kicker {
  display: none;
}

.about-difference h2,
.about-difference p,
.about-difference__actions {
  position: relative;
  z-index: 1;
}

.about-difference h2 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(2.6rem, 5.4vw, 4.45rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: 0;
}

.about-difference p {
  max-width: 930px;
  margin: 1.35rem 0 0;
  color: #ffffff;
  font-size: clamp(1.1rem, 2vw, 1.55rem);
  font-weight: 900;
  line-height: 1.35;
}

.about-difference__actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(220px, 280px));
  gap: 1.25rem;
  margin-top: clamp(2rem, 4vw, 3.5rem);
}

.about-difference__actions a {
  min-height: 82px;
  border-radius: 8px;
  font-size: clamp(1.05rem, 1.6vw, 1.45rem);
  font-weight: 900;
  text-transform: none;
}

.about-difference__actions a:first-child {
  border: 1px solid rgba(69, 194, 225, 0.65);
  background: rgba(9, 68, 101, 0.9);
  color: #ffffff;
}

.about-difference__actions a:last-child {
  background: #3dbde5;
  color: #072641;
}

@media (max-width: 700px) {
  .about-difference {
    min-height: 430px;
  }

  .about-difference__actions {
    grid-template-columns: 1fr;
    width: min(100%, 240px);
  }

  .about-difference__actions a {
    min-height: 62px;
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
  background: #eef8fc;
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
