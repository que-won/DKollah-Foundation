<template>
  <main class="volunteer-page">
    <section class="volunteer-hero" aria-labelledby="volunteer-title">
      <div class="volunteer-hero__image" aria-hidden="true"></div>
      <div class="volunteer-hero__content">
        <p class="volunteer-eyebrow">Become a volunteer</p>
        <h1 id="volunteer-title">Give your time where it can meet real needs</h1>
        <p>
          Volunteers help DKollah Foundation show up for communities through outreach, events,
          education support, donations drives, and hands-on service.
        </p>
      </div>
    </section>

    <section class="volunteer-intro" aria-label="Volunteer overview">
      <div>
        <p class="section-kicker">How you can help</p>
        <h2>Your skills, time, and care can become practical support</h2>
      </div>
      <div class="volunteer-intro__copy">
        <p>
          Volunteering is for people who want to be close to the work. Some volunteers serve at
          events, some help organize supplies, and others offer professional skills behind the scenes.
        </p>
        <p>
          Every role matters when it is done with consistency, respect, and a willingness to serve
          alongside the community.
        </p>
      </div>
    </section>

    <section class="opportunities-section" aria-labelledby="opportunities-title">
      <div class="section-heading">
        <p class="section-kicker">Opportunities</p>
        <h2 id="opportunities-title">Ways to volunteer</h2>
      </div>

      <div class="opportunity-list">
        <article v-for="opportunity in opportunities" :key="opportunity.title" class="opportunity-item">
          <span class="opportunity-item__number">{{ opportunity.number }}</span>
          <div>
            <h3>{{ opportunity.title }}</h3>
            <p>{{ opportunity.description }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="volunteer-form-section" aria-labelledby="volunteer-form-title">
      <div class="volunteer-form-section__media" aria-hidden="true"></div>
      <div class="volunteer-form-panel">
        <p class="section-kicker">Volunteer interest</p>
        <h2 id="volunteer-form-title">Raise your hand to serve</h2>
        <form class="volunteer-form" @submit.prevent="volunteerSubmitted = true">
          <label>
            Full name
            <input type="text" name="name" autocomplete="name" required />
          </label>
          <label>
            Email address
            <input type="email" name="email" autocomplete="email" required />
          </label>
          <label>
            Area of interest
            <select name="volunteerArea" required>
              <option value="">Select one</option>
              <option>Community outreach</option>
              <option>Events and logistics</option>
              <option>Education support</option>
              <option>Fundraising support</option>
              <option>Professional skills</option>
            </select>
          </label>
          <label>
            Availability
            <input type="text" name="availability" placeholder="Weekends, weekdays, monthly, etc." />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" placeholder="Tell us about your skills or interests"></textarea>
          </label>
          <button type="submit">Submit volunteer interest</button>
          <p v-if="volunteerSubmitted" class="form-note" role="status">
            Thank you. Your volunteer interest has been noted on this page.
          </p>
        </form>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'

const volunteerSubmitted = ref(false)

const opportunities = [
  {
    number: '01',
    title: 'Community outreach',
    description:
      'Help connect with families, local groups, and community leaders so support is informed by real needs.',
  },
  {
    number: '02',
    title: 'Events and logistics',
    description:
      'Assist with setup, registration, distribution, coordination, and follow-up for foundation activities.',
  },
  {
    number: '03',
    title: 'Education support',
    description:
      'Support school-focused efforts, learning activities, mentoring, and resource drives for children and young people.',
  },
  {
    number: '04',
    title: 'Professional skills',
    description:
      'Offer skills in communications, design, finance, technology, planning, or administration to strengthen the work.',
  },
]
</script>

<style scoped>
.volunteer-page {
  color: #1f2933;
  background: #f7fbfb;
}

.volunteer-hero {
  position: relative;
  min-height: min(680px, 86vh);
  display: grid;
  align-items: end;
  overflow: hidden;
}

.volunteer-hero__image {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(6, 39, 46, 0.88), rgba(6, 39, 46, 0.5) 54%, rgba(6, 39, 46, 0.1)),
    url('https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1800&q=80') center/cover;
  transform: scale(1.02);
}

