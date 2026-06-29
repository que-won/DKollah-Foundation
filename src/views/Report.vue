<template>
  <main class="report-page">
    <section class="report-hero">
      <div class="report-hero__content">
        <p class="report-hero__eyebrow">Reports</p>
        <h1>DKollah Foundation Report</h1>
        <p>
          Explore foundation updates, program highlights, community outcomes,
          and the work made possible through our partners and supporters.
        </p>
      </div>
    </section>

    <section class="report-section">
      <div class="report-section__grid">
        <article class="report-card">
          <span class="report-card__label">Community</span>
          <h2>Program Highlights</h2>
          <p>
            A look at the initiatives, outreach efforts, and local partnerships
            supporting families and communities.
          </p>
        </article>

        <article class="report-card">
          <span class="report-card__label">Impact</span>
          <h2>Measured Progress</h2>
          <p>
            Updates on the foundation's ongoing impact and the outcomes shaped
            by education, care, and community engagement.
          </p>
        </article>

        <article class="report-card">
          <span class="report-card__label">Stewardship</span>
          <h2>Supporter Updates</h2>
          <p>
            Information for donors, partners, and volunteers who help move the
            mission forward.
          </p>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.report-page {
  background: #f8faf7;
  color: #1f2a24;
}

.report-hero {
  display: flex;
  align-items: center;
  min-height: 420px;
  padding: 96px 24px 72px;
  background:
    linear-gradient(rgba(16, 34, 26, 0.62), rgba(16, 34, 26, 0.62)),
    url("https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80")
      center / cover;
  color: #ffffff;
}

.report-hero__content,
.report-section {
  width: min(1120px, 100%);
  margin: 0 auto;
}

.report-hero__eyebrow,
.report-card__label {
  margin: 0 0 12px;
  color: #d9b35f;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.report-hero h1 {
  max-width: 760px;
  margin: 0 0 18px;
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  line-height: 1.05;
}

.report-hero p:last-child {
  max-width: 680px;
  margin: 0;
  font-size: 1.15rem;
  line-height: 1.7;
}

.report-section {
  padding: 72px 24px 96px;
}

.report-section__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.report-card {
  min-height: 240px;
  padding: 28px;
  border: 1px solid #dfe8df;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 12px 30px rgba(31, 42, 36, 0.08);
}

.report-card h2 {
  margin: 0 0 14px;
  font-size: 1.35rem;
}

.report-card p {
  margin: 0;
  color: #5e6c63;
  line-height: 1.65;
}

@media (max-width: 820px) {
  .report-hero {
    min-height: 360px;
    padding-top: 80px;
  }

  .report-section__grid {
    grid-template-columns: 1fr;
  }
}
</style>
