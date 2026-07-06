<template>
  <div>
    <!-- Hero Section -->
    <Hero
      :slides="heroSlides"
      primaryCTA="Read More"
      :showDonationBox="true"
    />

    <!-- Mission Section -->
    <section class="home-section home-section-light py-20">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title"><span
              class="text-[15px] bg-[#f3f4f6] border-[#34c0f7] rounded-full px-4 py-2">DKollah Foundation for Hope &
              Development</span> <br> For Everyone</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Education Program Card -->
          <div class="border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/woman-teaching-kids-class_aaifua.jpg"
              alt="Education Program" class="w-full h-48 object-cover" />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-bold text-blue-900">Education & Capacity Building</span>
              </p>
              <h3 class="text-xl font-simibold mb-3">Many children in Liberia still lack access to quality education due to
                poverty...</h3>
              <RouterLink :to="{ name: 'ProgramDetail', params: { slug: 'Education & Capacity Building' } }" class="text-[#34c0f7] font-semibold underline hover:no-underline">Read More</RouterLink>
            </div>
          </div>

          <!-- Community & Health Support Card -->
          <div class="border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/Community_Health_Support_zp3xon.jpg"
              alt="Community & Health Support" class="w-full h-48 object-cover" />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-bold text-blue-900">Health Promotion</span>

              </p>
              <h3 class="text-xl font-simibold mb-3">Communities face rising health challenges from poor sanitation, limited
                medical...</h3>
              <RouterLink :to="{ name: 'ProgramDetail', params: { slug: 'Health Promotion' } }" class="text-[#34c0f7] font-semibold underline hover:no-underline">Read More</RouterLink>
            </div>
          </div>

          <!-- Youth Empowerment Card -->
          <div class="border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg"
              alt="Youth Empowerment" class="w-full h-48 object-cover" />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-bold text-blue-900">Youth Empowerment & Skills Development</span>
              </p>
              <h3 class="text-xl font-simibold mb-3">Unemployment and lack of vocational opportunities leave many young
                people without...</h3>
              <RouterLink :to="{ name: 'ProgramDetail', params: { slug: 'Youth Empowerment and Skills Development' } }" class="text-[#34c0f7] font-semibold underline hover:no-underline">Read More</RouterLink>
            </div>
          </div>

          <!-- Women & Children Empowerment Card -->
          <div class="border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/medium-shot-woman-recording-herself_hsenvr.jpg"
              alt="Women & Children Empowerment" class="w-full h-48 object-cover" />
            <div class="p-6 bg-white">
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-bold text-blue-900">Women & Girls Empowerment</span>
              </p>
              <h3 class="text-xl font-simibold mb-3">Women and children remain vulnerable to inequality, limited economic
                opportunities...</h3>
              <RouterLink :to="{ name: 'ProgramDetail', params: { slug: 'Women & Girls Empowerment' } }" class="text-[#34c0f7] font-semibold underline hover:no-underline">Read More</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Our Impact Section -->
    <section class="home-section home-section-bluewash py-24 mb-0 pb-0">
      <div class="container-custom">
        <!-- Split Screen -->
        <div class="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <!-- Image -->
          <div class="relative">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Impact-Education_u2m5py.png"
              alt="DKollah Foundation's work" class="w-full rounded-3xl shadow-2xl object-cover" />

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
            <h2 class="mt-0 pt-0 mb-18 text-5xl lg:text-6xl font-extrabold leading-tight text-blue-900">
              OUR IMPACT
            </h2>

            <p class="mt-10 mb-6 text-lg leading-8 text-gray-600">
              DKollah Foundation works in communities across Liberia providing
              literacy and vocational training, scholarships, healthcare outreach,
              leadership development, entrepreneurship support, and protection for
              women, children, and vulnerable populations.
            </p>

            <div class="mt-8">
              <RouterLink to="/about"
               class="inline-flex items-center bg-blue-900 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition">
                Explore What We Do
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics - Full Width -->
    <section class="relative bg-[#34c0f7] overflow-hidden mt-0 pt-0">
      <!-- <div class="absolute inset-x-0 top-0 h-2 bg-blue-900"></div>
  <div class="absolute inset-x-0 bottom-0 h-2 bg-red-600"></div> -->
      <div class="grid grid-cols-2 lg:grid-cols-4">
        <!-- Stat 1 -->
        <div @click="toggleFlip(0)"
          class="text-center px-6 py-16 border-white/10 lg:border-r cursor-pointer hover:bg-blue-900 transition-all duration-300 h-full relative":style="{ perspective: '1000px' }">
          <div :style="{
            transformStyle: 'preserve-3d',
            transform: flipped[0] ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.6s'
          }">
            <!-- Front side -->
            <div v-show="!flipped[0]" style="backfaceVisibility: hidden">
              <div class="mb-4 flex justify-center">
                <i class="fas fa-users" style="font-size: 2.5rem; color: #f97316;"></i>
              </div>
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
                Over 500 families have directly benefited from our education, healthcare, and livelihood programs across
                multiple communities.
              </p>
            </div>
          </div>
        </div>

        <!-- Stat 2 -->
        <div @click="toggleFlip(1)"
          class="text-center px-6 py-16 border-white/10 lg:border-r cursor-pointer hover:bg-blue-900 transition-all duration-300 h-full relative":style="{ perspective: '1000px' }">
          <div :style="{
            transformStyle: 'preserve-3d',
            transform: flipped[1] ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.6s'
          }">
            <!-- Front side -->
            <div v-show="!flipped[1]" style="backfaceVisibility: hidden">
              <div class="mb-4 flex justify-center">
                <i class="fas fa-globe" style="font-size: 2.5rem; color: #f97316;"></i>
              </div>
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
                Our programs operate in 92 communities across Liberia, bringing sustainable development and empowerment
                to underserved regions.
              </p>
            </div>
          </div>
        </div>

        <!-- Stat 3 -->
        <div @click="toggleFlip(2)"
          class="text-center px-6 py-16 border-white/10 lg:border-r cursor-pointer hover:bg-blue-900 transition-all duration-300 h-full relative":style="{ perspective: '1000px' }">
          <div :style="{
            transformStyle: 'preserve-3d',
            transform: flipped[2] ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.6s'
          }">
            <!-- Front side -->
            <div v-show="!flipped[2]" style="backfaceVisibility: hidden">
              <div class="mb-4 flex justify-center">
                <i class="fas fa-heart" style="font-size: 2.5rem; color: #f97316;"></i>
              </div>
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
                We've mobilized rapid emergency response to over 113 crisis situations including health outbreaks, food
                shortages, and natural disasters.
              </p>
            </div>
          </div>
        </div>

        <!-- Stat 4 -->
        <div @click="toggleFlip(3)"
          class="text-center px-6 py-16 cursor-pointer hover:bg-blue-900 transition-all duration-300 h-full relative"
          :style="{ perspective: '1000px' }">
          <div :style="{
            transformStyle: 'preserve-3d',
            transform: flipped[3] ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.6s'
          }">
            <!-- Front side -->
            <div v-show="!flipped[3]" style="backfaceVisibility: hidden">
              <div class="mb-4 flex justify-center">
                <i class="fas fa-briefcase" style="font-size: 2.5rem; color: #f97316;"></i>
              </div>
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
                Through vocational training and entrepreneurship programs, we've enabled 122+ young people to secure
                meaningful employment and create their own businesses.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Get Involved Section -->
    <section class="home-section home-section-cyanwash py-20">
      <div class="container-custom">
        <div class="mb-16">
          <h2 class="text-4xl md:text-5xl font-extrabold text-gray-900 uppercase tracking-wider">Get Involved</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Card 1: Home Provision -->
          <div class="bg-white border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg"
              alt="Home Provision" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 uppercase">Home Provision</h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Many families across Liberia struggle with unsafe living conditions and displacement. DKOLLAH Foundation
                provides secure housing and essential support to help them rebuild their lives with dignity and hope.
              </p>
              <a href="#" class="text-[#34c0f7] font-semibold hover:underline">READ MORE</a>
            </div>
          </div>

          <!-- Card 2: Skill Training Program -->
          <div class="bg-white border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/woman-teaching-kids-class_aaifua.jpg"
              alt="Skill Training Program" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 uppercase">Skill Training Program</h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Youth and women in underserved communities face limited job opportunities. Our training programs equip
                them with practical skills in entrepreneurship, technology, and craftsmanship empowering self-reliance
                and sustainable livelihoods.
              </p>
              <a href="#" class="text-[#34c0f7] font-semibold hover:underline">READ MORE</a>
            </div>
          </div>

          <!-- Card 3: Scholarship for Kids -->
          <div class="bg-white border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/Community_Health_Support_zp3xon.jpg"
              alt="Scholarship for Kids" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 uppercase">Scholarship for Kids</h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Thousands of Liberian children are unable to attend school due to poverty. Through our scholarship
                initiative, we open doors to education, nurturing future leaders and breaking the cycle of hardship.
              </p>
              <a href="#" class="text-[#34c0f7] font-semibold hover:underline">READ MORE</a>
            </div>
          </div>

          <!-- Card 4: Health & Sanitation -->
          <div class="bg-white border-2 border-[#34c0f7] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/medium-shot-woman-recording-herself_hsenvr.jpg"
              alt="Health & Sanitation" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 uppercase">Health & Sanitation</h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Many communities across Liberia face challenges with access to clean water, proper hygiene, and
                healthcare. We work to improve public health through awareness campaigns, sanitation projects, and
                medical outreach.
              </p>
              <a href="#" class="text-[#34c0f7] font-semibold hover:underline">READ MORE</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How We Empower Section -->
    <section class="home-section home-section-white py-20">
      <div class="container-custom">
        <h2 class="text-2xl md:text-2xl font-extrabold text-gray-950 uppercase tracking-wider mb-8">How We Empower The
          Communities</h2>

        <div class="grid lg:grid-cols-2 gap-0 items-stretch">
          <!-- Image -->
          <div>
            <img
              src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/woman-teaching-kids-class_aaifua.jpg"
              alt="Education Program" class="h-full min-h-[360px] w-full object-cover" />
          </div>

          <!-- Tabs and Content -->
          <div class="m-0 flex min-h-[360px] flex-col bg-[#12aee3] p-0">
            <!-- Tab Navigation -->
            <div class="grid grid-cols-4 gap-0 border-b border-white/40">
              <button @click="activeTab = 'education'" :class="[
                'min-h-12 border-r border-gray-300 px-2 text-center text-sm font-extrabold uppercase transition-all md:text-base',
                activeTab === 'education'
                  ? 'bg-[#12aee3] text-white'
                  : 'bg-white text-gray-950 hover:bg-gray-50'
              ]">
                Education
              </button>
              <button @click="activeTab = 'health'" :class="[
                'min-h-12 border-r border-gray-300 px-2 text-center text-sm font-extrabold uppercase transition-all md:text-base',
                activeTab === 'health'
                  ? 'bg-[#12aee3] text-white'
                  : 'bg-white text-gray-950 hover:bg-gray-50'
              ]">
                Health
              </button>
              <button @click="activeTab = 'protection'" :class="[
                'min-h-12 border-r border-gray-300 px-2 text-center text-sm font-extrabold uppercase transition-all md:text-base',
                activeTab === 'protection'
                  ? 'bg-[#12aee3] text-white'
                  : 'bg-white text-gray-950 hover:bg-gray-50'
              ]">
                Protection
              </button>
              <button @click="activeTab = 'job'" :class="[
                'min-h-12 px-2 text-center text-sm font-extrabold uppercase transition-all md:text-base',
                activeTab === 'job'
                  ? 'bg-[#12aee3] text-white'
                  : 'bg-white text-gray-950 hover:bg-gray-50'
              ]">
                Job
              </button>
            </div>

            <!-- Tab Content -->
            <div class="flex flex-1 flex-col justify-center bg-[#12aee3] p-8 text-white">
              <!-- Education Tab -->
              <div v-show="activeTab === 'education'">
                <h3 class="mb-10 text-2xl font-extrabold uppercase">Education</h3>
                <p class="mb-10 text-base leading-7 md:text-lg">
                  We provide scholarships and literacy programs that give children, youth and women the chance to learn,
                  grow, and lead.
                </p>
                <a href="#" class="flex items-center gap-2 text-base font-medium uppercase text-white hover:underline">
                  LEARN MORE <span>&gt;</span>
                </a>
              </div>

              <!-- Health Tab -->
              <div v-show="activeTab === 'health'">
                <h3 class="mb-10 text-2xl font-extrabold uppercase">Health</h3>
                <p class="mb-10 text-base leading-7 md:text-lg">
                  We bring comprehensive healthcare services to underserved communities, including preventive care,
                  medical treatment, and health education programs.
                </p>
                <a href="#" class="flex items-center gap-2 text-base font-medium uppercase text-white hover:underline">
                  LEARN MORE <span>&gt;</span>
                </a>
              </div>

              <!-- Protection Tab -->
              <div v-show="activeTab === 'protection'">
                <h3 class="mb-10 text-2xl font-extrabold uppercase">Protection</h3>
                <p class="mb-10 text-base leading-7 md:text-lg">
                  We protect vulnerable populations including women, children, and minorities through advocacy, legal
                  support, and community awareness initiatives.
                </p>
                <a href="#" class="flex items-center gap-2 text-base font-medium uppercase text-white hover:underline">
                  LEARN MORE <span>&gt;</span>
                </a>
              </div>

              <!-- Job Tab -->
              <div v-show="activeTab === 'job'">
                <h3 class="mb-10 text-2xl font-extrabold uppercase">Job</h3>
                <p class="mb-10 text-base leading-7 md:text-lg">
                  We create employment opportunities through vocational training, entrepreneurship programs, and job
                  placement assistance for youth and marginalized groups.
                </p>
                <a href="#" class="flex items-center gap-2 text-base font-medium uppercase text-white hover:underline">
                  LEARN MORE <span>&gt;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimony -->
    <section class="home-section home-section-soft py-20">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">Testimony</h2>
          <p class="section-subtitle">Real stories from real people whose lives have been transformed.</p>
        </div>

        <div class="mx-auto max-w-4xl overflow-hidden" @touchstart="handleTestimonyTouchStart"
          @touchend="handleTestimonyTouchEnd">
          <div class="flex transition-transform duration-700 ease-in-out"
            :style="{ transform: `translateX(-${activeTestimonial * 100}%)` }">
            <article v-for="testimonial in testimonials" :key="testimonial.name" class="w-full flex-shrink-0 px-2">
              <div class="card p-8 md:p-10">
                <div class="mb-6 flex items-center space-x-4">
                  <img :src="testimonial.image" :alt="testimonial.name" class="h-16 w-16 rounded-full object-cover" />
                  <div>
                    <h4 class="font-poppins font-bold text-text">{{ testimonial.name }}</h4>
                    <p class="text-sm text-gray-600">{{ testimonial.role }}</p>
                  </div>
                </div>
                <p class="text-lg leading-8 text-gray-600">
                  "{{ testimonial.quote }}"
                </p>
                <div class="mt-5 flex text-yellow-400">
                  <span v-for="i in 5" :key="i">&#9733;</span>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div class="mt-8 flex justify-center gap-3">
          <button v-for="(_, index) in testimonials" :key="index" type="button"
            class="h-3 w-3 rounded-full transition-colors"
            :class="activeTestimonial === index ? 'bg-blue-900' : 'bg-gray-300 hover:bg-gray-400'"
            :aria-label="`Show testimony ${index + 1}`" @click="goToTestimonial(index)"></button>
        </div>
      </div>
    </section>

    <!-- Latest News -->
    <section class="home-section home-section-light py-20">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">Latest News</h2>
          <p class="section-subtitle">Stay updated with our recent activities and announcements.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <NewsCard image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/download_xqrtge.png"
            title="Community Development far reaches."
            excerpt="Our latest health initiative brought essential medical services to underserved communities."
            category="Health" date="Jan 15, 2024" />
          <NewsCard image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/medium-shot-woman-recording-herself_xryr9v.jpg"
            title="Scholarship Recipients Announced"
            excerpt="We're thrilled to announce our 2024 scholarship recipients from across the region."
            category="Education" date="Jan 10, 2024" />
          <NewsCard image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Scholarship_l2iwn1.png"
            title="Women's Entrepreneurship Program Graduates"
            excerpt="50 women successfully completed our skills training and received startup funding."
            category="Empowerment" date="Jan 5, 2024" />
        </div>

        <div class="text-center">
          <RouterLink to="/news" class="btn btn-secondary">Read More Stories</RouterLink>
        </div>
      </div>
    </section>

    <!-- Partners -->
    <section class="py-20 bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title text-center mb-16">Our Partners</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          <div v-for="i in 6" :key="i"
            class="flex items-center justify-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div class="text-gray-400 font-semibold">Partner {{ i }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="home-section home-section-white py-20">
      <div class="container-custom max-w-2xl">
        <div class="text-center mb-8">
          <h2 class="section-title">Stay Updated</h2>
          <p class="section-subtitle">Subscribe to our newsletter for updates on our programs and initiatives.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>

    <!-- CTA -->
    <CTASection title="Make a Difference Today"
      subtitle="Your support helps us continue our mission to build hope and development in communities that need it most."
      primaryCTA="Donate Now" secondaryCTA="Learn More"
      backgroundImage="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg" />
      </div>