.volunteer-hero__content,
.volunteer-intro,
.opportunities-section,
.volunteer-form-section {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.volunteer-hero__content {
  position: relative;
  padding: 136px 0 84px;
  color: #ffffff;
}

.volunteer-eyebrow,
.section-kicker {
  margin: 0 0 14px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.volunteer-hero h1 {
  max-width: 780px;
  margin: 0;
  font-size: clamp(2.5rem, 6.4vw, 6rem);
  line-height: 1;
  letter-spacing: 0;
}

.volunteer-hero p:last-child {
  max-width: 650px;
  margin: 24px 0 0;
  font-size: clamp(1.05rem, 2vw, 1.28rem);
  line-height: 1.65;
}

.volunteer-intro {
  display: grid;
  grid-template-columns: minmax(220px, 0.85fr) minmax(0, 1.15fr);
  gap: 56px;
  padding: 88px 0 76px;
}

.section-kicker {
  color: #0f766e;
}

.volunteer-intro h2,
.section-heading h2,
.volunteer-form-panel h2 {
  margin: 0;
  color: #102a43;
  font-size: clamp(2rem, 4vw, 3.45rem);
  line-height: 1.08;
  letter-spacing: 0;
}

.volunteer-intro__copy {
  display: grid;
  gap: 20px;
}

.volunteer-intro__copy p,
.opportunity-item p,
.form-note {
  margin: 0;
  color: #52606d;
  font-size: 1.05rem;
  line-height: 1.78;
}

.opportunities-section {
  padding: 16px 0 88px;
}

.section-heading {
  max-width: 700px;
  margin-bottom: 38px;
}

.opportunity-list {
  display: grid;
  gap: 18px;
}

.opportunity-item {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  gap: 28px;
  padding: 28px;
  border: 1px solid #d3e7e4;
  border-radius: 8px;
  background: #ffffff;
}

.opportunity-item__number {
  color: #0f766e;
  font-size: 1rem;
  font-weight: 900;
}

.opportunity-item h3 {
  margin: 0 0 10px;
  color: #102a43;
  font-size: 1.4rem;
  line-height: 1.2;
}

.volunteer-form-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 0.95fr);
  gap: 48px;
  align-items: stretch;
  padding: 8px 0 104px;
}

.volunteer-form-section__media {
  min-height: 620px;
  border-radius: 8px;
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.04), rgba(15, 23, 42, 0.24)),
    url('https://images.unsplash.com/photo-1578357078586-491adf1aa5ba?auto=format&fit=crop&w=1400&q=80') center/cover;
}

.volunteer-form-panel {
  display: grid;
  align-content: center;
  gap: 22px;
  padding: 34px;
  border: 1px solid #d3e7e4;
  border-radius: 8px;
  background: #ffffff;
}

.volunteer-form {
  display: grid;
  gap: 16px;
}

.volunteer-form label {
  display: grid;
  gap: 8px;
  color: #102a43;
  font-weight: 800;
}

.volunteer-form input,
.volunteer-form select,
.volunteer-form textarea {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 13px 14px;
  color: #1f2933;
  font: inherit;
  background: #ffffff;
}

.volunteer-form button {
  min-height: 50px;
  border: 0;
  border-radius: 6px;
  background: #0f766e;
  color: #ffffff;
  font: inherit;
  font-weight: 900;
  cursor: pointer;
}

.volunteer-form button:hover {
  background: #115e59;
}

@media (max-width: 820px) {
  .volunteer-hero {
    min-height: 78vh;
  }

  .volunteer-hero__content {
    padding: 112px 0 64px;
  }

  .volunteer-intro,
  .volunteer-form-section {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .volunteer-intro {
    padding: 64px 0 56px;
  }

  .opportunity-item {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 22px;
  }

  .volunteer-form-section__media {
    min-height: 320px;
  }

  .volunteer-form-panel {
    padding: 28px;
  }
}
</style>
