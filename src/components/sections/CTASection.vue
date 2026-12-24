<script setup>
import { computed, onMounted } from 'vue'
import {
  getSiteBannerDefaultImage,
  getSiteBannerImage,
  loadSiteBannerOverrides,
} from '@/services/siteBanners'

const props = defineProps({
  title: {
    type: String,
    default: 'Make a Difference Today',
  },
  subtitle: {
    type: String,
    default: 'Your support helps us continue our mission to build hope and development in communities that need it most.',
  },
  primaryCTA: {
    type: String,
    default: 'Donate Now',
  },
  secondaryCTA: {
    type: String,
    default: 'Learn More',
  },
  backgroundImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=2400&q=85',
  },
  bannerKey: {
    type: String,
    default: '',
  },
})

const resolvedBackgroundImage = computed(() =>
  getSiteBannerImage(
    props.bannerKey,
    getSiteBannerDefaultImage(props.bannerKey) || props.backgroundImage
  )
)

onMounted(() => {
  loadSiteBannerOverrides().catch((error) => {
    console.error('Unable to load public banner images:', error)
  })
})
</script>

<template>
  <section
    class="difference-cta"
    aria-labelledby="difference-cta-title"
    :style="{ '--cta-background-image': `url(${resolvedBackgroundImage})` }"
  >
    <div class="difference-cta__overlay"></div>
    <div class="difference-cta__angle" aria-hidden="true"></div>

    <div class="difference-cta__content">
      <h2 id="difference-cta-title">{{ props.title }}</h2>
      <p>{{ props.subtitle }}</p>

      <div class="difference-cta__actions" aria-label="Donation calls to action">
        <a href="#donate" class="difference-cta__button difference-cta__button--primary">
          {{ props.primaryCTA }}
        </a>
        <a href="#about" class="difference-cta__button difference-cta__button--secondary">
          {{ props.secondaryCTA }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.difference-cta {
  position: relative;
  isolation: isolate;
  min-height: clamp(16rem, 27vw, 23rem);
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: clamp(2.35rem, 4vw, 3.6rem) 1.5rem;
  color: #ffffff;
  text-align: center;
  background:
    linear-gradient(90deg, rgba(9, 37, 105, 0.86), rgba(10, 76, 126, 0.74) 53%, rgba(31, 186, 223, 0.6)),
    var(--cta-background-image) top center / cover;
}

.difference-cta::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -3;
  background: rgba(8, 22, 59, 0.24);
}

.difference-cta__overlay {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    linear-gradient(90deg, rgba(8, 31, 94, 0.85), rgba(8, 68, 111, 0.48) 58%, rgba(42, 199, 232, 0.52)),
    radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.12), transparent 28rem);
}

.difference-cta__angle {
  position: absolute;
  top: -9%;
  right: 8%;
  z-index: -1;
  width: clamp(11rem, 18vw, 20rem);
  height: 120%;
  transform: skewX(-12deg);
  background: linear-gradient(180deg, rgba(66, 204, 238, 0.42), rgba(66, 204, 238, 0.12));
}

.difference-cta__angle::after {
  content: "";
  position: absolute;
  top: 0;
  left: 55%;
  width: 70%;
  height: 100%;
  background: rgba(102, 215, 239, 0.22);
}

.difference-cta__content {
  width: min(100%, 60rem);
}

.difference-cta h2 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(2rem, 4.6vw, 3.4rem);
  font-weight: 900;
  line-height: 1.03;
  letter-spacing: 0;
}

.difference-cta p {
  width: min(100%, 47rem);
  margin: 1rem auto 0;
  color: #ffffff;
  font-size: clamp(1rem, 1.7vw, 1.25rem);
  font-weight: 700;
  line-height: 1.35;
}

.difference-cta__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: clamp(1.75rem, 3vw, 2.6rem);
}

.difference-cta__button {
  display: inline-flex;
  min-width: clamp(10.5rem, 15vw, 14rem);
  min-height: 4.1rem;
  align-items: center;
  justify-content: center;
  border: 0.08rem solid rgba(255, 255, 255, 0.2);
  border-radius: 0.55rem;
  box-shadow: 0 1rem 2.2rem rgba(5, 22, 54, 0.2);
  font-size: clamp(0.95rem, 1.45vw, 1.15rem);
  font-weight: 900;
  line-height: 1;
  text-decoration: none;
  transition: transform 180ms ease, box-shadow 180ms ease, background 180ms ease;
}

.difference-cta__button:hover {
  transform: translateY(-0.12rem);
  box-shadow: 0 1.2rem 2.4rem rgba(5, 22, 54, 0.28);
}

.difference-cta__button--primary {
  color: #ffffff;
  background: #0b4265;
}

.difference-cta__button--primary:hover {
  background: #083655;
}

.difference-cta__button--secondary {
  color: #07233b;
  background: #38bdea;
}

.difference-cta__button--secondary:hover {
  background: #55caf0;
}

@media (max-width: 44rem) {
  .difference-cta {
    min-height: 21rem;
    padding-inline: 1rem;
  }

  .difference-cta__actions {
    width: min(100%, 20rem);
    margin-inline: auto;
  }

  .difference-cta__button {
    width: 100%;
    min-height: 3.8rem;
  }
}
</style>