</template>

<script setup>
import CTASection from '@/components/sections/CTASection.vue'
import { RouterLink } from 'vue-router'
import { onMounted, onUnmounted, ref } from 'vue'
import Hero from '@/components/sections/Hero.vue'
import NewsCard from '@/components/cards/NewsCard.vue'
import NewsletterForm from '@/components/forms/NewsletterForm.vue'

const heroSlides = [
  {
    title: 'Hope Today, Development Tomorrow',
    subtitle: 'Explore our community empowerment through education, health, youth development and other opportunities',
    backgroundImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/adorable-african-black-kids.jpg_avmj9i',
    ctaLabel: 'Learn More',
    to: '/about',
  },
  {
    title: 'Meet Our Team',
    subtitle: 'See the people driving change across communities in Liberia',
    backgroundImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/Dkollah_Admin_Photo_eb3rx3.jpg',
    ctaLabel: 'View Team',
    to: '/team',
  },
  {
    title: 'Reach Out to Us',
    subtitle: 'Contact us for partnership, volunteering, or support opportunities',
    backgroundImage: 'https://images.unsplash.com/photo-1498797010374-89bb4cf16017?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'Contact Us',
    to: '/contact',
  },
  {
    title: 'Our Programs',
    subtitle: 'Explore the education, health, and empowerment programs we run',
    backgroundImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/woman-teaching-kids-class_aaifua.jpg',
    ctaLabel: 'View Programs',
    to: '/programs',
  },
  {
    title: 'Projects in Action',
    subtitle: 'Discover our active projects and the communities they serve',
    backgroundImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'See Projects',
    to: '/projects',
  },
  {
    title: 'Impact Stories',
    subtitle: 'Read real stories of change brought by our programs',
    backgroundImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'Read Stories',
    to: '/impact-stories',
  },
  {
    title: 'Latest News',
    subtitle: 'Stay informed with the latest updates and announcements',
    backgroundImage: 'https://images.unsplash.com/photo-1522881451255-f59ad836fdfb?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'Read News',
    to: '/news',
  },
  {
    title: 'Reports & Research',
    subtitle: 'Browse our latest reports and research insights',
    backgroundImage: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'View Reports',
    to: '/reports',
  },
  {
    title: 'Research & Insight',
    subtitle: 'Explore research that helps shape our programs and impact',
    backgroundImage: 'https://images.unsplash.com/photo-1518085250887-5caa652ae8b9?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'Explore Research',
    to: '/research',
  },
  {
    title: 'Donate Today',
    subtitle: 'Support our mission and help vulnerable children and families',
    backgroundImage: 'https://images.unsplash.com/photo-1532074205216-d0e1f0a14d9f?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'Donate Now',
    to: '/donate',
  },
  {
    title: 'Volunteer With Us',
    subtitle: 'Join our team and help transform lives across Liberia',
    backgroundImage: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'Volunteer Now',
    to: '/volunteer',
  },
  {
    title: 'Partner With Us',
    subtitle: 'Work together to scale our impact across communities',
    backgroundImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    ctaLabel: 'Partner With Us',
    to: '/partner',
  },
]

