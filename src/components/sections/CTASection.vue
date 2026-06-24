<template>
  <section class="py-20 bg-gradient-to-r from-primary to-secondary text-white">
    <div class="container-custom text-center">
      <h2 class="font-poppins text-3xl md:text-4xl font-bold mb-4">{{ title }}</h2>
      <p class="text-lg text-gray-100 max-w-2xl mx-auto mb-8">{{ subtitle }}</p>
      <div v-if="$slots.default" class="flex flex-col sm:flex-row gap-4 justify-center">
        <slot />
      </div>
      <div v-else class="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="secondary" size="lg" @click="$emit('primary-click')">
          {{ primaryCTA }}
        </Button>
        <Button variant="accent" size="lg" @click="$emit('secondary-click')">
          {{ secondaryCTA }}
        </Button>
      </div>
    </div>
  </section>
</template>

<script setup>
import Button from '@/components/ui/Button.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  primaryCTA: {
    type: String,
    default: 'Donate Now',
  },
  secondaryCTA: {
    type: String,
    default: 'Get Involved',
  },
})

defineEmits(['primary-click', 'secondary-click'])
</script>
