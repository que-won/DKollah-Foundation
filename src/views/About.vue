<template>
  <main class="about-page">
    <section class="about-hero" aria-labelledby="about-title">
      <img
        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80"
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
    </section>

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
  display: grid;
  align-content: center;
  min-height: 640px;
  padding-top: 5rem;
  padding-bottom: 4rem;
}

.about-eyebrow {
  margin: 0 0 0.8rem;
  color: #ffd45a;
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: uppercase;
}

.about-hero h1 {
  max-width: 900px;
  margin: 0;
  font-size: clamp(3rem, 8vw, 6.1rem);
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
  background: #e12a20;
}

.about-intro__grid,
.about-story__grid {
  display: grid;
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
