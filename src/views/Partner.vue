<template>
  <main class="partner-page">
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

    <div class="mx-6 w-full max-w-[480px] bg-[#0f4c81]/95 px-8 py-7 text-white shadow-2xl sm:mx-12 sm:px-10 sm:py-8 lg:ml-24">
      <h1 id="about-banner-title" class="text-xl font-extrabold leading-none tracking-normal sm:text-4xl lg:text-5xl">
       Partner with Us
      </h1>
      <p class="mt-6 max-w-[360px] text-[9px] font-bold leading-tight text-white sm:text-xl">
        DKollah Foundation for Hope and Development
      </p>
      <span class="mt-2 block text-lg leading-snug text-white/85 sm:text-[13px]">
        Become a partner and help us create lasting change in the lives of youth in need.
      </span>
    </div>
  </section>

    <section class="partner-intro section-padding" aria-labelledby="intro-title">
      <div class="container partner-intro__grid">
        <div>
          <div class="partner-rule" aria-hidden="true"></div>
          <h2 id="intro-title">Why Partner With DKOLLAH FOUNDATION FOR HOPE & DEVELOPMENT (DFoHD)</h2>
        </div>
        <div class="partner-intro__copy">
          <p>
            Partnering with DKOLL AH Foundation for HOPE & Development 
            (DFoHD) means joining a trusted, community-driven organization committed to transforming lives and creating sustainable impact across Liberia. Our work focuses on practical solutions that address real community needs in education, youth empowerment, health, 
            women and girls’ empowerment, human rights, and community development.
          </p>
          <p>
            We are guided by transparency, accountability,
             and a strong commitment to delivering measurable results. Every partnership is built on shared goals, mutual respect, and a clear focus on
             improving the lives of vulnerable and underserved populations.
          </p>
          <p>
            By partnering with DFoHD, you become part of initiatives 
            that directly empower communities, build capacity, create opportunities, and promote long-term development. Whether you are an individual, organization, or institution, your support helps expand our
             reach and strengthen our impact where it is needed most.
          </p>
          <p>
            We also value collaboration and innovation, working closely with partners to design and implement 
            programs that are effective, inclusive, and sustainable.
          </p>
          <p>
            Together, we can create lasting change and build a
             brighter future for communities across Liberia.
          </p>
        </div>
      </div>
    </section>

    <section class="partner-types section-padding" aria-labelledby="types-title">
      <div class="container">
        <div class="partner-section-heading">
          <div class="partner-rule" aria-hidden="true"></div>
          <h2 id="types-title">Ways to partner</h2>
        </div>

        <div class="partner-card-grid">
          <article v-for="partner in partnerTypes" :key="partner.slug">
            <h3>{{ partner.title }}</h3>
            <p>{{ partner.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="partner-priorities section-padding" aria-labelledby="priorities-title">
      <div class="container">
        <div class="partner-section-heading">
          <div class="partner-rule" aria-hidden="true"></div>
          <h2 id="priorities-title">What your partnership can support</h2>
        </div>

        <div class="partner-priority-grid">
          <article>
            <span>01</span>
            <h3>Education & Capacity Building</h3>
            <p>
              Help provide school materials, learning support, scholarships,
              mentorship, and safe opportunities for young people to keep growing.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Health Promotion</h3>
            <p>
              Support food, clothing, emergency assistance, and practical care
              for families facing hardship.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Community Development</h3>
            <p>
              Strengthen local programs, youth events, volunteer mobilization,
              and direct service in communities we work alongside.
            </p>
          </article>
          <article>
            <span>04</span>
            <h3>Youth Empowerment and Skills Development</h3>
            <p>
              Strengthen local programs, youth events, volunteer mobilization,
              and direct service in communities we work alongside.
            </p>
          </article>
          <article>
            <span>05</span>
            <h3>Woment & Girls Empowerment</h3>
            <p>
              Strengthen local programs, youth events, volunteer mobilization,
              and direct service in communities we work alongside.
            </p>
          </article>
          <article>
            <span>06</span>
            <h3>Advocacy & Human Rights</h3>
            <p>
              Strengthen local programs, youth events, volunteer mobilization,
              and direct service in communities we work alongside.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="partner-steps-section" aria-labelledby="partner-steps-title">
      <div class="partner-steps-header">
        <p class="partner-steps-kicker">Build with us</p>
        <h2 id="partner-steps-title">Start a partnership in 5 simple steps</h2>
        <p>
          Becoming a partner of DKollah Foundation 
          for HOPE & Development (DFoHD) is simple and impactful. We welcome individuals, organizations, and institutions who are ready to support 
          meaningful change in our communities.
        </p>
      </div>

      <div class="partner-steps-layout">
        <div class="partner-steps-images" aria-hidden="true">
          <img
            class="partner-steps-image partner-steps-image--main"
            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=720&q=80"
            alt=""
          />
          <img
            class="partner-steps-image partner-steps-image--small"
            src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=520&q=80"
            alt=""
          />
        </div>

        <div class="partner-steps-list">
          <article class="partner-step">
            <span class="partner-step-number">1</span>
            <div>
              <h3>Reach Out to Us</h3>
              <p>
               Contact our team through email, phone, or our office to express your interest in partnership 
               and share your area of support.
              </p>
            </div>
          </article>

          <article class="partner-step">
            <span class="partner-step-number">2</span>
            <div>
              <h3>Share Your Proposal or Interest</h3>
              <p>
               Let us know how you would like to partner—whether through funding, programs, technical 
               support, volunteering, or in-kind contributions.

              </p>
            </div>
          </article>

          <article class="partner-step">
            <span class="partner-step-number">3</span>
            <div>
              <h3>Discussion & Alignment</h3>
              <p>
                We engage with you to discuss shared goals, align expectations,
                 and identify areas where your partnership will create the greatest impact.
              </p>
            </div>
          </article>

          <article class="partner-step">
            <span class="partner-step-number">4</span>
            <div>
              <h3>Agreement & Planning</h3>
              <p>
                We formalize the partnership through mutual agreement and develop a 
                clear plan for implementation, roles, and responsibilities.
              </p>
            </div>
          </article>

          <article class="partner-step">
            <span class="partner-step-number">5</span>
            <div>
              <h3>Collaboration & Impact Delivery</h3>
              <p>
               We begin working together to implement activities, monitor progress, and ensure that your 
               partnership creates real, measurable impact in communities.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="partner-impact" aria-labelledby="impact-title">
      <div class="container partner-impact__grid">
        <div class="partner-impact__image">
          <img
            src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=80"
            alt=""
          />
        </div>
        <div class="partner-impact__copy">
          <div class="partner-rule" aria-hidden="true"></div>
          <h2 id="impact-title">Why partner with DKollah Foundation?</h2>
          <ul>
            <li>Build visible impact in communities that need steady support.</li>
            <li>Connect generosity to practical programmes for children.</li>
            <li>Receive clear communication about the work your gift enables.</li>
            <li>Create meaningful engagement opportunities for your team or group.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="partner-cta section-padding" aria-labelledby="partner-cta-title">
      <div class="container partner-cta__inner">
        <h2 id="partner-cta-title">Start a partnership conversation</h2>
        <p>
          Tell us what you want to make possible, and we will help shape a
          partnership around shared goals and real community needs.
        </p>
        <form class="mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" data-no-enhance="true" @submit.prevent="handleSubmit">
          <div class="grid gap-4 md:grid-cols-2">
            <label class="text-sm font-semibold text-slate-800">
              Full name
              <input v-model="form.name" class="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2" type="text" required />
            </label>
            <label class="text-sm font-semibold text-slate-800">
              Email
              <input v-model="form.email" class="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2" type="email" required />
            </label>
            <label class="text-sm font-semibold text-slate-800">
              Organization
              <input v-model="form.organization" class="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2" type="text" />
            </label>
            <label class="text-sm font-semibold text-slate-800">
              Phone
              <input v-model="form.phone" class="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2" type="tel" />
            </label>
          </div>
          <label class="mt-4 block text-sm font-semibold text-slate-800">
            How would you like to partner?
            <textarea v-model="form.message" class="mt-2 min-h-32 w-full rounded-lg border border-slate-300 px-3 py-2" required />
          </label>
          <input v-model="form.honeypot" class="hidden" tabindex="-1" autocomplete="off" aria-label="Leave this blank" />
          <button class="mt-6 rounded-lg bg-[#0f4c81] px-5 py-3 font-semibold text-white" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Submitting...' : 'Send partnership request' }}
          </button>
          <p v-if="statusMessage && statusType === 'error'" class="mt-3 text-sm text-red-600" role="alert">
            {{ statusMessage }}
          </p>
        </form>
      </div>
    </section>

    <section class="partner-newsletter relative overflow-hidden border-t-4 border-[#0f4c81] bg-white py-20">
    <div class="pointer-events-none absolute right-0 top-0 hidden h-full w-[42%] -skew-x-12 bg-cyan-50 lg:block"></div>
    <div class="pointer-events-none absolute left-28 top-1/2 hidden h-16 w-16 -translate-y-1/2 rotate-45 bg-sky-100/80 md:block"></div>

    <div class="relative mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-extrabold leading-tight tracking-normal text-slate-900 sm:text-4xl">
        Stay Updated
      </h2>
      <p class="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-700 sm:text-lg">
        Subscribe to our newsletter for updates on our programs and initiatives.
      </p>

      <div class="mt-8">
        <form class="mx-auto flex max-w-[520px] flex-col gap-3 sm:flex-row" data-no-enhance="true" @submit.prevent="handleNewsletterSubmit">
          <label class="sr-only" for="team-newsletter-email">Email address</label>
          <input
            id="team-newsletter-email"
            v-model="newsletterEmail"
            name="email"
            type="email"
            placeholder="Enter your email"
            class="min-h-11 flex-1 rounded-md border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-[#0f4c81] focus:ring-2 focus:ring-[#0f4c81]/20"
            required
          />
          <button
            type="submit"
            class="min-h-11 rounded-md bg-[#073b5a] px-6 text-sm font-bold text-white transition hover:bg-[#0f4c81]"
            :disabled="newsletterSubmitting"
          >
            {{ newsletterSubmitting ? 'Subscribing...' : 'Subscribe' }}
          </button>
        </form>
        <p
          v-if="newsletterStatus && newsletterStatusType === 'error'"
          class="mt-3 text-sm text-red-600"
          role="alert"
        >
          {{ newsletterStatus }}
        </p>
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
  <SubmissionSuccessModal
    :show="showSuccessModal"
    :message="successMessage"
    @close="showSuccessModal = false"
  />
 
  </main>
</template>
<script setup>
import { reactive, ref } from 'vue'
import CTASection from '@/components/sections/CTASection.vue'
import SubmissionSuccessModal from '@/components/forms/SubmissionSuccessModal.vue'
import { formsService, newsletterService } from '@/services/api/index'
import { partnerTypes } from '@/data/content'

const isSubmitting = ref(false)
const statusMessage = ref('')
const statusType = ref('success')
const showSuccessModal = ref(false)
const successMessage = ref('')
const newsletterEmail = ref('')
const newsletterSubmitting = ref(false)
const newsletterStatus = ref('')
const newsletterStatusType = ref('success')

const form = reactive({
  name: '',
  email: '',
  organization: '',
  phone: '',
  message: '',
  honeypot: '',
})

const handleSubmit = async () => {
  if (!form.name || !form.email || !form.message || form.honeypot) {
    statusMessage.value = 'Please provide your name, email, and a brief note about your partnership idea.'
    statusType.value = 'error'
    return
  }

  isSubmitting.value = true
  statusMessage.value = ''

  const response = await formsService.submit({
    type: 'partnership',
    name: form.name,
    email: form.email,
    phone: form.phone,
    subject: 'Partnership request',
    message: `${form.organization ? `Organization: ${form.organization}\n` : ''}${form.message}`,
    organization: form.organization,
    source: window.location.href,
    userAgent: navigator.userAgent,
  })

  if (response.success) {
    statusMessage.value = ''
    successMessage.value = response.message || 'Thank you for your partnership request.'
    showSuccessModal.value = true
    statusType.value = 'success'
    Object.assign(form, { name: '', email: '', organization: '', phone: '', message: '', honeypot: '' })
  } else {
    statusMessage.value = response.message || 'We could not submit your request right now.'
    statusType.value = 'error'
  }

  isSubmitting.value = false
}

const handleNewsletterSubmit = async () => {
  newsletterSubmitting.value = true
  newsletterStatus.value = ''
  try {
    const response = await newsletterService.subscribe(newsletterEmail.value)
    if (response.success) {
      newsletterEmail.value = ''
      newsletterStatus.value = ''
      successMessage.value = response.message
      showSuccessModal.value = true
      newsletterStatusType.value = 'success'
    } else {
      newsletterStatus.value = response.message
      newsletterStatusType.value = 'error'
    }
  } catch (error) {
    newsletterStatus.value = error instanceof Error ? error.message : 'Subscription failed. Please try again.'
    newsletterStatusType.value = 'error'
  } finally {
    newsletterSubmitting.value = false
  }
}
</script>
<style scoped>
.partner-page {
  background: #ffffff;
  color: #244056;
}

.partner-hero {
  position: relative;
  min-height: 620px;
  overflow: hidden;
  color: #ffffff;
  isolation: isolate;
}

.partner-hero img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.partner-hero__overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(8, 28, 24, 0.9), rgba(8, 28, 24, 0.46) 58%, rgba(8, 28, 24, 0.18));
}

