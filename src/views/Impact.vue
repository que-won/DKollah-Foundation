<template>
  <div>
    <!-- Breadcrumb -->
    <Breadcrumb :items="[{ label: 'Impact', to: undefined }]" />

    <!-- Hero -->
    <Hero
      title="Our Impact"
      subtitle="Measurable outcomes demonstrating our commitment to creating lasting change"
    />

    <!-- Key Metrics -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <Statistics
          :stats="[
            { number: '50K+', label: 'Lives Impacted', description: 'Direct beneficiaries of our programs' },
            { number: '25+', label: 'Active Programs', description: 'Across multiple regions' },
            { number: '$2M+', label: 'Funds Distributed', description: 'In sustainable projects' },
            { number: '1000+', label: 'Volunteers', description: 'Dedicated supporters' },
          ]"
        />
      </div>
    </section>

    <!-- Impact Stories -->
    <section class="py-20 bg-gray">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Stories of Change</h2>
        <div class="space-y-16">
          <div class="grid md:grid-cols-2 gap-8 items-center">
            <img
              src="https://images.unsplash.com/photo-1427504494785-cdcdfe45671?w=600&h=400&fit=crop"
              alt="Education Impact"
              loading="lazy"
              class="rounded-lg shadow-lg"
            />
            <div>
              <h3 class="font-poppins font-bold text-2xl mb-4 text-text">Education Transforming Lives</h3>
              <p class="text-gray-600 mb-4 leading-relaxed">
                Through our education initiative, over 5,000 students have received scholarships. Amina Hassan completed her secondary education and is now studying engineering at university - a dream that seemed impossible just years ago.
              </p>
              <p class="text-gray-600 leading-relaxed">
                Our scholarship program doesn't just provide financial support; we also offer mentoring, career guidance, and skill development to ensure students succeed both academically and professionally.
              </p>
            </div>
          </div>

          <div class="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 class="font-poppins font-bold text-2xl mb-4 text-text">Healthcare Reaching Remote Areas</h3>
              <p class="text-gray-600 mb-4 leading-relaxed">
                Our mobile health clinics have served over 30,000 people in remote communities. Early detection of diseases has led to preventive care, saving countless lives.
              </p>
              <p class="text-gray-600 leading-relaxed">
                We focus on health awareness, disease prevention, and providing essential medical services to those who have limited access to healthcare facilities.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop"
              alt="Healthcare Impact"
              loading="lazy"
              class="rounded-lg shadow-lg"
            />
          </div>

          <div class="grid md:grid-cols-2 gap-8 items-center">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
              alt="Women Empowerment"
              loading="lazy"
              class="rounded-lg shadow-lg"
            />
            <div>
              <h3 class="font-poppins font-bold text-2xl mb-4 text-text">Women Economic Empowerment</h3>
              <p class="text-gray-600 mb-4 leading-relaxed">
                Our women empowerment program has trained 2,000+ women in various skills and provided microfinance support. 70% of participants have started their own businesses or improved their livelihoods.
              </p>
              <p class="text-gray-600 leading-relaxed">
                We believe in gender equality and creating economic opportunities that enable women to achieve independence and contribute to their families and communities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="py-20 bg-white">
      <div class="container-custom max-w-3xl">
        <h2 class="section-title text-center mb-16">Our Journey</h2>
        <div class="space-y-8">
          <div class="flex gap-6">
            <div class="flex flex-col items-center">
              <div class="w-4 h-4 bg-primary rounded-full"></div>
              <div class="w-1 h-24 bg-primary"></div>
            </div>
            <div>
              <h4 class="font-poppins font-bold text-lg text-primary">2015</h4>
              <p class="text-gray-600">DKollah Foundation established with initial education program</p>
            </div>
          </div>

          <div class="flex gap-6">
            <div class="flex flex-col items-center">
              <div class="w-4 h-4 bg-secondary rounded-full"></div>
              <div class="w-1 h-24 bg-secondary"></div>
            </div>
            <div>
              <h4 class="font-poppins font-bold text-lg text-secondary">2017</h4>
              <p class="text-gray-600">Expanded to healthcare initiatives and community development</p>
            </div>
          </div>

          <div class="flex gap-6">
            <div class="flex flex-col items-center">
              <div class="w-4 h-4 bg-accent rounded-full"></div>
              <div class="w-1 h-24 bg-accent"></div>
            </div>
            <div>
              <h4 class="font-poppins font-bold text-lg text-accent">2019</h4>
              <p class="text-gray-600">Women empowerment program launched serving thousands</p>
            </div>
          </div>

          <div class="flex gap-6">
            <div class="flex flex-col items-center">
              <div class="w-4 h-4 bg-primary rounded-full"></div>
            </div>
            <div>
              <h4 class="font-poppins font-bold text-lg text-primary">2024</h4>
              <p class="text-gray-600">Scaled operations to reach 50,000+ lives with 25+ active programs</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Join Us in Creating Impact"
      subtitle="Your support helps us reach more communities and create lasting change."
    />
  </div>
</template>

<script setup>
import Hero from '@/components/sections/Hero.vue'
import Statistics from '@/components/sections/Statistics.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
</script>
