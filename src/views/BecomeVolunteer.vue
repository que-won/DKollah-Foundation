<template>
  
  <main class="volunteer-page">
   <!-- Our Team banner -->
  <section
    class="relative isolate flex min-h-[420px] w-full items-end overflow-hidden border-t-4 border-sky-500 pb-8 md:min-h-[560px] md:pb-12"
    aria-labelledby="about-banner-title"
  >
    <img
      class="absolute inset-0 -z-20 h-full w-full object-cover"
      src="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Impact3_wluou9.png"
      alt="DKollah Foundation for Hope and Development"
    />

    <div class="absolute inset-0 -z-10 bg-slate-950/45"></div>

    <div class="mx-6 w-full max-w-[480px] bg-[#0f4b6c]/95 px-8 py-7 text-white shadow-2xl sm:mx-12 sm:px-10 sm:py-8 lg:ml-24">
      <h1 id="about-banner-title" class="text-xl font-extrabold leading-none tracking-normal sm:text-2xl lg:text-4xl">
       Become a Volunteer
      </h1>
      <p class="mt-6 max-w-[360px] text-[9px] font-bold leading-tight text-white sm:text-xl">
        DKollah Foundation for Hope and Development
      </p>
      <span class="mt-2 block text-lg leading-snug text-white/85 sm:text-[13px]">
        Become a volunteer and help us make a difference in the lives of those in need.
      </span>
    </div>
  </section>

    <section class="volunteer-intro" aria-label="Volunteer overview">
      <div>
        <p class="section-kicker">How you can help</p>
        <h2>Your skills, time, and care can become practical support</h2>
      </div>
      <div class="volunteer-intro__copy">
        <p>
          At DKollah Foundation for HOPE & Development (DFoHD), volunteers are at the heart of our mission. We welcome passionate individuals who 
          are willing to give their time, skills, and energy to support meaningful change in communities across Liberia.
        </p>
        <p>
          As a volunteer, you will have the opportunity to contribute to impactful programs in education, youth empowerment, health promotion, women and girls’ empowerment, community development, and human rights advocacy. Whether you are a student, professional, or 
          community member, your involvement can make a real difference in the lives of others.
        </p>
        <p>
          Volunteering with DFoHD also provides a platform for personal growth, leadership development, and hands-on experience in community service and development work. You will 
          work alongside dedicated teams, gain valuable skills, and help create lasting positive impact.
        </p>
        <p>We believe that every contribution matters, no matter 
          how small, and together we can
           build stronger and more resilient communities.</p>
      </div>
    </section>

    <!-- <section class="opportunities-section" aria-labelledby="opportunities-title">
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
    </section> -->

    <section class="volunteer-steps-section">
    <div class="volunteer-steps-header">
      <p class="volunteer-steps-kicker">Join our volunteer community</p>
      <h2>5 Steps to Become a Volunteer</h2>
      <p>
        Becoming a volunteer with DKollah Foundation for HOPE & Development (DFoHD) is a simple process designed to welcome 
        individuals who are passionate about making a difference.
      </p>
    </div>

    <div class="volunteer-steps-layout">
      <div class="volunteer-steps-images" aria-hidden="true">
        <img
          class="volunteer-steps-image volunteer-steps-image--main"
          src="https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=720&q=80"
          alt=""
        />
        <img
          class="volunteer-steps-image volunteer-steps-image--small"
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=520&q=80"
          alt=""
        />
      </div>

      <div class="volunteer-steps-list">
        <article class="volunteer-step">
          <span class="volunteer-step-number">1</span>
          <div>
            <h3> Express Interest</h3>
            <p>
              Reach out to our team through phone, email, or our 
              office to indicate your interest in volunteering.

            </p>
          </div>
        </article>

        <article class="volunteer-step">
          <span class="volunteer-step-number">2</span>
          <div>
            <h3>Submit Your Information</h3>
            <p>
              Provide your basic personal details, skills, interests, and areas 
              where you would like to contribute.
            </p>
          </div>
        </article>

        <article class="volunteer-step">
          <span class="volunteer-step-number">3</span>
          <div>
            <h3>Orientation & Introduction</h3>
            <p>
              Attend a short orientation session to 
              learn about DFoHD, our mission, values, and ongoing programs.
            </p>
          </div>
        </article>

         <article class="volunteer-step">
          <span class="volunteer-step-number">4</span>
          <div>
            <h3>Placement & Role Assignment</h3>
            <p>
              Based on your skills and availability, you will be assigned to a
               suitable program or activity area.
            </p>
          </div>
        </article>

         <article class="volunteer-step">
          <span class="volunteer-step-number">5</span>
          <div>
            <h3>Active Participation & Impact</h3>
            <p>
              Begin volunteering, participate in activities, and contribute meaningfully to community development 
              while gaining experience and skills.
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>

    <section class="volunteer-form-section" aria-labelledby="volunteer-form-title">
      <div class="volunteer-form-section__media" aria-hidden="true"></div>
      <div class="volunteer-form-panel">
        <p class="section-kicker">Volunteer interest</p>
        <h2 id="volunteer-form-title">Raise your hand to serve</h2>
        <form class="volunteer-form" @submit.prevent="handleSubmit">
          <label>
            Full name
            <input v-model="form.name" type="text" name="name" autocomplete="name" required />
          </label>
          <label>
            Email address
            <input v-model="form.email" type="email" name="email" autocomplete="email" required />
          </label>
          <label>
            Phone number
            <input v-model="form.phone" type="tel" name="phone" autocomplete="tel" />
          </label>
          <label>
            Area of interest
            <select v-model="form.area" name="volunteerArea" required>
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
            <input v-model="form.availability" type="text" name="availability" placeholder="Weekends, weekdays, monthly, etc." />
          </label>
          <label>
            Message
            <textarea v-model="form.message" name="message" rows="4" placeholder="Tell us about your skills or interests"></textarea>
          </label>
          <input v-model="form.honeypot" class="hidden" tabindex="-1" autocomplete="off" aria-label="Leave this blank" />
          <button type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Submitting...' : 'Submit volunteer interest' }}
          </button>
          <p v-if="statusMessage" class="form-note" role="status" :class="statusType === 'error' ? 'text-red-600' : 'text-green-600'">
            {{ statusMessage }}
          </p>
        </form>
      </div>
    </section>
    <section class="relative overflow-hidden border-t-4 border-[#0f4b6c] bg-white px-6 py-20 sm:px-8 lg:px-16">
    <div class="pointer-events-none absolute right-0 top-0 hidden h-full w-[42%] -skew-x-12 bg-cyan-50 lg:block"></div>
    <div class="pointer-events-none absolute left-28 top-1/2 hidden h-16 w-16 -translate-y-1/2 rotate-45 bg-red-100/70 md:block"></div>

    <div class="relative mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-extrabold leading-tight tracking-normal text-slate-900 sm:text-4xl">
        Stay Updated
      </h2>
      <p class="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-700 sm:text-lg">
        Subscribe to our newsletter for updates on our programs and initiatives.
      </p>

      <div class="mt-8">
        <form class="mx-auto flex max-w-[520px] flex-col gap-3 sm:flex-row">
          <label class="sr-only" for="team-newsletter-email">Email address</label>
          <input
            id="team-newsletter-email"
            type="email"
            placeholder="Enter your email"
            class="min-h-11 flex-1 rounded-md border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-[#0f4b6c] focus:ring-2 focus:ring-[#0f4b6c]/20"
          />
          <button
            type="submit"
            class="min-h-11 rounded-md bg-[#073b5a] px-6 text-sm font-bold text-white transition hover:bg-[#0f4b6c]"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  </section>

  <CTASection
    title="Make a Difference Today"
    subtitle="Your support helps us continue our mission to build hope and development in communities that need it most."
    primaryCTA="Donate Now"
    secondaryCTA="Learn More"
    backgroundImage="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg"
  />
 
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import CTASection from '@/components/sections/CTASection.vue'
import { formsService } from '@/services/api/index'

