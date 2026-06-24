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
   <section class="py-24 bg-white mb-0 pb-0">
  <div class="container-custom">

    <!-- Split Screen -->
    <div class="grid lg:grid-cols-2 gap-16 items-center mb-24">

      <!-- Image -->
      <div class="relative">
        <img
          src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg"
          alt="DKollah Foundation's work"
          class="w-full rounded-3xl shadow-2xl object-cover"
        />

        <!-- Floating Card -->
        <!-- <div
          class="absolute bottom-6 left-6 bg-white rounded-2xl shadow-xl px-6 py-5 max-w-xs"
        >
          <p class="uppercase text-xs tracking-widest text-red-600 font-semibold">
            Active Programs
          </p>

          <h4 class="mt-2 text-xl font-bold text-gray-900">
            Operating in 14 Communities
          </h4>
        </div> -->
      </div>

      <!-- Content -->
      <div>
       
        <h2
          class="mt-0 pt-0 mb-18 text-5xl lg:text-6xl font-extrabold leading-tight text-blue-900">
          OUR'S IMPACT
        </h2>

        <p class="mt-10 mb-6 text-lg leading-8 text-gray-600">
          DKollah Foundation works in communities across Liberia providing
          literacy and vocational training, scholarships, healthcare outreach,
          leadership development, entrepreneurship support, and protection for
          women, children, and vulnerable populations.
        </p>

        <div class="mt-8">
          <RouterLink
            to="/about"
            class="inline-flex items-center bg-blue-900 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition"          >
            Explore What We Do
          </RouterLink>
        </div>
      </div>

    </div>

  </div>
</section>

