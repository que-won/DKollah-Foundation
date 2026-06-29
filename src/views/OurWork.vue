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

    <div class="mx-6 w-full max-w-[680px] bg-[#0f4b6c]/95 px-8 py-7 text-white shadow-2xl sm:mx-12 sm:px-10 sm:py-8 lg:ml-24">
      <h1 id="about-banner-title" class="text-5xl font-extrabold leading-none tracking-normal sm:text-6xl lg:text-7xl">
       Our Projects
      </h1>
      <p class="mt-6 max-w-[560px] text-2xl font-bold leading-tight text-white sm:text-3xl">
        DKollah Foundation for Hope and Development
      </p>
      <span class="mt-2 block text-lg leading-snug text-white/85 sm:text-xl">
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
          <h2 id="programmes-title">Our programs areas</h2>
        </div>

        <div class="work-card-grid">
          <article>
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
            <div>
              <h3>Education</h3>
              <p>
                We help children access school supplies, learning support,
                mentoring, and encouragement that keeps education within reach.
              </p>
            </div>
          </article>
          <article>
            <img
              src="https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
            <div>
              <h3>Health and nutrition</h3>
              <p>
                We support meals, basic care, health awareness, and referrals
                that help children grow with dignity and strength.
              </p>
            </div>
          </article>
          <article>
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
            <div>
              <h3>Child protection</h3>
              <p>
                We work with families and trusted adults to create safer,
                kinder environments where children can be heard and supported.
              </p>
            </div>
          </article>
          <article>
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
            <div>
              <h3>Family resilience</h3>
              <p>
                We connect families with practical help, community care, and
                resources that make difficult seasons easier to withstand.
              </p>
            </div>
          </article>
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

   <!-- CTA -->
    <CTASection
      title="Become Part of Our Programs"
      subtitle="Whether as a volunteer, donor, or partner, your involvement can make a real difference."
    />
  <!-- CTA -->
  <CTASection
    title="Become Part of Our Programs"
    subtitle="Whether as a volunteer, donor, or partner, your involvement can make a real difference."
  />
</template>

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
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.work-card-grid article {
  display: grid;
  grid-template-rows: 180px 1fr;
  overflow: hidden;
  border-radius: 8px;
  background: #ffffff;
}

.work-card-grid img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.work-card-grid article > div {
  padding: 1.2rem;
  border-top: 5px solid #34c0f7;
}

.work-card-grid h3 {
  margin: 0 0 0.7rem;
  color: #101820;
  font-size: 1.2rem;
  font-weight: 950;
  line-height: 1.15;
  text-transform: uppercase;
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
