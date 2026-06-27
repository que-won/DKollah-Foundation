<template>
  <main class="team-page">
    <section class="team-hero" aria-labelledby="team-title">
      <div class="team-hero__image" aria-hidden="true"></div>
      <div class="team-hero__content">
        <p class="team-eyebrow">Our team</p>
        <h1 id="team-title">Leadership guided by service, trust, and accountability</h1>
        <p>
          Meet the people and roles helping DKollah Foundation turn compassion into practical
          support for children, families, and communities.
        </p>
      </div>
    </section>

    <section class="team-intro" aria-label="Team introduction">
      <div>
        <p class="section-kicker">How we lead</p>
        <h2>People first, mission always</h2>
      </div>
      <div class="team-intro__copy">
        <p>
          Our work is shaped by leaders, volunteers, partners, and community voices who understand
          that lasting impact begins with listening and continues through responsible action.
        </p>
        <p>
          As the foundation grows, this page will continue to highlight the team members, advisors,
          and supporters helping carry the mission forward.
        </p>
      </div>
    </section>

    <section class="team-section" aria-labelledby="executive-title">
      <div class="section-heading">
        <p class="section-kicker">Executive team</p>
        <h2 id="executive-title">Leading the daily work</h2>
      </div>

      <div class="leader-feature">
        <div class="leader-feature__image" aria-hidden="true"></div>
        <div class="leader-feature__content">
          <p class="profile-label">Foundation leadership</p>
          <h3>Executive Director</h3>
          <p>
            Provides strategic direction, builds partnerships, and keeps the foundation focused on
            transparent service to the communities it supports.
          </p>
        </div>
      </div>
    </section>

    <section class="team-section" aria-labelledby="roles-title">
      <div class="section-heading">
        <p class="section-kicker">Core roles</p>
        <h2 id="roles-title">The hands behind the mission</h2>
      </div>

      <div class="team-grid">
        <article v-for="member in teamMembers" :key="member.title" class="team-card">
          <span class="team-card__initials">{{ member.initials }}</span>
          <p class="profile-label">{{ member.group }}</p>
          <h3>{{ member.title }}</h3>
          <p>{{ member.description }}</p>
        </article>
      </div>
    </section>

    <section class="accountability-section" aria-labelledby="accountability-title">
      <div class="accountability-section__content">
        <p class="section-kicker">Accountability</p>
        <h2 id="accountability-title">Open to supporters, partners, and the people we serve</h2>
        <p>
          We believe leadership should be visible, responsible, and connected to the communities at
          the center of the work. That means clear decision-making, careful stewardship, and ongoing
          communication with donors and partners.
        </p>
        <RouterLink class="team-button" to="/donate">Partner with us</RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
const teamMembers = [
  {
    initials: 'PL',
    group: 'Programs',
    title: 'Program Lead',
    description:
      'Coordinates outreach, education support, and community initiatives so help reaches the right people at the right time.',
  },
  {
    initials: 'CO',
    group: 'Community',
    title: 'Community Outreach Lead',
    description:
      'Works with local contacts, families, and volunteers to understand needs and strengthen trusted relationships.',
  },
  {
    initials: 'DS',
    group: 'Support',
    title: 'Donor Stewardship Lead',
    description:
      'Supports communication with donors and helps make giving clear, respectful, and connected to visible impact.',
  },
  {
    initials: 'FA',
    group: 'Governance',
    title: 'Finance & Accountability Advisor',
    description:
      'Helps guide responsible planning, record keeping, and careful use of resources entrusted to the foundation.',
  },
]
</script>

<style scoped>
.team-page {
  color: #1f2933;
  background: #f8faf7;
}

.team-hero {
  position: relative;
  min-height: min(680px, 86vh);
  display: grid;
  align-items: end;
  overflow: hidden;
}

.team-hero__image {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(9, 35, 32, 0.9), rgba(9, 35, 32, 0.56) 54%, rgba(9, 35, 32, 0.08)),
    url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=80') center/cover;
  transform: scale(1.02);
}

.team-hero__content {
  position: relative;
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
  padding: 136px 0 84px;
  color: #ffffff;
}

.team-eyebrow,
.section-kicker,
.profile-label {
  margin: 0 0 14px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.team-hero h1 {
  max-width: 820px;
  margin: 0;
  font-size: clamp(2.5rem, 6.4vw, 6rem);
  line-height: 1;
  letter-spacing: 0;
}

.team-hero p:last-child {
  max-width: 650px;
  margin: 24px 0 0;
  font-size: clamp(1.05rem, 2vw, 1.28rem);
  line-height: 1.65;
}

.team-intro,
.team-section,
.accountability-section {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.team-intro {
  display: grid;
  grid-template-columns: minmax(220px, 0.82fr) minmax(0, 1.18fr);
  gap: 56px;
  padding: 88px 0 76px;
}

.section-kicker,
.profile-label {
  color: #b45309;
}

.team-intro h2,
.section-heading h2,
.accountability-section h2 {
  margin: 0;
  color: #102a43;
  font-size: clamp(2rem, 4vw, 3.45rem);
  line-height: 1.08;
  letter-spacing: 0;
}

.team-intro__copy {
  display: grid;
  gap: 20px;
}

.team-intro__copy p,
.leader-feature p,
.team-card p,
.accountability-section p {
  margin: 0;
  color: #52606d;
  font-size: 1.05rem;
  line-height: 1.78;
}

.team-section {
  padding: 16px 0 88px;
}

.section-heading {
  max-width: 700px;
  margin-bottom: 38px;
}

.leader-feature {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 0.82fr);
  gap: 42px;
  align-items: stretch;
}

.leader-feature__image {
  min-height: 420px;
  border-radius: 8px;
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.08), rgba(15, 23, 42, 0.28)),
    url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80') center/cover;
}

.leader-feature__content {
  display: grid;
  align-content: center;
  gap: 18px;
  padding: 40px;
  border: 1px solid #d9e2d4;
  border-radius: 8px;
  background: #ffffff;
}

.leader-feature h3,
.team-card h3 {
  margin: 0;
  color: #102a43;
  font-size: 1.55rem;
  line-height: 1.18;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.team-card {
  display: grid;
  align-content: start;
  gap: 14px;
  min-height: 330px;
  padding: 26px;
  border: 1px solid #d9e2d4;
  border-radius: 8px;
  background: #ffffff;
}

.team-card__initials {
  display: inline-grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #0f766e;
  color: #ffffff;
  font-weight: 900;
}

.accountability-section {
  padding: 8px 0 104px;
}

.accountability-section__content {
  display: grid;
  justify-items: start;
  gap: 20px;
  max-width: 780px;
  padding: 44px;
  border-left: 6px solid #0f766e;
  border-radius: 8px;
  background: #ffffff;
}

.team-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 6px;
  background: #0f766e;
  color: #ffffff;
  font-weight: 800;
  text-decoration: none;
}

.team-button:hover {
  background: #115e59;
}

@media (max-width: 980px) {
  .team-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .team-hero {
    min-height: 78vh;
  }

  .team-hero__content {
    padding: 112px 0 64px;
  }

  .team-intro,
  .leader-feature {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .team-intro {
    padding: 64px 0 56px;
  }

  .team-section {
    padding-bottom: 68px;
  }

  .leader-feature__image {
    min-height: 320px;
  }

  .leader-feature__content,
  .accountability-section__content {
    padding: 28px;
  }
}

@media (max-width: 620px) {
  .team-grid {
    grid-template-columns: 1fr;
  }

  .team-card {
    min-height: auto;
  }
}
</style>
