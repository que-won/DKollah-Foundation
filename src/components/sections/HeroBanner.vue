<template>
  <section
    class="hero-banner"
    :style="{ backgroundImage: `linear-gradient(rgba(5, 18, 32, ${overlayOpacity}), rgba(5, 18, 32, ${overlayOpacity})), url('${image}')` }"
  >
    <div class="hero-banner__inner">
      <div class="hero-banner__panel">
        <h1>{{ title }}</h1>
        <p v-if="subtitle">{{ subtitle }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    required: true,
  },
  overlayOpacity: {
    type: [Number, String],
    default: 0.45,
  },
})
</script>

<style scoped>
.hero-banner {
  position: relative;
  min-height: clamp(360px, 46vw, 560px);
  display: flex;
  align-items: flex-end;
  width: 100%;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.hero-banner__inner {
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
  padding: clamp(48px, 8vw, 96px) 0;
}

.hero-banner__panel {
  width: min(620px, 100%);
  padding: clamp(24px, 4vw, 40px);
  border-radius: 8px;
  background: rgba(7, 50, 82, 0.9);
  color: #fff;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.24);
}

.hero-banner__panel h1 {
  margin: 0;
  color: #fff;
  font-size: clamp(2.5rem, 6vw, 4.75rem);
  font-weight: 800;
  line-height: 0.98;
}

.hero-banner__panel p {
  max-width: 540px;
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.86);
  font-size: clamp(1rem, 2.2vw, 1.35rem);
  line-height: 1.45;
}

@media (max-width: 640px) {
  .hero-banner {
    min-height: 420px;
  }

  .hero-banner__inner {
    width: min(100% - 24px, 1180px);
    padding: 40px 0;
  }

  .hero-banner__panel {
    padding: 24px;
  }
}
</style>
