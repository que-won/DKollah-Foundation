<template>
  <div>
    <!-- Hero Section -->
    <section class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray to-white">
      <div class="container-custom text-center">
        <div class="mb-8">
          <h1 class="font-poppins text-6xl md:text-7xl font-bold text-primary mb-4">404</h1>
          <p class="text-2xl md:text-3xl font-poppins font-bold text-text mb-4">Page Not Found</p>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Oops! It seems you've wandered into uncharted territory. The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div class="mb-12">
          <svg class="w-48 h-48 mx-auto opacity-20 mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <RouterLink to="/" class="btn btn-primary">
            Go Back to Home
          </RouterLink>
          <RouterLink to="/contact" class="btn btn-secondary">
            Report Issue
          </RouterLink>
        </div>

        <!-- Suggestions -->
        <div class="card p-8 max-w-2xl mx-auto">
          <h3 class="font-poppins font-bold text-lg mb-6 text-text">What can you do?</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p class="font-semibold text-primary mb-2">Return Home</p>
              <p class="text-gray-600">Go back to the homepage and explore our site.</p>
            </div>
            <div>
              <p class="font-semibold text-primary mb-2">Browse Sitemap</p>
              <p class="text-gray-600">Check our sitemap to find the page you're looking for.</p>
            </div>
            <div>
              <p class="font-semibold text-primary mb-2">Contact Support</p>
              <p class="text-gray-600">Reach out to our team if you need assistance.</p>
            </div>
          </div>
        </div>

        <!-- Search Box -->
        <div class="mt-12 max-w-md mx-auto">
          <form @submit.prevent="handleSearch" class="flex gap-2">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search our site..."
              class="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" class="btn btn-primary whitespace-nowrap">Search</button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // Placeholder for search functionality
    alert(`Searching for: "${searchQuery.value}"\n\nThis is a placeholder. Search functionality would be implemented with a backend service.`)
  }
}
</script>
