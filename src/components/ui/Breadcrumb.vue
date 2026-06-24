<template>
  <nav class="bg-gray py-4">
    <div class="container-custom">
      <div class="flex items-center space-x-2 text-sm">
        <RouterLink to="/" class="text-primary hover:underline">Home</RouterLink>
        <span class="text-gray-600">/</span>
        <template v-for="(item, index) in items" :key="index">
          <RouterLink
            v-if="item.to"
            :to="item.to"
            class="text-primary hover:underline"
          >
            {{ item.label }}
          </RouterLink>
          <span v-else class="text-text font-medium">{{ item.label }}</span>
          <span v-if="index < items.length - 1" class="text-gray-600">/</span>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  items: {
    type: Array,
    required: true,
    validator: (arr) =>
      arr.every((item) => typeof item.label === 'string' && (item.to === undefined || typeof item.to === 'string')),
  },
})
</script>
