<template>
  <main class="impact-page">
    <!-- Our Team banner -->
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
       Our Impact
      </h1>
      <p class="mt-6 max-w-[560px] text-2xl font-bold leading-tight text-white sm:text-3xl">
        DKollah Foundation for Hope and Development
      </p>
      <span class="mt-2 block text-lg leading-snug text-white/85 sm:text-xl">
        Our impact 
      </span>
    </div>
  </section>

    <section class="impact-intro section-padding" aria-labelledby="intro-title">
      <div class="container impact-intro__grid">
        <div>
          <div class="impact-rule" aria-hidden="true"></div>
          <h2 id="intro-title">Creating lasting change, together</h2>
        </div>
        <div class="impact-intro__copy">
          <p>
            The DKollah Foundation focuses on support that can be seen and felt:
            a child returning to class with supplies, a family receiving food
            and care during a difficult season, a young person finding a mentor,
            or a community coming together around children who need protection.
          </p>
          <p>
            Our impact grows through relationships. We listen, respond, learn,
            and keep improving the way support reaches the children and families
            who need it most.
          </p>
        </div>
      </div>
    </section>

    <section class="impact-feature" aria-labelledby="feature-title">
      <div class="container impact-feature__grid">
        <div class="impact-feature__image">
          <img
            src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80"
            alt=""
          />
        </div>
        <div class="impact-feature__copy">
          <p class="impact-eyebrow">A child-centred promise</p>
          <h2 id="feature-title">Support that meets children where they are</h2>
          <p>
            Every programme begins with a simple question: what would help this
            child thrive today and keep moving forward tomorrow? The answer may
            be school materials, nutrition support, mentoring, family outreach,
            or trusted adults working together to make a child safer.
          </p>
          <RouterLink to="/our-work">See our work</RouterLink>
        </div>
      </div>
    </section>

    <section class="impact-metrics section-padding" aria-labelledby="metrics-title">
      <div class="container">
        <div class="impact-section-heading">
          <div class="impact-rule" aria-hidden="true"></div>
          <h2 id="metrics-title">How we measure impact</h2>
        </div>

        <div class="impact-metric-grid">
          <article>
            <strong>Education</strong>
            <span>Children supported with learning materials, tutoring, and mentoring.</span>
          </article>
          <article>
            <strong>Care</strong>
            <span>Families reached with food, essentials, referrals, and practical help.</span>
          </article>
          <article>
            <strong>Safety</strong>
            <span>Communities engaged around child protection and trusted support.</span>
          </article>
          <article>
            <strong>Partnership</strong>
            <span>Local groups, donors, and volunteers mobilized around shared goals.</span>
          </article>
        </div>
      </div>
    </section>

    <section class="impact-stories section-padding" aria-labelledby="stories-title">
      <div class="container">
        <div class="impact-section-heading">
          <div class="impact-rule" aria-hidden="true"></div>
          <h2 id="stories-title">Stories of impact</h2>
        </div>

        <div class="impact-story-list">
          <article>
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
            <div>
              <h3>Helping children stay connected to school</h3>
              <p>
                School support can remove the small barriers that keep children
                from learning: notebooks, uniforms, tutoring, encouragement, and
                a caring adult who notices when a child needs help.
              </p>
            </div>
          </article>
          <article>
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
            <div>
              <h3>Standing with families in difficult seasons</h3>
              <p>
                When families face hardship, timely support can help protect
                children from hunger, stress, unsafe choices, and interrupted
                education.
              </p>
            </div>
          </article>
          <article>
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
            <div>
              <h3>Growing impact through partnership</h3>
              <p>
                Volunteers, donors, churches, schools, and community partners
                make the work stronger, more responsive, and more sustainable.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="impact-cta section-padding" aria-labelledby="impact-cta-title">
      <div class="container impact-cta__inner">
        <h2 id="impact-cta-title">Help create the next story of impact</h2>
        <p>
          Your support helps children receive care, learning, protection, and
          hope when it matters most.
        </p>
        <div class="impact-cta__actions">
          <RouterLink to="/donate">Donate now</RouterLink>
          <RouterLink to="/partner">Partner with us</RouterLink>
        </div>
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
</script>

<style scoped>
.impact-page {
  background: #ffffff;
  color: #101820;
}

.impact-hero {
  position: relative;
  min-height: 630px;
  overflow: hidden;
  color: #ffffff;
  isolation: isolate;
}