.partner-hero__content {
  display: grid;
  align-content: center;
  min-height: 620px;
  padding-top: 5rem;
  padding-bottom: 4rem;
}

.partner-eyebrow {
  margin: 0 0 0.8rem;
  color: #ffd45a;
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: uppercase;
}

.partner-hero h1 {
  max-width: 820px;
  margin: 0;
  font-size: clamp(3rem, 8vw, 6.25rem);
  font-weight: 950;
  line-height: 0.98;
}

.partner-hero p:last-child {
  max-width: 680px;
  margin: 1.2rem 0 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.12rem;
  line-height: 1.7;
}

.partner-rule {
  width: 48px;
  height: 4px;
  margin-bottom: 0.7rem;
  background: #0f4c81;
}

.partner-intro,
.partner-types,
.partner-priorities,
.partner-steps-section,
.partner-impact,
.partner-cta {
  padding: clamp(3.5rem, 7vw, 5.5rem) 0;
}

.partner-intro > .container,
.partner-types > .container,
.partner-priorities > .container,
.partner-impact > .container,
.partner-cta > .container,
.partner-steps-header,
.partner-steps-layout,
.partner-newsletter > div:last-child {
  width: min(1180px, calc(100% - 48px));
  margin-right: auto;
  margin-left: auto;
}

