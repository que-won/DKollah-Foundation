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
 
     <div class="mx-6 w-full max-w-[580px] bg-[#0f4b6c]/95 px-8 py-7 text-white shadow-2xl sm:mx-12 sm:px-10 sm:py-8 lg:ml-24">
       <h1 id="contact-banner-title" class="text-5xl font-extrabold leading-none tracking-normal sm:text-6xl lg:text-7xl">
        Contact
       </h1>
       <p class="mt-6 max-w-[360px] text-2xl font-bold leading-tight text-white sm:text-2xl">
         DKollah Foundation for Hope and Development
       </p>
       <span class="mt-2 block text-[9px] leading-snug text-white/85 sm:text-[13px]">
         Contact us for inquiries, support, or to learn more about our programs and initiatives. We are here to assist you and provide the information you need.
       </span>
     </div>
   </section>

  
    <!-- Social Media -->
    <section class="py-20 bg-gray">
      <div class="container-custom text-center">
        <h2 class="section-title text-center mb-8">Connect With Us</h2>
        <p class="text-gray-600 mb-8 max-w-2xl mx-auto">
          Follow us on social media for latest updates, stories, and announcements about our programs and initiatives.
        </p>
        <div class="flex justify-center space-x-6">
          <a href="#" class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" class="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 002.856-3.986 10.009 10.009 0 01-2.836.794 4.994 4.994 0 00-8.604 4.582c-4.15-.175-7.83-2.207-10.298-5.272-1.429 2.494-.71 5.76 1.53 7.918a4.993 4.993 0 01-2.261-.588v.06c0 2.42 1.72 4.44 3.994 4.909a4.995 4.995 0 01-2.254.086c.674 2.075 2.626 3.586 4.93 3.627A10.007 10.007 0 012 19.892a14.997 14.997 0 008.105 2.38c9.727 0 15.028-8.055 14.732-15.263a10.512 10.512 0 002.579-2.718z"/></svg>
          </a>
          <a href="#" class="w-12 h-12 bg-accent text-text rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m5.521 17.621h-11.04V10.08h11.04v7.541zm-5.52-13.053a2.896 2.896 0 110-5.792 2.896 2.896 0 010 5.792z"/></svg>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Have More Questions?"
      subtitle="Our team is here to help. Don't hesitate to reach out!"
    />
</template>

<script setup>
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ContactForm from '@/components/forms/ContactForm.vue'
</script>
