<template>
  <div class="card overflow-hidden h-full flex flex-col">
    <img
      :src="image"
      :alt="title"
      loading="lazy"
      class="w-full h-56 object-cover"
    />
    <div class="p-6 flex flex-col flex-grow">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-semibold text-primary bg-red-50 px-3 py-1 rounded-full">{{ category }}</span>
        <span class="text-xs text-gray-500">{{ date }}</span>
      </div>
      <h3 class="font-poppins font-bold text-lg mb-2 text-text line-clamp-2">{{ title }}</h3>
      <p class="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">{{ excerpt }}</p>
      <a href="#" class="link-underline text-primary font-semibold text-sm">Read Story →</a>
    </div>
  </div>
</template>

<script setup>
defineProps({
  image: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  excerpt: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    default: 'Story',
  },
  date: {
    type: String,
    required: true,
  },
})
</script>
