<template>
  <div>
    <!-- Breadcrumb -->
    <Breadcrumb :items="[{ label: 'News & Stories', to: undefined }]" />

    <!-- Hero -->
    <Hero
      title="News & Stories"
      subtitle="Stay updated with our latest initiatives, announcements, and success stories"
    />

    <!-- News Grid -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <NewsCard
            image="https://res.cloudinary.com/enlxs7ct/image/upload/c_auto,h_683,w_1024/f_auto/q_auto/Banner4_licprc.jpg"
            title="Community Health Fair Reaches 2,000 People"
            excerpt="Our latest health initiative brought essential medical services to underserved communities, providing free screenings and health awareness."
            category="Health"
            date="Jan 15, 2024"
          />
          <NewsCard
            image="https://images.unsplash.com/photo-1427504494785-cdcdfe45671?w=600&h=400&fit=crop"
            title="Scholarship Recipients Announced for 2024"
            excerpt="We're thrilled to announce 150 brilliant students who will receive full scholarships for secondary and tertiary education."
            category="Education"
            date="Jan 10, 2024"
          />
          <NewsCard
            image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
            title="Women's Entrepreneurship Program Graduates 50"
            excerpt="Fifty women successfully completed our skills training program and received startup funding to launch their businesses."
            category="Empowerment"
            date="Jan 5, 2024"
          />
          <NewsCard
            image="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop"
            title="Partnership with International NGO Expands Reach"
            excerpt="New collaboration will help us extend our programs to five additional regions, impacting thousands more families."
            category="Partnership"
            date="Dec 28, 2023"
          />
          <NewsCard
            image="https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&h=400&fit=crop"
            title="Tree Planting Initiative Marks One Million Trees"
            excerpt="Our environmental conservation program has achieved a milestone, planting one million trees across the region."
            category="Environment"
            date="Dec 20, 2023"
          />
          <NewsCard
            image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
            title="Youth Leadership Summit Concludes Successfully"
            excerpt="300 young leaders participated in our annual summit, learning from mentors and developing advocacy skills."
            category="Youth"
            date="Dec 15, 2023"
          />
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="py-20 bg-gray">
      <div class="container-custom max-w-2xl">
        <div class="text-center mb-8">
          <h2 class="section-title">Never Miss an Update</h2>
          <p class="section-subtitle">Subscribe to our newsletter for the latest news and impact stories.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Share Your Story"
      subtitle="Have a story about how our programs impacted your life? We'd love to hear from you!"
    />
  </div>
</template>

<script setup>
import Hero from '@/components/sections/Hero.vue'
import CTASection from '@/components/sections/CTASection.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import NewsCard from '@/components/cards/NewsCard.vue'
import NewsletterForm from '@/components/forms/NewsletterForm.vue'
</script>
