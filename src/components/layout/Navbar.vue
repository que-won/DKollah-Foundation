<template>
  <nav class="z-50 shadow-lg m-0 p-0">
    <!-- Top Section - Blue Header -->
    <div class="bg-blue-900 m-0 p-0">
      <div class="flex items-center justify-between h-24 py-3 px-6">
        <!-- Logo and Title -->
        <RouterLink to="/" class="flex items-center space-x-3">
          <img src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg" alt="DKollah Foundation Logo" class="h-16 w-auto" />
          <span class="font-poppins font-bold text-white text-xl hidden sm:inline">DKollah Foundation for Hope & Development</span>
        </RouterLink>

        <!-- News & Donate Button -->
        <div class="flex items-center space-x-3">
          <RouterLink
            to="/news"
            class="hidden sm:inline-block text-black font-bold px-6 py-2 bg-white rounded hover:bg-gray-100 transition-colors"
          >
            News
          </RouterLink>
          <RouterLink
            to="/donate"
            class="hidden sm:inline-block text-white font-bold px-6 py-2 bg-red-600 rounded hover:bg-red-700 transition-colors"
          >
            Donate
          </RouterLink>
          <button
            @click="isMenuOpen = !isMenuOpen"
            class="md:hidden p-2 text-white hover:bg-blue-600 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              v-if="!isMenuOpen"
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg
              v-else
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom Section - Same Blue Navigation Bar -->
    <div class="bg-[#34c0f7] m-0 p-0">
      <div class="flex items-center justify-between h-16 px-6">
        <!-- Search Icon -->
        <button class="text-white hover:text-gray-300 transition-colors p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <NavLink to="/about" label="WHO WE ARE" color="text-white" />
          <NavLink to="/programs" label="WHAT WE DO" color="text-white" />
          <NavLink to="/impact" label="STORIES" color="text-white" />
          <NavLink to="/news" label="RESEARCH & REPORT" color="text-white" />
          <NavLink to="/get-involved" label="TAKE ACTION" color="text-white" />
        </div>

        <!-- Mobile Menu Toggle -->
        <div class="md:hidden"></div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide">
      <div v-if="isMenuOpen" class="md:hidden bg-blue-900 m-0 p-0">
        <div class="px-6 pb-4">
          <NavLink to="/about" label="WHO WE ARE" mobile color="text-white" @click="isMenuOpen = false" />
          <NavLink to="/programs" label="WHAT WE DO" mobile color="text-white" @click="isMenuOpen = false" />
          <NavLink to="/impact" label="STORIES" mobile color="text-white" @click="isMenuOpen = false" />
          <NavLink to="/news" label="RESEARCH & REPORT" mobile color="text-white" @click="isMenuOpen = false" />
          <NavLink to="/get-involved" label="TAKE ACTION" mobile color="text-white" @click="isMenuOpen = false" />
          <div class="flex flex-col gap-2 mt-4">
            <RouterLink
              to="/news"
              class="block text-center text-black font-bold px-4 py-2 bg-white rounded hover:bg-gray-100 transition-colors"
              @click="isMenuOpen = false"
            >
              News
            </RouterLink>
            <RouterLink
              to="/donate"
              class="block text-center text-white font-bold px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition-colors"
              @click="isMenuOpen = false"
            >
              Donate
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import NavLink from '@/components/navigation/NavLink.vue'

const isMenuOpen = ref(false)
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: max-height 0.3s ease, opacity 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