.partner-intro__grid,
.partner-impact__grid {
  display:;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 6vw, 5rem);
}

.partner-intro h2,
.partner-types h2,
.partner-priorities h2,
.partner-impact h2,
.partner-cta h2 {
  margin: 0;
  color: #0f4c81;
  font-size: clamp(2rem, 4vw, 3.4rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.partner-intro h2,
.partner-types h2 {
  font-size: clamp(1.3rem, 3vw, 2.6rem);
  letter-spacing: 0;
}
.partner-intro h2{
  margin-bottom: 1rem;
}

.partner-intro__copy {
  display: grid;
  gap: 1rem;
  align-self: center;
}

.partner-intro__copy p,
.partner-card-grid p,
.partner-cta p {
  margin: 0;
  color: #244056;
  font-size: 1.06rem;
  line-height: 1.75;
}

.partner-types {
  background: #eef6fb;
}

.partner-section-heading {
  max-width: 720px;
  margin-bottom: 2rem;
}

.partner-card-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.partner-card-grid article {
  min-height: 250px;
  padding: 1.55rem;
  border: 1px solid rgba(15, 76, 129, 0.14);
  border-top: 5px solid #0f4c81;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 18px 38px rgba(15, 76, 129, 0.08);
}

.partner-card-grid h3 {
  margin: 0 0 0.8rem;
  color: #0f4c81;
  font-size: 1.2rem;
  font-weight: 950;
  line-height: 1.15;
  text-transform: uppercase;
}

.partner-priorities {
  background: #ffffff;
}

.partner-priority-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.partner-priority-grid article {
  min-height: 250px;
  padding: 1.5rem;
  border: 1px solid rgba(15, 76, 129, 0.14);
  border-top: 5px solid #0f4c81;
  border-radius: 8px;
  background: #f8fbfc;
  box-shadow: 0 18px 38px rgba(15, 76, 129, 0.08);
}

.partner-priority-grid span {
  display: inline-grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 1.1rem;
  border-radius: 50%;
  background: #0f4c81;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 950;
}

.partner-priority-grid h3 {
  margin: 0 0 0.8rem;
  color: #0f4c81;
  font-size: 1.25rem;
  font-weight: 950;
  line-height: 1.15;
  text-transform: uppercase;
}

.partner-priority-grid p {
  margin: 0;
  color: #244056;
  font-size: 1rem;
  line-height: 1.68;
}

.partner-steps-section {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 8% 18%, rgba(52, 192, 247, 0.16) 0 90px, transparent 92px),
    radial-gradient(circle at 88% 20%, rgba(15, 75, 108, 0.12) 0 115px, transparent 117px),
    radial-gradient(circle at 82% 88%, rgba(249, 168, 38, 0.12) 0 150px, transparent 152px),
    #eef6fb;
  color: #171717;
}

.partner-steps-section::before,
.partner-steps-section::after {
  position: absolute;
  content: "";
  pointer-events: none;
  border-radius: 999px;
}

.partner-steps-section::before {
  top: 72px;
  left: max(-92px, -7vw);
  width: 220px;
  height: 220px;
  border: 28px solid rgba(52, 192, 247, 0.14);
}

.partner-steps-section::after {
  right: max(-120px, -8vw);
  bottom: 58px;
  width: 280px;
  height: 280px;
  border: 34px solid rgba(15, 75, 108, 0.14);
}

.partner-steps-header {
  position: relative;
  z-index: 1;
  margin-bottom: 42px;
  text-align: center;
}

.partner-steps-kicker {
  margin: 0 0 10px;
  color: #0f4c81;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.partner-steps-header h2 {
  margin: 0 0 12px;
  color: #0f4c81;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 950;
  line-height: 1.05;
}

.partner-steps-header p:last-child {
  margin: 0;
  color: #5f6b76;
  font-size: 1rem;
  line-height: 1.65;
}

.partner-steps-layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(280px, 0.9fr) minmax(320px, 1.1fr);
  gap: 56px;
  align-items: center;
}

