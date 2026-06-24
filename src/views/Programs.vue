<template>
  <div>
    <!-- Breadcrumb -->
    <Breadcrumb :items="[{ label: 'Programs', to: undefined }]" />

    <!-- Hero -->
    <Hero
      title="Our Programs"
      subtitle="Comprehensive initiatives creating sustainable impact and lasting change"
    />

    <!-- Programs Grid -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ProgramCard
            title="Education Initiative"
            description="Providing scholarships, school supplies, and educational resources to students from underprivileged backgrounds. We focus on ensuring quality education for all."
            image="https://images.unsplash.com/photo-1427504494785-cdcdfe45671?w=600&h=400&fit=crop"
          />
          <ProgramCard
            title="Healthcare Access"
            description="Mobile clinics, health awareness campaigns, and preventive health services reaching remote areas. We provide essential medical support and health education."
            image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop"
          />
          <ProgramCard
            title="Women Empowerment"
            description="Skills training, entrepreneurship programs, and microfinance support empowering women to achieve economic independence and social equality."
            image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
          />
          <ProgramCard
            title="Community Development"
            description="Infrastructure projects, livelihood programs, and community-led initiatives building sustainable development and improving quality of life."
            image="https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=600&h=400&fit=crop"
          />
          <ProgramCard
            title="Environmental Conservation"
            description="Tree planting initiatives, water resource management, and sustainable agriculture programs protecting our environment for future generations."
            image="https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?w=600&h=400&fit=crop"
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
    <section class="py-20 bg-gray">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">How We Work</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-5xl font-poppins font-bold text-primary mb-4">1</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Assessment</h3>
            <p class="text-gray-600">We carefully assess community needs and priorities before starting any initiative.</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-poppins font-bold text-primary mb-4">2</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Design</h3>
            <p class="text-gray-600">Programs are designed with community participation to ensure cultural relevance and sustainability.</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-poppins font-bold text-primary mb-4">3</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Implementation</h3>
            <p class="text-gray-600">We execute programs with dedicated teams and strong community involvement.</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-poppins font-bold text-primary mb-4">4</div>
            <h3 class="font-poppins font-bold text-lg mb-3">Monitoring</h3>
            <p class="text-gray-600">Continuous evaluation ensures we achieve our goals and create sustainable impact.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Become Part of Our Programs"
      subtitle="Whether as a volunteer, donor, or partner, your involvement can make a real difference."
    />
  </div>
</template>

<script setup>
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ProgramCard from '@/components/cards/ProgramCard.vue'
</script>
