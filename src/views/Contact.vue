<template>
  <div>
    <!-- Breadcrumb -->
    <Breadcrumb :items="[{ label: 'Contact', to: undefined }]" />

    <!-- Hero -->
    <Hero
      title="Get in Touch"
      subtitle="We'd love to hear from you. Contact us with any questions or inquiries."
    />

    <!-- Contact Information -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="card p-8 text-center">
            <div class="text-5xl mb-4">📍</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Address</h3>
            <p class="text-gray-600">
              123 Hope Street<br />
              Development City, DC 12345<br />
              Country
            </p>
          </div>

          <div class="card p-8 text-center">
            <div class="text-5xl mb-4">📞</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Phone</h3>
            <p class="text-gray-600">
              <a href="tel:+1234567890" class="hover:text-primary transition-colors">+1 (234) 567-890</a><br />
              <a href="tel:+0987654321" class="hover:text-primary transition-colors">+0 (987) 654-321</a>
            </p>
          </div>

          <div class="card p-8 text-center">
            <div class="text-5xl mb-4">✉️</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Email</h3>
            <p class="text-gray-600">
              <a href="mailto:info@dkollah.org" class="hover:text-primary transition-colors">info@dkollah.org</a><br />
              <a href="mailto:support@dkollah.org" class="hover:text-primary transition-colors">support@dkollah.org</a>
            </p>
          </div>
        </div>

        <!-- Office Hours -->
        <div class="max-w-2xl mx-auto card p-8 text-center mb-8">
          <h3 class="font-poppins font-bold text-lg mb-6">Office Hours</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p class="font-semibold text-text">Monday - Friday</p>
              <p class="text-gray-600">9:00 AM - 6:00 PM</p>
            </div>
            <div>
              <p class="font-semibold text-text">Saturday</p>
              <p class="text-gray-600">10:00 AM - 2:00 PM</p>
            </div>
            <div>
              <p class="font-semibold text-text">Sunday</p>
              <p class="text-gray-600">Closed</p>
            </div>
            <div>
              <p class="font-semibold text-text">Holidays</p>
              <p class="text-gray-600">Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form -->
    <section class="py-20 bg-gray">
      <div class="container-custom max-w-2xl">
        <h2 class="section-title text-center mb-4">Send us a Message</h2>
        <p class="section-subtitle text-center mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>
        <ContactForm />
      </div>
    </section>

    <!-- Google Map Embed -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <h2 class="section-title text-center mb-12">Find Us</h2>
        <div class="w-full h-96 bg-gray rounded-lg overflow-hidden shadow-lg">
          <iframe
            class="w-full h-full border-0"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1523406124126!2d-74.00589542345948!3d40.71286713141066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a31d67e7c4d%3A0x3e3b4f0c8e8e8e8e!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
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
  </div>
</template>

<script setup>
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ContactForm from '@/components/forms/ContactForm.vue'
</script>
