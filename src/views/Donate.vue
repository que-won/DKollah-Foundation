<template>
  <main class="donate-page">
    <section class="donate-hero" aria-labelledby="donate-title">
      <div class="donate-hero__media" aria-hidden="true">
        <img
          src="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/medium-shot-community-working-together.jpg_brev0d.jpg"
          alt=""
        />
      </div>

      <div class="donate-hero__content">
        <div class="donate-copy">
          <p class="donate-eyebrow">Give today</p>
          <h1 class=" donationTitle text-3xl font-bold text-blue-500">Your donation can help children thrive</h1>
          <p>
            Help the DKollah Foundation provide food, learning support, school
            supplies, and family care for children and communities who need it
            most.
          </p>
        </div>

        <DonationForm id="donation-form" input-id="hero-donation-amount" class="donate-hero__form" />
      </div>
    </section>

    <section class="donate-need" aria-labelledby="need-title">
      <div class="container donate-need__inner">
        <div class="donate-need__grid">
          <div class="donate-need__content">
            <div class="donate-need__rule" aria-hidden="true"></div>
            <h2 id="need-title">Children need your help today</h2>
            <p>
              Every minute, children face hunger, unsafe conditions, interrupted
              education, and preventable hardship. Right now, many are
              experiencing crisis amid poverty, conflict, and natural disasters.
              For children in vulnerable communities, every day can be a battle
              for simple survival.
            </p>

            <div class="donate-need__callout">
              <p>
                Your <strong>$100 gift</strong> can feed four malnourished
                children for a month
              </p>
              <a href="#donation-form" aria-label="Donate now">Donate now</a>
            </div>

            <div class="donate-need__body">
              <p>
                <strong>
                  Marginalised children are the most vulnerable as they lack
                  access to quality healthcare, such as vaccines, medicines, or
                  nutrients - all of which save lives.
                </strong>
                This is especially true in conflict and emergencies, or in poor
                and deprived areas, where the challenge of keeping children alive
                is heightened.
              </p>
              <p>
                <strong class="text-red">With your generous support,</strong>
                the DKollah Foundation can stand with children and families.
                Every day, support like yours helps deliver
                <strong>lifesaving aid, protection, and education</strong> to
                give children the childhood they deserve.
              </p>
              <p>
                <strong>Your gift today can provide lifesaving relief.</strong>
                <strong class="text-red">Please donate now.</strong>
              </p>
            </div>
          </div>

          <div class="donate-need__image" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>

    <DonationSafeSection />
    <DonationSpendSection />
  </main>
</template>

<script setup>
import DonationForm from '../components/DonationForm.vue'
import DonationSafeSection from '../components/sections/DonationSafeSection.vue'
import DonationSpendSection from '../components/sections/DonationSpendSection.vue'
</script>

<style scoped>
.donate-page {
  background: #fffaf5;
  color: #1d1d1f;
}

.donate-hero {
  position: relative;
  min-height: 760px;
  overflow: hidden;
  isolation: isolate;
}

.donate-hero__media {
  position: absolute;
  inset: 0;
  z-index: -2;
}

.donate-hero__media::after {
  position: absolute;
  inset: 0;
  content: "";
  background:
    linear-gradient(90deg, rgba(12, 33, 28, 0.88), rgba(12, 33, 28, 0.4) 48%, rgba(12, 33, 28, 0.18)),
    linear-gradient(0deg, rgba(12, 33, 28, 0.5), rgba(12, 33, 28, 0.05));
}

.donate-hero__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.donate-hero__content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 460px);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
  width: min(1180px, calc(100% - 2rem));
  min-height: 700px;
  margin: 0 auto;
  padding: 6rem 0 4rem;
}

.donate-copy {
  max-width: 680px;
  color: #ffffff;
}

.donate-eyebrow,
.section-eyebrow {
  margin: 0 0 0.75rem;
  color: #043255;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.donate-copy .donate-eyebrow {
  color: #eeeded;
}

.donate-copy h1,
.donate-need h2,
.donate-repeat h2 {
  margin: 0;
  font-weight: 900;
  line-height: 1;
}

.donate-copy h1 {
  max-width: 660px;
  font-size: clamp(3rem, 8vw, 6.4rem);
  color: #34c0f7;
}

.donate-copy p:last-child,
.donate-repeat p {
  max-width: 630px;
  font-size: 1.08rem;
  line-height: 1.7;
}

.donate-copy p:last-child {
  color: rgba(255, 255, 255, 0.9);
}

.donate-need__callout a:hover {
  background: #043255;
}

.donate-need {
  padding: clamp(2rem, 5vw, 4rem) 0;
  background: #ffffff;
}

.donate-need__inner {
  width: min(1180px, calc(100% - 2rem));
  max-width: 1180px;
  margin-right: auto;
  margin-left: auto;
}

.donate-need__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(360px, 0.95fr);
  gap: clamp(1.6rem, 4vw, 3.2rem);
  align-items: stretch;
}

.donate-need__content {
  align-self: center;
}

.donate-need__rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.55rem;
  background: #34c0f7;
}

.donate-need h2 {
  margin: 0 0 1.2rem;
  color: #07111f;
  font-size: clamp(1.75rem, 4vw, 2.55rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.donate-need p {
  max-width: 760px;
  margin: 0;
  color: #06111f;
  font-size: 1rem;
  line-height: 1.42;
}

.donate-need__callout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 190px;
  gap: 1.25rem;
  align-items: center;
  margin: 1.35rem 0 1.4rem;
  padding: 1.25rem 1.25rem 1.25rem 1.2rem;
  border-top: 1px solid #a9a9a9;
  border-bottom: 1px solid #a9a9a9;
}

.donate-need__callout p {
  max-width: 560px;
  font-size: clamp(1.45rem, 3vw, 2.15rem);
  font-weight: 950;
  line-height: 1.25;
  text-transform: uppercase;
}

.donate-need__callout strong {
  color: #34c0f7;
}

.donate-need__callout a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 47px;
  padding: 0 1.3rem;
  border-radius: 4px;
  background: #009ca6;
  color: #ffffff;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.donate-need__callout a::before {
  width: 10px;
  height: 14px;
  margin-right: 0.75rem;
  border-radius: 50% 50% 45% 45%;
  background: #ffffff;
  content: "";
}

.donate-need__body {
  display: grid;
  gap: 1.1rem;
}

.donate-need__body .text-red {
  color: #34c0f7;
}

.donate-need__image {
  min-height: 560px;
  overflow: hidden;
  border-radius: 8px;
  background: #f0efec;
}

.donate-need__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 900px) {
  .donate-hero,
  .donate-hero__content {
    min-height: auto;
  }

  .donate-hero__content,
  .donate-hero__content {
    padding-top: 5rem;
  }

  .donate-copy h1 {
    font-size: clamp(2.8rem, 15vw, 4.5rem);
  }

  .donate-need__grid {
    grid-template-columns: 1fr;
  }

  .donate-need__image {
    min-height: 360px;
    order: -1;
  }

  .donate-need__callout {
    grid-template-columns: 1fr;
    padding-right: 0;
    padding-left: 0;
  }

  .donate-need__callout a {
    width: fit-content;
  }
}

@media (max-width: 560px) {
  .donate-hero__content {
    width: min(100% - 1rem, 1180px);
    padding-bottom: 2rem;
  }

}
@media (max-width: 560px) {
  .donate-need__image {
    min-height: 280px;
  }
}
</style>