const flipped = ref([false, false, false, false])
const activeTab = ref('education')
const activeTestimonial = ref(0)
const testimonyTouchStartX = ref(0)
let testimonyTimer = null

const testimonials = [
  {
    name: 'Amina Hassan',
    role: 'Education Beneficiary',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop',
    quote:
      "Thanks to DKollah's scholarship program, I was able to complete my secondary education and now I'm studying engineering at university. This opportunity changed my life.",
  },
  {
    name: 'Ibrahim Mohammed',
    role: 'Healthcare Program Beneficiary',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop',
    quote:
      'The mobile health clinic that visited our community detected my diabetes early. The free treatment and guidance have been lifesaving. Thank you DKollah.',
  },
  {
    name: 'Musu Kamara',
    role: 'Women Empowerment Participant',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&h=120&fit=crop',
    quote:
      'The skills training helped me start a small business and support my children with more confidence. I now feel hopeful about what comes next.',
  },
]

const toggleFlip = (index) => {
  flipped.value[index] = !flipped.value[index]
}

const nextTestimonial = () => {
  activeTestimonial.value = (activeTestimonial.value + 1) % testimonials.length
}

const previousTestimonial = () => {
  activeTestimonial.value =
    (activeTestimonial.value - 1 + testimonials.length) % testimonials.length
}

