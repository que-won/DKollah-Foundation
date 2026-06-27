<template>
  <main class="work-page">
    <section class="work-hero" aria-labelledby="work-title">
      <img
        src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=80"
        alt=""
      />
      <div class="work-hero__overlay" aria-hidden="true"></div>
      <div class="container work-hero__content">
        <p class="work-eyebrow">Our work</p>
        <h1 id="work-title">We work with children, families, and communities to transform lives</h1>
        <p>
          The DKollah Foundation supports practical programmes that help
          children stay healthy, safe, learning, and hopeful. We listen first,
          work locally, and build support around the real needs families name.
        </p>
        <RouterLink to="/donate">Donate now to support our work</RouterLink>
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
          <h2 id="programmes-title">Our programme areas</h2>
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
</template>

<style scoped>
.work-page {
  background: #ffffff;
  color: #101820;
}

.work-hero {
  position: relative;
  min-height: 650px;
  overflow: hidden;
  color: #ffffff;
  isolation: isolate;
}

.work-hero img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.work-hero__overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(7, 17, 31, 0.9), rgba(7, 17, 31, 0.48) 62%, rgba(7, 17, 31, 0.18));
}

.work-hero__content {
  display: grid;
  align-content: center;
  justify-items: start;
  min-height: 650px;
  padding-top: 5rem;
  padding-bottom: 4rem;
}

.work-eyebrow {
  margin: 0 0 0.8rem;
  color: #ffd45a;
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: uppercase;
}

.work-hero h1 {
  max-width: 920px;
  margin: 0;
  font-size: clamp(2.8rem, 7vw, 5.8rem);
  font-weight: 950;
  line-height: 0.98;
  text-transform: uppercase;
}

.work-hero p:last-of-type {
  max-width: 720px;
  margin: 1.2rem 0 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.12rem;
  line-height: 1.7;
}

.work-hero a,
.work-approach__panel a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin-top: 1.4rem;
  padding: 0 1.35rem;
  border-radius: 4px;
  background: #e12a20;
  color: #ffffff;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.work-hero a:hover,
.work-approach__panel a:hover {
  background: #c9221a;
}

.work-rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.7rem;
  background: #e12a20;
}

.work-intro__grid,
.work-approach__grid {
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
  background: #f5f2eb;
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
  border-top: 5px solid #e12a20;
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
  background: #e12a20;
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