.partner-steps-images {
  position: relative;
  min-height: 390px;
}

.partner-steps-images::before,
.partner-steps-images::after {
  position: absolute;
  z-index: 2;
  border-radius: 999px;
  background: #0f4c81;
  content: "";
}

.partner-steps-images::before {
  top: 34px;
  left: 18px;
  width: 18px;
  height: 18px;
  box-shadow: 10px -12px 0 #34c0f7;
}

.partner-steps-images::after {
  right: 52px;
  bottom: 42px;
  width: 14px;
  height: 14px;
  box-shadow: 13px 10px 0 #f9a826;
}

.partner-steps-image {
  position: absolute;
  z-index: 1;
  display: block;
  object-fit: cover;
  border: 6px solid #ffffff;
  border-radius: 22px;
  box-shadow: 0 22px 45px rgba(17, 24, 39, 0.16);
}

.partner-steps-image--main {
  top: 36px;
  right: 10px;
  width: min(76%, 330px);
  aspect-ratio: 0.78;
}

.partner-steps-image--small {
  left: 0;
  bottom: 32px;
  width: min(52%, 230px);
  aspect-ratio: 0.86;
}

.partner-steps-list {
  display: grid;
  gap: 26px;
}

.partner-step {
  display: grid;
  grid-template-columns: 54px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

.partner-step-number {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 2px solid #0f4c81;
  border-radius: 50%;
  background: #ffffff;
  color: #0f4c81;
  font-weight: 950;
  box-shadow: 0 8px 20px rgba(15, 75, 108, 0.18);
}

.partner-step h3 {
  margin: 0 0 7px;
  color: #0f4c81;
  font-size: 1rem;
  font-weight: 950;
  line-height: 1.3;
}

.partner-step p {
  margin: 0;
  color: #5f6b76;
  font-size: 0.94rem;
  line-height: 1.6;
}

.partner-newsletter h2 {
  color: #0f4c81;
}

.partner-newsletter p {
  color: #244056;
}

.partner-newsletter button {
  background: #0f4c81;
}

.partner-newsletter button:hover {
  background: #073b5a;
}

.partner-impact {
  background: #ffffff;
}

.partner-impact__image {
  min-height: 420px;
  overflow: hidden;
  border-radius: 8px;
}

.partner-impact__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.partner-impact__copy {
  align-self: center;
}

.partner-impact ul {
  display: grid;
  gap: 0.85rem;
  margin: 1.3rem 0 0;
  padding: 0;
  list-style: none;
}

.partner-impact li {
  position: relative;
  padding-left: 1.6rem;
  color: #244056;
  font-size: 1.02rem;
  font-weight: 750;
  line-height: 1.55;
}

.partner-impact li::before {
  position: absolute;
  top: 0.48rem;
  left: 0;
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: #0f4c81;
  content: "";
}

.partner-cta {
  background: #0f4c81;
  color: #ffffff;
  text-align: center;
}

.partner-cta h2,
.partner-cta p {
  color: #ffffff;
}

.partner-cta__inner {
  display: grid;
  justify-items: center;
  gap: 1rem;
  max-width: 800px;
}

.partner-cta p {
  max-width: 660px;
  font-size: 1.08rem;
}

.partner-cta a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 1.4rem;
  border: 1px solid #ffffff;
  border-radius: 4px;
  color: #ffffff;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.partner-cta a:hover {
  background: #ffffff;
  color: #0f4c81;
}