const restartTestimonyTimer = () => {
  if (testimonyTimer) clearInterval(testimonyTimer)
  testimonyTimer = setInterval(nextTestimonial, 5000)
}

const goToTestimonial = (index) => {
  activeTestimonial.value = index
  restartTestimonyTimer()
}

const handleTestimonyTouchStart = (event) => {
  testimonyTouchStartX.value = event.changedTouches[0].clientX
}

const handleTestimonyTouchEnd = (event) => {
  const distance = event.changedTouches[0].clientX - testimonyTouchStartX.value

  if (Math.abs(distance) < 40) return
  if (distance < 0) nextTestimonial()
  else previousTestimonial()

  restartTestimonyTimer()
}

onMounted(() => {
  restartTestimonyTimer()
})

onUnmounted(() => {
  if (testimonyTimer) clearInterval(testimonyTimer)
})
</script>

<style scoped>
.home-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
}

.home-section>.container-custom {
  position: relative;
  z-index: 1;
}

.home-section::before,
.home-section::after {
  content: '';
  position: absolute;
  pointer-events: none;
  z-index: 0;
}

.home-section-light {
  background:
    linear-gradient(135deg, rgba(52, 192, 247, 0.13), transparent 34%),
    linear-gradient(315deg, rgba(10, 58, 94, 0.08), transparent 30%),
    #ffffff;
}