.impact-hero img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.impact-hero__overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(8, 20, 33, 0.9), rgba(8, 20, 33, 0.5) 58%, rgba(8, 20, 33, 0.16));
}

.impact-hero__content {
  display: grid;
  align-content: center;
  min-height: 630px;
  padding-top: 5rem;
  padding-bottom: 4rem;
}

.impact-eyebrow {
  margin: 0 0 0.8rem;
  color: #ffd45a;
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: uppercase;
}

.impact-hero h1 {
  max-width: 850px;
  margin: 0;
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 950;
  line-height: 0.98;
  text-transform: uppercase;
}

.impact-hero p:last-child {
  max-width: 710px;
  margin: 1.2rem 0 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.12rem;
  line-height: 1.7;
}

.impact-rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.7rem;
  background: #e12a20;
}

.impact-intro__grid,
.impact-feature__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 6vw, 5rem);
}

.impact-intro h2,
.impact-feature h2,
.impact-metrics h2,
.impact-stories h2,
.impact-cta h2 {
  margin: 0;
  color: #101820;
  font-size: clamp(2rem, 4vw, 3.45rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.impact-intro__copy {
  display: grid;
  gap: 1rem;
}

.impact-intro__copy p,
.impact-feature p,
.impact-metric-grid span,
.impact-story-list p,
.impact-cta p {
  margin: 0;
  color: #36413d;
  font-size: 1rem;
  line-height: 1.7;
}

.impact-feature {
  padding: clamp(2.5rem, 6vw, 5rem) 0;
  background: #f5f2eb;
}

.impact-feature__image {
  min-height: 430px;
  overflow: hidden;
}

.impact-feature__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.impact-feature__copy {
  align-self: center;
}

.impact-feature__copy .impact-eyebrow {
  color: #e12a20;
}

.impact-feature p {
  max-width: 640px;
  margin-top: 1rem;
}

.impact-feature a,
.impact-cta__actions a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin-top: 1.35rem;
  padding: 0 1.35rem;
  border-radius: 4px;
  background: #e12a20;
  color: #ffffff;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.impact-feature a:hover,
.impact-cta__actions a:hover {
  background: #c9221a;
}

.impact-section-heading {
  max-width: 780px;
  margin-bottom: 1.4rem;
}

.impact-metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.impact-metric-grid article {
  min-height: 210px;
  padding: 1.35rem;
  border-top: 5px solid #e12a20;
  border-radius: 8px;
  background: #f5f2eb;
}

.impact-metric-grid strong {
  display: block;
  margin-bottom: 0.75rem;
  color: #101820;
  font-size: 1.45rem;
  font-weight: 950;
  line-height: 1.1;
  text-transform: uppercase;
}

.impact-stories {
  background: #ffffff;
}

.impact-story-list {
  display: grid;
  gap: 1.15rem;
}

.impact-story-list article {
  display: grid;
  grid-template-columns: minmax(220px, 330px) minmax(0, 1fr);
  gap: 1.4rem;
  align-items: center;
  padding-bottom: 1.15rem;
  border-bottom: 1px solid #d8d8d8;
}

.impact-story-list img {
  width: 100%;
  height: 210px;
  object-fit: cover;
}

.impact-story-list h3 {
  margin: 0 0 0.55rem;
  color: #101820;
  font-size: clamp(1.45rem, 3vw, 2.15rem);
  font-weight: 950;
  line-height: 1.1;
  text-transform: uppercase;
}

.impact-cta {
  background: #101820;
  color: #ffffff;
  text-align: center;
}

.impact-cta h2,
.impact-cta p {
  color: #ffffff;
}

.impact-cta__inner {
  display: grid;
  justify-items: center;
  gap: 1rem;
  max-width: 820px;
}

.impact-cta p {
  max-width: 620px;
  color: rgba(255, 255, 255, 0.86);
}

.impact-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  justify-content: center;
}

.impact-cta__actions a:last-child {
  border: 1px solid #ffffff;
  background: transparent;
}

.impact-cta__actions a:last-child:hover {
  background: #ffffff;
  color: #101820;
}

@media (max-width: 980px) {
  .impact-metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .impact-hero,
  .impact-hero__content {
    min-height: 550px;
  }

  .impact-intro__grid,
  .impact-feature__grid,
  .impact-story-list article {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .impact-hero h1 {
    font-size: clamp(2.45rem, 14vw, 4rem);
  }

  .impact-metric-grid {
    grid-template-columns: 1fr;
  }
}
</style>
