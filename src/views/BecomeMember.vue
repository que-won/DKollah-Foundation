<template>
  <main class="member-page">
    <section class="member-hero" aria-labelledby="member-title">
      <div class="member-hero__image" aria-hidden="true"></div>
      <div class="member-hero__content">
        <p class="member-eyebrow">Become a member</p>
        <h1 id="member-title">Join the circle that keeps the mission moving</h1>
        <p>
          Members help DKollah Foundation grow with steady support, shared ideas, and a commitment
          to practical care for children, families, and communities.
        </p>
      </div>
    </section>

    <section class="member-intro" aria-label="Membership overview">
      <div>
        <p class="section-kicker">Why membership matters</p>
        <h2>A stronger foundation starts with committed people</h2>
      </div>
      <div class="member-intro__copy">
        <p>
          Membership is for people who want to stay connected to the work, support long-term
          programs, and help open doors for more families to receive help with dignity.
        </p>
        <p>
          Whether you give monthly, connect us with partners, or help shape community outreach,
          your membership becomes part of a wider network of care.
        </p>
      </div>
    </section>

    <section class="benefits-section" aria-labelledby="benefits-title">
      <div class="section-heading">
        <p class="section-kicker">Member benefits</p>
        <h2 id="benefits-title">How members stay involved</h2>
      </div>

      <div class="benefits-grid">
        <article v-for="benefit in benefits" :key="benefit.title" class="benefit-card">
          <span class="benefit-card__icon">{{ benefit.icon }}</span>
          <h3>{{ benefit.title }}</h3>
          <p>{{ benefit.description }}</p>
        </article>
      </div>
    </section>

    <section class="member-form-section" aria-labelledby="member-form-title">
      <div class="member-form-section__content">
        <p class="section-kicker">Membership interest</p>
        <h2 id="member-form-title">Tell us how you would like to join</h2>
        <p>
          Share your interest and preferred involvement. This form is ready for front-end collection
          and can be connected to your email or database workflow later.
        </p>
      </div>

      <form class="member-form" @submit.prevent="memberSubmitted = true">
        <label>
          Full name
          <input type="text" name="name" autocomplete="name" required />
        </label>
        <label>
          Email address
          <input type="email" name="email" autocomplete="email" required />
        </label>
        <label>
          Membership interest
          <select name="membershipType" required>
            <option value="">Select one</option>
            <option>Monthly supporter</option>
            <option>Community partner</option>
            <option>Advisory member</option>
            <option>General member</option>
          </select>
        </label>
        <label>
          Message
          <textarea name="message" rows="5" placeholder="Tell us what drew you to the foundation"></textarea>
        </label>
        <button type="submit">Submit membership interest</button>
        <p v-if="memberSubmitted" class="form-note" role="status">
          Thank you. Your membership interest has been noted on this page.
        </p>
      </form>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'

const memberSubmitted = ref(false)

const benefits = [
  {
    icon: '01',
    title: 'Mission updates',
    description:
      'Receive updates about programs, outreach, and the real needs shaping the foundation work.',
  },
  {
    icon: '02',
    title: 'Community voice',
    description:
      'Share ideas, recommend local opportunities, and help the foundation listen more closely.',
  },
  {
    icon: '03',
    title: 'Sustained impact',
    description:
      'Support planning that goes beyond one-time aid and builds steady help over time.',
  },
]
</script>

<style scoped>
.member-page {
  color: #1f2933;
  background: #fffdf7;
}

.member-hero {
  position: relative;
  min-height: min(680px, 86vh);
  display: grid;
  align-items: end;
  overflow: hidden;
}

.member-hero__image {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(40, 30, 18, 0.86), rgba(40, 30, 18, 0.48) 52%, rgba(40, 30, 18, 0.1)),
    url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=80') center/cover;
  transform: scale(1.02);
}

.member-hero__content,
.member-intro,
.benefits-section,
.member-form-section {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.member-hero__content {
  position: relative;
  padding: 136px 0 84px;
  color: #ffffff;
}

.member-eyebrow,
.section-kicker {
  margin: 0 0 14px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.member-hero h1 {
  max-width: 780px;
  margin: 0;
  font-size: clamp(2.5rem, 6.4vw, 6rem);
  line-height: 1;
  letter-spacing: 0;
}

.member-hero p:last-child {
  max-width: 650px;
  margin: 24px 0 0;
  font-size: clamp(1.05rem, 2vw, 1.28rem);
  line-height: 1.65;
}

.member-intro {
  display: grid;
  grid-template-columns: minmax(220px, 0.85fr) minmax(0, 1.15fr);
  gap: 56px;
  padding: 88px 0 76px;
}

.section-kicker {
  color: #c2410c;
}

.member-intro h2,
.section-heading h2,
.member-form-section h2 {
  margin: 0;
  color: #102a43;
  font-size: clamp(2rem, 4vw, 3.45rem);
  line-height: 1.08;
  letter-spacing: 0;
}

.member-intro__copy {
  display: grid;
  gap: 20px;
}

.member-intro__copy p,
.benefit-card p,
.member-form-section__content p,
.form-note {
  margin: 0;
  color: #52606d;
  font-size: 1.05rem;
  line-height: 1.78;
}

.benefits-section {
  padding: 16px 0 88px;
}

.section-heading {
  max-width: 700px;
  margin-bottom: 38px;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.benefit-card {
  display: grid;
  align-content: start;
  gap: 16px;
  min-height: 280px;
  padding: 28px;
  border: 1px solid #eadfc8;
  border-radius: 8px;
  background: #ffffff;
}

.benefit-card__icon {
  color: #c2410c;
  font-size: 0.95rem;
  font-weight: 900;
}

.benefit-card h3 {
  margin: 0;
  color: #102a43;
  font-size: 1.42rem;
  line-height: 1.2;
}

.member-form-section {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(320px, 1fr);
  gap: 48px;
  align-items: start;
  padding: 8px 0 104px;
}

.member-form-section__content {
  display: grid;
  gap: 18px;
}

.member-form {
  display: grid;
  gap: 18px;
  padding: 30px;
  border: 1px solid #eadfc8;
  border-radius: 8px;
  background: #ffffff;
}

.member-form label {
  display: grid;
  gap: 8px;
  color: #102a43;
  font-weight: 800;
}

.member-form input,
.member-form select,
.member-form textarea {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 13px 14px;
  color: #1f2933;
  font: inherit;
  background: #ffffff;
}

.member-form button {
  min-height: 50px;
  border: 0;
  border-radius: 6px;
  background: #c2410c;
  color: #ffffff;
  font: inherit;
  font-weight: 900;
  cursor: pointer;
}

.member-form button:hover {
  background: #9a3412;
}

@media (max-width: 820px) {
  .member-hero {
    min-height: 78vh;
  }

  .member-hero__content {
    padding: 112px 0 64px;
  }

  .member-intro,
  .member-form-section {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .member-intro {
    padding: 64px 0 56px;
  }

  .benefits-grid {
    grid-template-columns: 1fr;
  }

  .benefit-card {
    min-height: auto;
  }
}
</style>
