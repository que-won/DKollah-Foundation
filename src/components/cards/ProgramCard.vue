<template>
  <div class="card overflow-hidden">
    <img
      v-if="image"
      :src="image"
      :alt="title"
      loading="lazy"
      class="h-48 w-full object-cover"
    />
    <div class="p-6">
      <h3 class="mb-2 font-poppins text-lg font-bold text-text">{{ title }}</h3>
      <span class="mb-3 inline-flex rounded-full bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-900">
        {{ status }}
      </span>
      <p class="mb-4 text-sm text-gray-600 line-clamp-2">{{ description }}</p>
      <RouterLink
        :to="{ name: 'ProgramDetail', params: { slug } }"
        class="text-sm font-semibold text-primary link-underline"
      >
        Learn More →
      </RouterLink>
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
  slug: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: 'Active',
  },
})
</script>
