<template>
  <main class="partner-page">
    <section class="partner-hero" aria-labelledby="partner-title">
      <img
        src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=80"
        alt=""
      />
      <div class="partner-hero__overlay" aria-hidden="true"></div>
      <div class="container partner-hero__content">
        <p class="partner-eyebrow">Partner with us</p>
        <h1 id="partner-title">Creating lasting change together</h1>
        <p>
          We work with businesses, foundations, community groups, churches, and
          individual champions who want to help children and families access
          education, care, nutrition, and opportunity.
        </p>
      </div>
    </section>

    <section class="partner-intro section-padding" aria-labelledby="intro-title">
      <div class="container partner-intro__grid">
        <div>
          <div class="partner-rule" aria-hidden="true"></div>
          <h2 id="intro-title">Together, we can reach more children</h2>
        </div>
        <div class="partner-intro__copy">
          <p>
            The DKollah Foundation believes meaningful change is built through
            trusted relationships. Our partners bring resources, expertise,
            networks, and local knowledge that help us respond to urgent needs
            while building long-term support around children and families.
          </p>
          <p>
            Whether you want to fund a project, volunteer your skills, sponsor
            school supplies, or build a long-term community programme, we can
            shape a partnership that is practical, transparent, and impact-led.
          </p>
        </div>
      </div>
    </section>

    <section class="partner-types section-padding" aria-labelledby="types-title">
      <div class="container">
        <div class="partner-section-heading">
          <div class="partner-rule" aria-hidden="true"></div>
          <h2 id="types-title">Ways to partner</h2>
        </div>

        <div class="partner-card-grid">
          <article>
            <h3>Corporate partnerships</h3>
            <p>
              Align your company with focused community work through grants,
              employee giving, cause campaigns, sponsorships, or matched gifts.
            </p>
          </article>
          <article>
            <h3>Foundations and institutions</h3>
            <p>
              Support measurable programmes in education, child welfare,
              nutrition, outreach, and family resilience.
            </p>
          </article>
          <article>
            <h3>Community and faith groups</h3>
            <p>
              Mobilize your network around school drives, volunteer days,
              family support projects, and local fundraising.
            </p>
          </article>
          <article>
            <h3>Skilled volunteers</h3>
            <p>
              Contribute professional skills in mentoring, communications,
              operations, teaching, health, technology, or programme support.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="partner-impact" aria-labelledby="impact-title">
      <div class="container partner-impact__grid">
        <div class="partner-impact__image">
          <img
            src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=80"
            alt=""
          />
        </div>
        <div class="partner-impact__copy">
          <div class="partner-rule" aria-hidden="true"></div>
          <h2 id="impact-title">Why partner with DKollah Foundation?</h2>
          <ul>
            <li>Build visible impact in communities that need steady support.</li>
            <li>Connect generosity to practical programmes for children.</li>
            <li>Receive clear communication about the work your gift enables.</li>
            <li>Create meaningful engagement opportunities for your team or group.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="partner-cta section-padding" aria-labelledby="partner-cta-title">
      <div class="container partner-cta__inner">
        <h2 id="partner-cta-title">Start a partnership conversation</h2>
        <p>
          Tell us what you want to make possible, and we will help shape a
          partnership around shared goals and real community needs.
        </p>
        <a href="/contact">Partner with us</a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.partner-page {
  background: #ffffff;
  color: #101820;
}

.partner-hero {
  position: relative;
  min-height: 620px;
  overflow: hidden;
  color: #ffffff;
  isolation: isolate;
}

.partner-hero img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.partner-hero__overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(8, 28, 24, 0.9), rgba(8, 28, 24, 0.46) 58%, rgba(8, 28, 24, 0.18));
}

.partner-hero__content {
  display: grid;
  align-content: center;
  min-height: 620px;
  padding-top: 5rem;
  padding-bottom: 4rem;
}

.partner-eyebrow {
  margin: 0 0 0.8rem;
  color: #ffd45a;
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: uppercase;
}

.partner-hero h1 {
  max-width: 820px;
  margin: 0;
  font-size: clamp(3rem, 8vw, 6.25rem);
  font-weight: 950;
  line-height: 0.98;
}

.partner-hero p:last-child {
  max-width: 680px;
  margin: 1.2rem 0 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.12rem;
  line-height: 1.7;
}

.partner-rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.7rem;
  background: #e12a20;
}

.partner-intro__grid,
.partner-impact__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 6vw, 5rem);
}

.partner-intro h2,
.partner-types h2,
.partner-impact h2,
.partner-cta h2 {
  margin: 0;
  color: #101820;
  font-size: clamp(2rem, 4vw, 3.4rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.partner-intro__copy {
  display: grid;
  gap: 1rem;
}

.partner-intro__copy p,
.partner-card-grid p,
.partner-cta p {
  margin: 0;
  color: #36413d;
  font-size: 1rem;
  line-height: 1.7;
}

.partner-types {
  background: #f5f2eb;
}

.partner-section-heading {
  max-width: 720px;
  margin-bottom: 1.4rem;
}

.partner-card-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.partner-card-grid article {
  min-height: 230px;
  padding: 1.35rem;
  border-top: 5px solid #e12a20;
  border-radius: 8px;
  background: #ffffff;
}

.partner-card-grid h3 {
  margin: 0 0 0.8rem;
  color: #101820;
  font-size: 1.2rem;
  font-weight: 950;
  line-height: 1.15;
  text-transform: uppercase;
}

.partner-impact {
  padding: clamp(2.5rem, 6vw, 5rem) 0;
  background: #ffffff;
}

.partner-impact__image {
  min-height: 420px;
  overflow: hidden;
}

.partner-impact__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.partner-impact__copy {
  align-self: center;
}

.partner-impact ul {
  display: grid;
  gap: 0.85rem;
  margin: 1.3rem 0 0;
  padding: 0;
  list-style: none;
}

.partner-impact li {
  position: relative;
  padding-left: 1.6rem;
  color: #26332f;
  font-size: 1.02rem;
  font-weight: 750;
  line-height: 1.55;
}

.partner-impact li::before {
  position: absolute;
  top: 0.48rem;
  left: 0;
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: #e12a20;
  content: "";
}

.partner-cta {
  background: #e12a20;
  color: #ffffff;
  text-align: center;
}

.partner-cta h2,
.partner-cta p {
  color: #ffffff;
}

.partner-cta__inner {
  display: grid;
  justify-items: center;
  gap: 1rem;
  max-width: 800px;
}

.partner-cta p {
  max-width: 660px;
  font-size: 1.08rem;
}

.partner-cta a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 1.4rem;
  border: 1px solid #ffffff;
  border-radius: 4px;
  color: #ffffff;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.partner-cta a:hover {
  background: #ffffff;
  color: #e12a20;
}

@media (max-width: 980px) {
  .partner-card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .partner-hero,
  .partner-hero__content {
    min-height: 540px;
  }

  .partner-intro__grid,
  .partner-impact__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .partner-card-grid {
    grid-template-columns: 1fr;
  }

  .partner-hero h1 {
    font-size: clamp(2.8rem, 15vw, 4.2rem);
  }
}
</style>
