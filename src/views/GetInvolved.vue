<template>
  <div>
    <!-- Breadcrumb -->
    <Breadcrumb :items="[{ label: 'Get Involved', to: undefined }]" />

    <!-- Hero -->
    <Hero
      title="Get Involved"
      subtitle="Join us in creating sustainable change - there are many ways to contribute"
    />

    <!-- Ways to Get Involved -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div class="card p-8">
            <div class="text-5xl mb-4">❤️</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Donate</h3>
            <p class="text-gray-600 mb-4">Make a financial contribution to support our programs. Every amount, no matter how small, makes a real difference.</p>
            <RouterLink to="/donate" class="link-underline text-primary font-semibold">Learn More →</RouterLink>
          </div>

          <div class="card p-8">
            <div class="text-5xl mb-4">🤝</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Volunteer</h3>
            <p class="text-gray-600 mb-4">Contribute your time, skills, and expertise. We have volunteer opportunities in various areas including healthcare, education, and community work.</p>
            <a href="#" class="link-underline text-primary font-semibold">Join Our Team →</a>
          </div>

          <div class="card p-8">
            <div class="text-5xl mb-4">🎓</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Mentor</h3>
            <p class="text-gray-600 mb-4">Share your knowledge and experience with young people in our mentorship programs. Make a lasting impact through guidance and support.</p>
            <a href="#" class="link-underline text-primary font-semibold">Become a Mentor →</a>
          </div>

          <div class="card p-8">
            <div class="text-5xl mb-4">🤲</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Partner With Us</h3>
            <p class="text-gray-600 mb-4">Organizations and businesses can partner with us to amplify impact. Let's explore collaboration opportunities.</p>
            <a href="#" class="link-underline text-primary font-semibold">Explore Partnerships →</a>
          </div>

          <div class="card p-8">
            <div class="text-5xl mb-4">📢</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Advocate</h3>
            <p class="text-gray-600 mb-4">Spread awareness about our mission and programs. Share our story with your networks and help us reach more people.</p>
            <a href="#" class="link-underline text-primary font-semibold">Share Our Mission →</a>
          </div>

          <div class="card p-8">
            <div class="text-5xl mb-4">💼</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Work With Us</h3>
            <p class="text-gray-600 mb-4">Join our team as a full-time or part-time staff member. We're always looking for passionate individuals to join our mission.</p>
            <a href="#" class="link-underline text-primary font-semibold">View Jobs →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Volunteer Form -->
    <section class="py-20 bg-gray">
      <div class="container-custom max-w-2xl">
        <h2 class="section-title text-center mb-4">Volunteer Application</h2>
        <p class="section-subtitle text-center mb-8">Interested in volunteering? Fill out the form below and we'll get back to you soon.</p>
        <ContactForm />
      </div>
    </section>

    <!-- Success Stories -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Our Community Heroes</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-8 text-center">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
              alt="Volunteer"
              class="w-24 h-24 rounded-full object-cover mx-auto mb-4"
            />
            <h3 class="font-poppins font-bold text-lg mb-2">Sarah Johnson</h3>
            <p class="text-primary font-semibold mb-3">Education Mentor</p>
            <p class="text-gray-600 text-sm">
              "Volunteering with DKollah has been incredibly rewarding. Seeing the impact we make in students' lives motivates me every day."
            </p>
          </div>

          <div class="card p-8 text-center">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
              alt="Volunteer"
              class="w-24 h-24 rounded-full object-cover mx-auto mb-4"
            />
            <h3 class="font-poppins font-bold text-lg mb-2">Dr. Michael Chen</h3>
            <p class="text-primary font-semibold mb-3">Healthcare Volunteer</p>
            <p class="text-gray-600 text-sm">
              "My medical skills are put to good use here. The mobile clinics reach communities that desperately need healthcare services."
            </p>
          </div>

          <div class="card p-8 text-center">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
              alt="Volunteer"
              class="w-24 h-24 rounded-full object-cover mx-auto mb-4"
            />
            <h3 class="font-poppins font-bold text-lg mb-2">Amara Okafor</h3>
            <p class="text-primary font-semibold mb-3">Community Organizer</p>
            <p class="text-gray-600 text-sm">
              "Being part of this team has shown me that collective action truly creates meaningful change in communities."
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Make Your Impact Today"
      subtitle="Join thousands of supporters working towards sustainable development and hope."
    />
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ContactForm from '@/components/forms/ContactForm.vue'
</script>