const isSubmitting = ref(false)
const statusMessage = ref('')
const statusType = ref('success')

const form = reactive({
  name: '',
  email: '',
  phone: '',
  area: '',
  availability: '',
  message: '',
  honeypot: '',
})

const handleSubmit = async () => {
  if (!form.name || !form.email || !form.area || !form.message || form.honeypot) {
    statusMessage.value = 'Please fill in your name, email, interest area, and message.'
    statusType.value = 'error'
    return
  }

  isSubmitting.value = true
  statusMessage.value = ''

  const response = await formsService.submit({
    type: 'volunteer',
    name: form.name,
    email: form.email,
    phone: form.phone,
    subject: 'Volunteer application',
    message: `${form.area}\nAvailability: ${form.availability}`,
    availability: form.availability,
    area: form.area,
    source: window.location.href,
    userAgent: navigator.userAgent,
  })

  if (response.success) {
    statusMessage.value = response.message || 'Thank you. Your volunteer interest has been received.'
    statusType.value = 'success'
    Object.assign(form, { name: '', email: '', phone: '', area: '', availability: '', message: '', honeypot: '' })
  } else {
    statusMessage.value = response.message || 'We could not submit your request right now.'
    statusType.value = 'error'
  }

  isSubmitting.value = false
}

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
  position: relative;
  color: #1f2933;
  background: radial-gradient(circle at 14% 18%, rgba(56, 189, 248, 0.14) 0 150px, transparent 180px),
    radial-gradient(circle at 82% 12%, rgba(99, 102, 241, 0.12) 0 120px, transparent 150px),
    radial-gradient(circle at 18% 85%, rgba(16, 185, 129, 0.10) 0 160px, transparent 190px),
    linear-gradient(180deg, #f8fafc 0%, #eff6ff 42%, #f8fafc 100%);
  overflow: hidden;
}