@media (max-width: 980px) {
  .partner-card-grid,
  .partner-priority-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .partner-hero,
  .partner-hero__content {
    min-height: 540px;
  }

  .partner-intro,
  .partner-types,
  .partner-priorities,
  .partner-steps-section,
  .partner-impact,
  .partner-cta {
    padding: 3.5rem 0;
  }

  .partner-intro > .container,
  .partner-types > .container,
  .partner-priorities > .container,
  .partner-impact > .container,
  .partner-cta > .container,
  .partner-steps-header,
  .partner-steps-layout,
  .partner-newsletter > div:last-child {
    width: min(100% - 32px, 1180px);
  }

  .partner-intro__grid,
  .partner-impact__grid {
    grid-template-columns: 1fr;
  }

  .partner-steps-layout {
    grid-template-columns: 1fr;
    gap: 34px;
  }

  .partner-steps-images {
    min-height: 330px;
  }
}

@media (max-width: 560px) {
  .partner-card-grid,
  .partner-priority-grid {
    grid-template-columns: 1fr;
  }

  .partner-hero h1 {
    font-size: clamp(2.8rem, 15vw, 4.2rem);
  }

  .partner-step {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 14px;
  }

  .partner-step-number {
    width: 38px;
    height: 38px;
  }
}
.form-control:invalid,
.form-control:user-invalid,
input:invalid,
textarea:invalid,
select:invalid {
  border-color: #d1d5db !important;
  box-shadow: none !important;
  outline-color: transparent !important;
}

.form-control:focus:invalid,
.form-control:focus:user-invalid,
input:focus:invalid,
textarea:focus:invalid,
select:focus:invalid {
  border-color: #1aaed1 !important;
  box-shadow: 0 0 0 3px rgba(26, 174, 209, 0.16) !important;
  outline-color: transparent !important;
}
</style>
