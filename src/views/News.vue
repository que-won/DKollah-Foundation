<template>
  <main class="news-page">
    <section class="news-hero">
      <p class="news-kicker">Foundation News</p>
      <h1>Latest updates from DKollah Foundation</h1>
      <p>
        Follow announcements, community stories, program updates, and upcoming
        opportunities to support the foundation's work.
      </p>
    </section>
  </main>
</template>

<style scoped>
.news-page {
  min-height: 70vh;
  background: #f8faf7;
  color: #17211b;
}

.news-hero {
  width: min(960px, 100%);
  margin: 0 auto;
  padding: 120px 24px 88px;
}

.news-kicker {
  margin: 0 0 12px;
  color: #d9a441;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.news-hero h1 {
  max-width: 760px;
  margin: 0 0 18px;
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  line-height: 1.05;
}

.news-hero p:last-child {
  max-width: 680px;
  margin: 0;
  color: #5e6c63;
  font-size: 1.08rem;
  line-height: 1.7;
}
</style>