.volunteer-page::before,
.volunteer-page::after {
  content: '';
  position: absolute;
  border-radius: 999px;
  filter: blur(34px);
  opacity: 0.55;
  pointer-events: none;
}

.volunteer-page::before {
  width: 360px;
  height: 360px;
  background: rgba(59, 130, 246, 0.24);
  top: -80px;
  left: -80px;
}

.volunteer-page::after {
  width: 420px;
  height: 420px;
  background: rgba(16, 185, 129, 0.18);
  right: -120px;
  bottom: -120px;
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
  grid-template-columns: minmax(220px, 0.85fr) minmax(0, 1.15fr);
  gap: 56px;
  padding: 88px 0 76px;
}

.section-kicker {
  color: #17aedc;
}


.section-heading h2,
.volunteer-form-panel h2 {
  margin: 0;
  color: #102a43;
  font-size: clamp(2rem, 4vw, 3.45rem);
  line-height: 1.08;
  letter-spacing: 0;
}
.volunteer-intro h2{
  margin-bottom: 2.1rem;
  color: #102a43;
  font-size: clamp(1.5rem, 2vw, 2.45rem);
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
  background: #17aedc;
  color: #ffffff;
  font: inherit;
  font-weight: 900;
  cursor: pointer;
}

.volunteer-form button:hover {
  background: #17aedc;
}