.home-section-light::before {
  top: 0;
  left: 0;
  width: min(42vw, 520px);
  height: 8px;
  background: #34c0f7;
}

.home-section-light::after {
  right: -90px;
  bottom: -120px;
  width: 280px;
  height: 280px;
  border: 28px solid rgba(215, 38, 56, 0.08);
  border-radius: 50%;
}

.home-section-bluewash {
  background:
    linear-gradient(165deg, rgba(10, 58, 94, 0.08), rgba(52, 192, 247, 0.08) 48%, #ffffff 49%),
    #f7fcff;
}

.home-section-bluewash::before {
  top: -70px;
  right: -120px;
  width: 420px;
  height: 220px;
  background: rgba(52, 192, 247, 0.18);
  transform: rotate(-10deg);
}

.home-section-bluewash::after {
  left: 0;
  bottom: 0;
  width: 100%;
  height: 10px;
  background: linear-gradient(90deg, #0a3a5e, #34c0f7, #d72638);
}

.home-section-soft {
  background:
    linear-gradient(180deg, #f5fbff, #ffffff),
    #f5fbff;
}

.home-section-soft::before {
  top: 48px;
  right: 6%;
  width: 92px;
  height: 92px;
  border-top: 14px solid rgba(52, 192, 247, 0.22);
  border-right: 14px solid rgba(10, 58, 94, 0.16);
}

.home-section-soft::after {
  left: -18%;
  bottom: -120px;
  width: 44%;
  height: 190px;
  background: rgba(52, 192, 247, 0.14);
  transform: skewY(-6deg);
}

.home-section-white {
  background:
    linear-gradient(120deg, transparent 0 62%, rgba(52, 192, 247, 0.1) 62% 100%),
    #ffffff;
}

.home-section-white::before {
  top: 0;
  right: 0;
  width: min(34vw, 430px);
  height: 7px;
  background: #0a3a5e;
}

.home-section-white::after {
  left: 7%;
  bottom: 34px;
  width: 72px;
  height: 72px;
  background: rgba(215, 38, 56, 0.09);
  transform: rotate(45deg);
}

.home-section-cyanwash {
  background:
    linear-gradient(145deg, rgba(52, 192, 247, 0.18), rgba(255, 255, 255, 0.92) 54%),
    #f3fbff;
}

.home-section-cyanwash::before {
  top: 0;
  left: 0;
  width: 100%;
  height: 10px;
  background: linear-gradient(90deg, #34c0f7, #0a3a5e);
}

.home-section-cyanwash::after {
  right: -80px;
  top: 90px;
  width: 190px;
  height: 190px;
  border: 22px solid rgba(10, 58, 94, 0.08);
  transform: rotate(18deg);
}
</style>
