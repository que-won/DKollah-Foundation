<template>
  <div>
    <!-- Hero Section -->
    <Hero
      title="Hope Today, Development Tomorrow"
      subtitle="Explore our community empowerment through education, health, and opportunity 2025"
      backgroundImage="https://res.cloudinary.com/enlxs7ct/image/upload/adorable-african-black-kids.jpg_avmj9i"
      primaryCTA="Read More"
      :showDonationBox="true"
    />

    <!-- Mission Section -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">DKollah Foundation, for Everyone</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Education Program Card -->
          <div class="border-2 border-gray-900 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/woman-teaching-kids-class_aaifua.jpg"
              alt="Education Program"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-semibold">Education Program</span>
              </p>
              <h3 class="text-xl font-bold mb-3">Many children in Liberia still lack access to quality education due to poverty...</h3>
              <a href="#" class="text-gray-900 font-semibold underline hover:no-underline">Read More</a>
            </div>
          </div>

          <!-- Community & Health Support Card -->
          <div class="border-2 border-gray-900 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/Community_Health_Support_zp3xon.jpg"
              alt="Community & Health Support"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-semibold">Community & Health Support</span>
                
              </p>
              <h3 class="text-xl font-bold mb-3">Communities face rising health challenges from poor sanitation, limited medical...</h3>
              <a href="#" class="text-gray-900 font-semibold underline hover:no-underline">Read More</a>
            </div>
          </div>

          <!-- Youth Empowerment Card -->
          <div class="border-2 border-gray-900 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg"
              alt="Youth Empowerment"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-semibold">Youth Empowerment</span>
              </p>
              <h3 class="text-xl font-bold mb-3">Unemployment and lack of vocational opportunities leave many young people without...</h3>
              <a href="#" class="text-gray-900 font-semibold underline hover:no-underline">Read More</a>
            </div>
          </div>

          <!-- Women & Children Empowerment Card -->
          <div class="border-2 border-gray-900 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/medium-shot-woman-recording-herself_hsenvr.jpg"
              alt="Women & Children Empowerment"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-semibold">Women & Children Empowerment</span>
              </p>
              <h3 class="text-xl font-bold mb-3">Women and children remain vulnerable to inequality, limited economic opportunities...</h3>
              <a href="#" class="text-gray-900 font-semibold underline hover:no-underline">Read More</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Impact Section -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <!-- Split Screen -->
        <div class="grid md:grid-cols-2 gap-12 items-center mb-16">
          <!-- Image -->
          <img
            src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg"
            alt="DKollah Foundation's work"
            class="rounded-lg shadow-lg w-full h-auto object-cover"
          />
          
          <!-- Content -->
          <div>
            <h2 class="section-title mb-6">OUR'S IMPACT</h2>
            <p class="text-lg text-gray-600 mb-6 leading-relaxed">
              DKollah Foundation works in more than 100 communities in Liberia to provide literacy and vocational training, scholarships, community health outreach, leadership and entrepreneurship development, and the protection of women, children, and other vulnerable groups.
            </p>
            <RouterLink to="/about" class="btn btn-primary">Explore What We Do</RouterLink>
          </div>
        </div>

        <!-- Impact Statistics -->
        <div class="mt-20 pt-16 border-t-4 border-gray-900">
          <h3 class="text-center text-2xl font-bold mb-12">OUR IMPACT ON DEVELOPMENT 2025</h3>
          
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <!-- Families Reached -->
            <div>
              <div class="mb-4 flex justify-center">
                <svg class="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM9 20H4v-2a6 6 0 0112 0v2H9z"></path>
                </svg>
              </div>
              <h4 class="text-4xl font-bold text-gray-900 mb-2">500</h4>
              <p class="text-gray-600 font-semibold">Families reached</p>
            </div>

            <!-- Communities -->
            <div>
              <div class="mb-4 flex justify-center">
                <svg class="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20H7m8-4v6m0-13v.01M7 20H4a1 1 0 01-1-1v-2a2 2 0 012-2h2.5"></path>
                </svg>
              </div>
              <h4 class="text-4xl font-bold text-gray-900 mb-2">92</h4>
              <p class="text-gray-600 font-semibold">Communities where we worked</p>
            </div>

            <!-- Emergencies Responded -->
            <div>
              <div class="mb-4 flex justify-center">
                <svg class="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h4 class="text-4xl font-bold text-gray-900 mb-2">113</h4>
              <p class="text-gray-600 font-semibold">Emergencies responded to</p>
            </div>

            <!-- Jobs Created -->
            <div>
              <div class="mb-4 flex justify-center">
                <svg class="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11 5.882V19.24a1.961 1.961 0 01-2.773 1.753L5.848 18.487a1.961 1.961 0 01-.773-1.753V5.882m6.908 0a2.959 2.959 0 006.837 0m6.908 0a2.959 2.959 0 016.837 0m-6.908 0L13 7.267m6.908 0l1.285-1.425"></path>
                </svg>
              </div>
              <h4 class="text-4xl font-bold text-gray-900 mb-2">122</h4>
              <p class="text-gray-600 font-semibold">Jobs created for youth</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Programs Section -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">Our Programs</h2>
          <p class="section-subtitle">Transforming lives through targeted interventions and sustainable solutions.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <ProgramCard
            title="Education Initiative"
            description="Providing scholarships and educational resources to underserved communities."
            image="https://images.unsplash.com/photo-1427504494785-cdcdfe45671?w=400&h=300&fit=crop"
          />
          <ProgramCard
            title="Healthcare Access"
            description="Mobile clinics and health awareness programs reaching remote areas."
            image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop"
          />
          <ProgramCard
            title="Women Empowerment"
            description="Skills training and microfinance support for women entrepreneurs."
            image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
          />
        </div>

        <div class="text-center">
          <RouterLink to="/programs" class="btn btn-secondary">View All Programs</RouterLink>
        </div>
      </div>
    </section>

    <!-- Success Stories -->
    <section class="py-20 bg-gray">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">Success Stories</h2>
          <p class="section-subtitle">Real stories from real people whose lives have been transformed.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="card p-8">
            <div class="flex items-center space-x-4 mb-4">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop"
                alt="Testimonial"
                class="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 class="font-poppins font-bold text-text">Amina Hassan</h4>
                <p class="text-sm text-gray-600">Education Beneficiary</p>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              "Thanks to DKollah's scholarship program, I was able to complete my secondary education and now I'm studying engineering at university. This opportunity changed my life."
            </p>
            <div class="flex text-yellow-400">
              <span v-for="i in 5" :key="i">★</span>
            </div>
          </div>

          <div class="card p-8">
            <div class="flex items-center space-x-4 mb-4">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop"
                alt="Testimonial"
                class="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 class="font-poppins font-bold text-text">Ibrahim Mohammed</h4>
                <p class="text-sm text-gray-600">Healthcare Program Beneficiary</p>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              "The mobile health clinic that visited our community detected my diabetes early. The free treatment and guidance have been lifesaving. Thank you DKollah."
            </p>
            <div class="flex text-yellow-400">
              <span v-for="i in 5" :key="i">★</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest News -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">Latest News</h2>
          <p class="section-subtitle">Stay updated with our recent activities and announcements.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <NewsCard
            image="https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=400&h=300&fit=crop"
            title="Community Health Fair Reaches 2,000 People"
            excerpt="Our latest health initiative brought essential medical services to underserved communities."
            category="Health"
            date="Jan 15, 2024"
          />
          <NewsCard
            image="https://images.unsplash.com/photo-1427504494785-cdcdfe45671?w=400&h=300&fit=crop"
            title="Scholarship Recipients Announced"
            excerpt="We're thrilled to announce our 2024 scholarship recipients from across the region."
            category="Education"
            date="Jan 10, 2024"
          />
          <NewsCard
            image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
            title="Women's Entrepreneurship Program Graduates"
            excerpt="50 women successfully completed our skills training and received startup funding."
            category="Empowerment"
            date="Jan 5, 2024"
          />
        </div>

        <div class="text-center">
          <RouterLink to="/news" class="btn btn-secondary">Read More Stories</RouterLink>
        </div>
      </div>
    </section>

    <!-- Partners -->
    <section class="py-20 bg-gray">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Our Partners</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          <div v-for="i in 6" :key="i" class="flex items-center justify-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div class="text-gray-400 font-semibold">Partner {{ i }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="py-20 bg-white">
      <div class="container-custom max-w-2xl">
        <div class="text-center mb-8">
          <h2 class="section-title">Stay Updated</h2>
          <p class="section-subtitle">Subscribe to our newsletter for updates on our programs and initiatives.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Make a Difference Today"
      subtitle="Your support helps us continue our mission to build hope and development in communities that need it most."
      primaryCTA="Donate Now"
      secondaryCTA="Learn More"
    />
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Hero from '@/components/sections/Hero.vue'
import Statistics from '@/components/sections/Statistics.vue'
import CTASection from '@/components/sections/CTASection.vue'
import ProgramCard from '@/components/cards/ProgramCard.vue'
import NewsCard from '@/components/cards/NewsCard.vue'
import NewsletterForm from '@/components/forms/NewsletterForm.vue'
</script>