@media (max-width: 820px) {
  .volunteer-page::before,
  .volunteer-page::after {
    display: none;
  }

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
<style scoped>
.volunteer-steps-section {
  position: relative;
  overflow: hidden;
  padding: 72px 20px;
  background:
    radial-gradient(circle at 9% 18%, rgba(109, 93, 252, 0.12) 0 90px, transparent 92px),
    radial-gradient(circle at 88% 20%, rgba(217, 164, 65, 0.14) 0 115px, transparent 117px),
    radial-gradient(circle at 82% 88%, rgba(37, 99, 235, 0.1) 0 150px, transparent 152px),
    #fbfaf7;
  color: #171717;
}

.volunteer-steps-section::before,
.volunteer-steps-section::after {
  position: absolute;
  content: "";
  pointer-events: none;
  border-radius: 999px;
}

.volunteer-steps-section::before {
  top: 72px;
  left: max(-92px, -7vw);
  width: 220px;
  height: 220px;
  border: 28px solid rgba(109, 93, 252, 0.12);
}

.volunteer-steps-section::after {
  right: max(-120px, -8vw);
  bottom: 58px;
  width: 280px;
  height: 280px;
  border: 34px solid rgba(217, 164, 65, 0.16);
}

.volunteer-steps-header {
  position: relative;
  z-index: 1;
  width: min(720px, 100%);
  margin: 0 auto 42px;
  text-align: center;
}

.volunteer-steps-kicker {
  margin: 0 0 10px;
  color: #6c6f78;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.volunteer-steps-header h2 {
  margin: 0 0 12px;
  color: #111827;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 800;
  line-height: 1.05;
}

.volunteer-steps-header p:last-child {
  margin: 0;
  color: #6b7280;
  font-size: 0.98rem;
  line-height: 1.65;
}

.volunteer-steps-layout {
  position: relative;
  z-index: 1;
  width: min(1080px, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(280px, 0.9fr) minmax(320px, 1.1fr);
  gap: 56px;
  align-items: center;
}

.volunteer-steps-images {
  position: relative;
  min-height: 390px;
}

.volunteer-steps-images::before,
.volunteer-steps-images::after {
  position: absolute;
  content: "";
  border-radius: 999px;
  background: #17aedc;
  z-index: 2;
}

.volunteer-steps-images::before {
  top: 34px;
  left: 18px;
  width: 18px;
  height: 18px;
  box-shadow: 10px -12px 0 #f59e0b;
}

.volunteer-steps-images::after {
  right: 52px;
  bottom: 42px;
  width: 14px;
  height: 14px;
  box-shadow: 13px 10px 0 #f59e0b;
}

.volunteer-steps-image {
  position: absolute;
  z-index: 1;
  display: block;
  object-fit: cover;
  border: 6px solid #ffffff;
  border-radius: 26px;
  box-shadow: 0 22px 45px rgba(17, 24, 39, 0.16);
}

.volunteer-steps-image--main {
  top: 36px;
  right: 10px;
  width: min(76%, 330px);
  aspect-ratio: 0.78;
}

.volunteer-steps-image--small {
  left: 0;
  bottom: 32px;
  width: min(52%, 230px);
  aspect-ratio: 0.86;
}

.volunteer-steps-list {
  display: grid;
  gap: 26px;
}

.volunteer-step {
  display: grid;
  grid-template-columns: 54px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

.volunteer-step-number {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 2px solid #17aedc;
  border-radius: 50%;
  color: #17aedc;
  background: #ffffff;
  font-weight: 800;
  box-shadow: 0 8px 20px rgba(109, 93, 252, 0.18);
}

.volunteer-step h3 {
  margin: 0 0 7px;
  color: #111827;
  font-size: 1rem;
  font-weight: 800;
  line-height: 1.3;
}

.volunteer-step p {
  margin: 0;
  color: #6b7280;
  font-size: 0.92rem;
  line-height: 1.6;
}

@media (max-width: 820px) {
  .volunteer-steps-section {
    padding: 56px 18px;
  }

  .volunteer-steps-layout {
    grid-template-columns: 1fr;
    gap: 34px;
  }

  .volunteer-steps-images {
    min-height: 330px;
  }
}

@media (max-width: 520px) {
  .volunteer-step {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 14px;
  }

  .volunteer-step-number {
    width: 38px;
    height: 38px;
  }
}
</style>
