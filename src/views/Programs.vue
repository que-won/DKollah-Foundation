<template>
 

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

    <div class="mx-6 w-full max-w-[680px] bg-[#0f4b6c]/95 px-8 py-7 text-white shadow-2xl sm:mx-12 sm:px-10 sm:py-8 lg:ml-24">
      <h1 id="about-banner-title" class="text-5xl font-extrabold leading-none tracking-normal sm:text-6xl lg:text-7xl">
       Our Programe
      </h1>
      <p class="mt-6 max-w-[560px] text-2xl font-bold leading-tight text-white sm:text-3xl">
        DKollah Foundation for Hope and Development
      </p>
      <span class="mt-2 block text-lg leading-snug text-white/85 sm:text-xl">
        our programs and initiatives are designed to create lasting impact in the communities we serve.
      </span>
    </div>
  </section>

  <section class="bg-white px-6 py-12 text-slate-950 sm:px-8 lg:px-16">
    <div class="mx-auto max-w-[1200px]">
      <h2 class="relative max-w-5xl pt-5 text-3xl font-extrabold uppercase leading-tight tracking-normal text-slate-950 before:absolute before:left-0 before:top-0 before:h-1 before:w-14 before:bg-[#34c0f7] sm:text-4xl">
        We work together with our partners, and children and their communities, to transform lives
      </h2>

      <div class="mt-7 space-y-6 text-base leading-7 text-slate-950 sm:text-lg sm:leading-8">
        <p>
          We go to remote corners, villages, and cities where it's really tough
          to be a child. We ask children, their families, and communities what
          children need to be healthy, safe, and learning. We listen to their
          experiences, insights, and ideas.
        </p>

        <p>
          Together, we work hand in hand to adapt and create new solutions for
          children facing crisis, now and in the future.
        </p>
      </div>

      <div class="mt-7 flex justify-center">
        <a
          href="/donate"
          class="inline-flex min-h-14 items-center justify-center gap-3 rounded bg-blue-900 px-6 text-center text-xl font-extrabold uppercase leading-none tracking-normal text-white transition hover:bg-teal-700 sm:px-8 sm:text-2xl"
        >
          <span aria-hidden="true">♥</span>
          Donate Now to Support Our Work
        </a>
      </div>
    </div>
  </section>
    <!-- Programs Grid -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ProgramCard
            title="Education Initiative"
            description="Providing scholarships, school supplies, and educational resources to students from underprivileged backgrounds. We focus on ensuring quality education for all."
            image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Education_zs0u2l.png"
          />
          <ProgramCard
            title="Healthcare Access"
            description="Mobile clinics, health awareness campaigns, and preventive health services reaching remote areas. We provide essential medical support and health education."
            image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Banner4_licprc.jpg"
          />
          <ProgramCard
            title="Women Empowerment"
            description="Skills training, entrepreneurship programs, and microfinance support empowering women to achieve economic independence and social equality."
            image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/woman-teaching-kids-class_aaifua.jpg"
          />
          <ProgramCard
            title="Community Development"
            description="Infrastructure projects, livelihood programs, and community-led initiatives building sustainable development and improving quality of life."
            image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/medium-shot-community-working-together.jpg_brev0d.jpg"
          />
          <ProgramCard
            title="Environmental Conservation"
            description="Tree planting initiatives, water resource management, and sustainable agriculture programs protecting our environment for future generations."
            image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/download_xqrtge.png"
          />
          <ProgramCard
            title="Youth Development"
            description="Mentorship programs, vocational training, and leadership development equipping youth with skills for meaningful participation in society."
            image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
          />
        </div>
      </div>
    </section>


    <!-- Program Details -->
      <section class="bg-white px-6 py-16 text-slate-950 sm:px-8 lg:px-16">
    <div class="mx-auto max-w-[980px]">
      <div class="mb-12 text-center">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-blue-900">
          How We Work
        </p>
        <div class="mx-auto mt-3 h-1 w-16 bg-[#34c0f7]"></div>
      </div>

      <div class="relative space-y-16 md:space-y-20">
        <div class="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 border-l-4 border-dotted border-slate-300 md:block"></div>

        <article class="relative grid items-center gap-8 md:grid-cols-[1fr_120px_1fr]">
          <div class="md:pr-8">
            <h3 class="text-4xl font-extrabold text-[#34c0f7]">Assessment</h3>
            <p class="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
              We carefully assess community needs and priorities before starting any initiative.
            </p>
          </div>

          <div class="relative z-10 mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-center shadow-[0_0_0_10px_white]">
            <span class="text-xs font-extrabold uppercase tracking-widest text-slate-300">Step</span>
            <span class="text-3xl font-black leading-none text-slate-700">01</span>
          </div>

          <div class="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-[#34c0f7]">
            <div class="relative h-20 w-16 rounded bg-white shadow-lg">
              <div class="absolute left-3 right-3 top-4 h-1 rounded bg-slate-300"></div>
              <div class="absolute left-3 right-5 top-8 h-1 rounded bg-slate-300"></div>
              <div class="absolute bottom-4 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-slate-300"></div>
            </div>
          </div>
        </article>

        <article class="relative grid items-center gap-8 md:grid-cols-[1fr_120px_1fr]">
          <div class="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-[#34c0f7] md:order-1">
            <div class="relative h-16 w-24">
              <div class="absolute bottom-0 left-2 h-12 w-20 rounded bg-amber-200 shadow-lg"></div>
              <div class="absolute left-0 top-1 h-8 w-24 -rotate-12 rounded bg-amber-100 shadow"></div>
              <div class="absolute left-8 top-0 h-16 w-10 rotate-12 rounded bg-slate-900"></div>
              <div class="absolute left-10 top-2 h-12 w-6 rotate-12 rounded bg-white"></div>
            </div>
          </div>

          <div class="relative z-10 mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-center shadow-[0_0_0_10px_white] md:order-2">
            <span class="text-xs font-extrabold uppercase tracking-widest text-slate-300">Step</span>
            <span class="text-3xl font-black leading-none text-slate-700">02</span>
          </div>

          <div class="md:order-3 md:pl-8">
            <h3 class="text-4xl font-extrabold text-[#34c0f7]">Design</h3>
            <p class="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
              Programs are designed with community 
              participation to ensure cultural relevance and 
              sustainability
            </p>
          </div>
        </article>

        <article class="relative grid items-center gap-8 md:grid-cols-[1fr_120px_1fr]">
          <div class="md:pr-8">
            <h3 class="text-4xl font-extrabold text-[#34c0f7]">Implementation</h3>
            <p class="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
             We execute programs with dedicated teams 
              and strong community involvement.</p>
          </div>

          <div class="relative z-10 mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-center shadow-[0_0_0_10px_white]">
            <span class="text-xs font-extrabold uppercase tracking-widest text-slate-300">Step</span>
            <span class="text-3xl font-black leading-none text-slate-700">03</span>
          </div>

          <div class="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-[#34c0f7]">
            <div class="relative h-20 w-24">
              <div class="absolute bottom-3 left-0 h-5 w-16 rounded-full bg-white"></div>
              <div class="absolute bottom-4 left-12 h-4 w-8 rounded-full bg-amber-200"></div>
              <div class="absolute right-2 top-2 h-5 w-5 rounded-full bg-amber-300"></div>
              <div class="absolute right-8 top-8 h-4 w-4 rounded-full bg-amber-300"></div>
              <div class="absolute right-12 top-0 h-3 w-3 rounded-full bg-amber-300"></div>
            </div>
          </div>
        </article>
      </div>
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
    <!-- CTA -->
    <CTASection
      title="Become Part of Our Programs"
      subtitle="Whether as a volunteer, donor, or partner, your involvement can make a real difference."
    />
</template>

<script setup>
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ProgramCard from '@/components/cards/ProgramCard.vue'
</script>
