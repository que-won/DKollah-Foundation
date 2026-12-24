<template>
  <!-- contact banner -->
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
      <h1 id="contact-banner-title" class="text-4xl font-extrabold leading-none tracking-normal sm:text-5xl lg:text-6xl">
        Contact Us
      </h1>
      <p class="mt-6 max-w-[360px] text-2xl font-bold leading-tight text-white sm:text-2xl">
        DKollah Foundation for Hope and Development
      </p>
      <span class="mt-2 block text-[9px] leading-snug text-white/85 sm:text-[13px]">
        Contact us for inquiries, support, or to learn more about our programs and initiatives.
      </span>
    </div>
  </section>

  <section class="py-16 bg-slate-50">
    <div class="container-custom grid gap-6 lg:grid-cols-3">
      <article class="rounded-1xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 class="text-xl font-semibold text-slate-900 mb-4">Office Location</h2>
        <p class="text-slate-600 leading-relaxed">
          DKollah Foundation for Hope and Development
          <br />ELWA Junction, Paynesville 
          <br> Montserrado County
          <br />Liberia
        </p>
      </article>

      <article class="rounded-1xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 class="text-xl font-semibold text-slate-900 mb-4">Phone & Email</h2>
        <p class="text-slate-600 leading-relaxed">
          <strong>Phone:</strong> <a href="tel:+231777282626" class="text-primary underline">+231 777 282 626</a> <br />
          <strong>WhatsApp:</strong> <a href="tel:+231886 400 476" class="text-primary underline">+231 886 400 476</a>
        </p>
        <p class="mt-3 text-slate-600 leading-relaxed">
          <strong>Email:</strong>
          <a href="mailto:info@dkollah.org" class="text-primary underline">info@dkollah.org</a>
        </p>
      </article>

      <article class="rounded-1xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 class="text-xl font-semibold text-slate-900 mb-4">Office Hours</h2>
        <p class="text-slate-600 leading-relaxed">
          Monday — Friday: 9:00 AM – 5:00 PM
          <br />Saturday: 10:00 AM – 2:00 PM
          <br />Sunday: Closed
        </p>
      </article>
    </div>
  </section>

  <section class="py-20">
    <div class="container-custom grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div class="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 class="section-title mb-4">Send Us a Message</h2>
        <p class="text-slate-600 mb-8 max-w-2xl">
          Use the form below to send a message directly to our team. We will respond to all inquiries as soon as possible.
        </p>
        <ContactForm />
      </div>

      <div class="space-y-6">
        <div class="overflow-hidden rounded-1xl border border-slate-200 bg-white shadow-sm">
          <iframe
            class="h-96 w-full"
            src="https://www.google.com/maps?q=6.259694,-10.683528&hl=en&z=14&output=embed"
            title="DKollah Foundation location map"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
          <p class="px-4 py-3 text-xs text-slate-500">Map data © Google Maps.</p>
        </div>

        <div class="rounded-1xl border border-slate-200 bg-white p-8 shadow-sm">
          <h3 class="text-xl font-semibold text-slate-900 mb-4">Visit or Connect</h3>
          <p class="text-slate-600 leading-relaxed mb-4">
            We welcome visitors and partners. Reach out first so we can ensure the right team member is available to assist you.
          </p>
          <div class="space-y-3 text-slate-700">
            <p><strong>General enquiries:</strong> <a href="mailto:info@dkollah.org" class="text-primary underline">info@dkollah.org</a></p>
            <p><strong>Phone:</strong> <a href="tel:+231777282626" class="text-primary underline">+231 777 282 626</a></p>
            <p><strong>WhatsApp:</strong> <a href="tel:+231886 400 476" class="text-primary underline">+231 886 400 476</a></p>
            <p><strong>Support hours:</strong> Monday – Friday, 9am – 5pm</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <CTASection
    title="Have More Questions?"
    subtitle="Our team is here to help. Don't hesitate to reach out!"
    bannerKey="contact-cta"
  />
</template>

<script setup>
import ContactForm from '@/components/forms/ContactForm.vue'
import CTASection from '@/components/sections/CTASection.vue'
</script>
