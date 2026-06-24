<template>
  <div class="bg-white card p-8 text-center">
    <div class="text-4xl md:text-5xl font-poppins font-bold text-primary mb-2">{{ number }}</div>
    <p class="text-gray-600 font-medium">{{ label }}</p>
    <p class="text-sm text-gray-500 mt-2">{{ description }}</p>
  </div>
</template>

<script setup>
defineProps({
  number: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
})
</script>
