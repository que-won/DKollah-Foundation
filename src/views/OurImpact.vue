<template>
  <main class="impact-page">
    <section class="impact-hero" aria-labelledby="impact-title">
      <img
        src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1600&q=80"
        alt=""
      />
      <div class="impact-hero__overlay" aria-hidden="true"></div>
      <div class="container impact-hero__content">
        <p class="impact-eyebrow">Our impact</p>
        <h1 id="impact-title">Ensuring no child is left behind</h1>
        <p>
          We work with children, families, volunteers, and local partners to
          understand what support is needed, respond with care, and build
          practical pathways toward safety, learning, and opportunity.
        </p>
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
  </main>
</template>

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
