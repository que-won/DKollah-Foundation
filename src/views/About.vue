<template>
  <div>
    <!-- Breadcrumb -->
    <Breadcrumb :items="[{ label: 'About Us', to: undefined }]" />

    <!-- Hero -->
    <Hero
      title="About DKollah Foundation"
      subtitle="Dedicated to Hope, Development, and Sustainable Change"
    />

    <!-- Our Story -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto">
          <h2 class="section-title mb-8">Our Story</h2>
          <div class="space-y-6 text-gray-600 leading-relaxed">
            <p>
              DKollah Foundation was established with a simple yet powerful vision: to create sustainable development opportunities for underserved communities. What started as a small grassroots initiative has grown into a comprehensive organization working across multiple regions.
            </p>
            <p>
              Our name, "DKollah," reflects our commitment to hope and development. We believe that every individual, regardless of their background, deserves the opportunity to reach their full potential.
            </p>
            <p>
              Today, we work tirelessly through education initiatives, healthcare programs, women empowerment projects, and community development efforts. Our multidisciplinary approach ensures that we address the root causes of poverty and create lasting impact.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Values -->
    <section class="py-20 bg-gray">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Our Core Values</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-8 text-center">
            <div class="text-4xl text-primary mb-4">💡</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Innovation</h3>
            <p class="text-gray-600">We continuously seek creative solutions to complex development challenges.</p>
          </div>
          <div class="card p-8 text-center">
            <div class="text-4xl text-secondary mb-4">🤝</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Integrity</h3>
            <p class="text-gray-600">Transparency and accountability guide all our operations and partnerships.</p>
          </div>
          <div class="card p-8 text-center">
            <div class="text-4xl text-accent mb-4">❤️</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Compassion</h3>
            <p class="text-gray-600">We approach our work with empathy and genuine care for those we serve.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Highlight -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Leadership Team</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="i in 3" :key="i" class="card text-center overflow-hidden">
            <img
              :src="`https://images.unsplash.com/photo-${150707003211169}-0a1dd7228f2d?w=400&h=400&fit=crop`"
              alt="Team Member"
              loading="lazy"
              class="w-full h-64 object-cover"
            />
            <div class="p-6">
              <h3 class="font-poppins font-bold text-lg mb-2">Team Member {{ i }}</h3>
              <p class="text-primary font-semibold mb-3">Leadership Role</p>
              <p class="text-gray-600 text-sm">Dedicated professional with years of experience in development work.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Support Our Mission"
      subtitle="Your support enables us to continue creating hope and development in communities that need it most."
    />
  </div>
</template>

<script setup>
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
</script>
