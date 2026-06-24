<template>
  <div class="card overflow-hidden">
    <img
      v-if="image"
      :src="image"
      :alt="title"
      loading="lazy"
      class="w-full h-48 object-cover"
    />
    <div class="p-6">
      <h3 class="font-poppins font-bold text-lg mb-2 text-text">{{ title }}</h3>
      <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ description }}</p>
      <a href="#" class="link-underline text-primary font-semibold text-sm">Learn More →</a>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: null,
  },
})
</script>