<!-- Statistics - Full Width -->
<section class="bg-[#34c0f7] overflow-hidden mt-0 pt-0">
  <div class="grid grid-cols-2 lg:grid-cols-4">

    <!-- Stat 1 -->
    <div 
      @click="toggleFlip(0)"
      class="text-center px-6 py-16 border-white/10 lg:border-r cursor-pointer hover:bg-blue-600 transition-all duration-300 h-full relative"
      :style="{ perspective: '1000px' }"
    >
      <div :style="{ 
        transformStyle: 'preserve-3d',
        transform: flipped[0] ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.6s'
      }">
        <!-- Front side -->
        <div v-show="!flipped[0]" style="backfaceVisibility: hidden">
          <h3 class="text-5xl lg:text-6xl font-extrabold text-white">
            500+
          </h3>
          <div class="w-14 h-1 bg-orange-400 mx-auto my-5 rounded-full"></div>
          <p class="text-blue-100 font-medium">
            Families Reached
          </p>
        </div>

        <!-- Back side -->
        <div v-show="flipped[0]" style="backfaceVisibility: hidden; transform: rotateY(180deg)">
          <p class="text-white font-medium text-sm leading-relaxed">
            Over 500 families have directly benefited from our education, healthcare, and livelihood programs across multiple communities.
          </p>
        </div>
      </div>
    </div>

    <!-- Stat 2 -->
    <div 
      @click="toggleFlip(1)"
      class="text-center px-6 py-16 border-white/10 lg:border-r cursor-pointer hover:bg-blue-600 transition-all duration-300 h-full relative"
      :style="{ perspective: '1000px' }"
    >
      <div :style="{ 
        transformStyle: 'preserve-3d',
        transform: flipped[1] ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.6s'
      }">
        <!-- Front side -->
        <div v-show="!flipped[1]" style="backfaceVisibility: hidden">
          <h3 class="text-5xl lg:text-6xl font-extrabold text-white">
            92
          </h3>
          <div class="w-14 h-1 bg-orange-400 mx-auto my-5 rounded-full"></div>
          <p class="text-blue-100 font-medium">
            Communities Served
          </p>
        </div>

        <!-- Back side -->
        <div v-show="flipped[1]" style="backfaceVisibility: hidden; transform: rotateY(180deg)">
          <p class="text-white font-medium text-sm leading-relaxed">
            Our programs operate in 92 communities across Liberia, bringing sustainable development and empowerment to underserved regions.
          </p>
        </div>
      </div>
    </div>

    <!-- Stat 3 -->
    <div 
      @click="toggleFlip(2)"
      class="text-center px-6 py-16 border-white/10 lg:border-r cursor-pointer hover:bg-blue-600 transition-all duration-300 h-full relative"
      :style="{ perspective: '1000px' }"
    >
      <div :style="{ 
        transformStyle: 'preserve-3d',
        transform: flipped[2] ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.6s'
      }">
        <!-- Front side -->
        <div v-show="!flipped[2]" style="backfaceVisibility: hidden">
          <h3 class="text-5xl lg:text-6xl font-extrabold text-white">
            113
          </h3>
          <div class="w-14 h-1 bg-orange-400 mx-auto my-5 rounded-full"></div>
          <p class="text-blue-100 font-medium">
            Emergencies Responded
          </p>
        </div>

        <!-- Back side -->
        <div v-show="flipped[2]" style="backfaceVisibility: hidden; transform: rotateY(180deg)">
          <p class="text-white font-medium text-sm leading-relaxed">
            We've mobilized rapid emergency response to over 113 crisis situations including health outbreaks, food shortages, and natural disasters.
          </p>
        </div>
      </div>
    </div>

    <!-- Stat 4 -->
    <div 
      @click="toggleFlip(3)"
      class="text-center px-6 py-16 cursor-pointer hover:bg-blue-600 transition-all duration-300 h-full relative"
      :style="{ perspective: '1000px' }"
    >
      <div :style="{ 
        transformStyle: 'preserve-3d',
        transform: flipped[3] ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.6s'
      }">
        <!-- Front side -->
        <div v-show="!flipped[3]" style="backfaceVisibility: hidden">
          <h3 class="text-5xl lg:text-6xl font-extrabold text-white">
            122+
          </h3>
          <div class="w-14 h-1 bg-orange-400 mx-auto my-5 rounded-full"></div>
          <p class="text-blue-100 font-medium">
            Youth Jobs Created
          </p>
        </div>

        <!-- Back side -->
        <div v-show="flipped[3]" style="backfaceVisibility: hidden; transform: rotateY(180deg)">
          <p class="text-white font-medium text-sm leading-relaxed">
            Through vocational training and entrepreneurship programs, we've enabled 122+ young people to secure meaningful employment and create their own businesses.
          </p>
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
import { onMounted, ref, watch } from 'vue'
import { useCounterAnimation } from '@/composables/useAnimation'
import Hero from '@/components/sections/Hero.vue'
import Statistics from '@/components/sections/Statistics.vue'
import CTASection from '@/components/sections/CTASection.vue'
import ProgramCard from '@/components/cards/ProgramCard.vue'
import NewsCard from '@/components/cards/NewsCard.vue'
import NewsletterForm from '@/components/forms/NewsletterForm.vue'

const statsSection = ref(null)
const flipped = ref([false, false, false, false])

const toggleFlip = (index) => {
  flipped.value[index] = !flipped.value[index]
}

onMounted(() => {
  if (!statsSection.value) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters()
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.2 },
  )

  observer.observe(statsSection.value)
})

const animateCounters = () => {
  const counters = document.querySelectorAll('[data-counter]')

  counters.forEach((counter) => {
    const target = counter.getAttribute('data-counter')
    const { currentValue, startCount } = useCounterAnimation(target, 2500)

    const unwatch = watch(currentValue, (newVal) => {
      // Get the original text to extract the suffix (like +, k, M)
      const originalText = counter.textContent
      const suffix = originalText.replace(/\d/g, '')
      counter.textContent = newVal + suffix
    })

    startCount()

    setTimeout(() => {
      unwatch()
    }, 2500)
  })
}
</script>
