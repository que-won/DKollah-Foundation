<template>
  <section class="py-20 bg-white">
    <div class="container-custom">
      <div class="text-center mb-16">
        <h2 class="section-title">Our Impact</h2>
        <p class="section-subtitle">Together, we're making a real difference in communities.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard
          v-for="(stat, index) in stats"
          :key="index"
          :number="stat.number"
          :label="stat.label"
          :description="stat.description"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import StatCard from '@/components/cards/StatCard.vue'

defineProps({
  stats: {
    type: Array,
    default: () => [
      { number: '50K+', label: 'Lives Impacted', description: 'Direct beneficiaries' },
      { number: '25+', label: 'Active Programs', description: 'Across multiple regions' },
      { number: '$2M+', label: 'Funds Distributed', description: 'In sustainable projects' },
      { number: '1000+', label: 'Volunteers', description: 'Dedicated supporters' },
    ],
  },
})
</script>
