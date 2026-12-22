<template>
  <div class="min-h-screen bg-white flex flex-col">
    <Navbar v-if="!isContentAdmin" />
    <main class="flex-grow">
      <RouterView v-slot="{ Component }">
        <component :is="Component" />
      </RouterView>
    </main>
    <Footer v-if="!isContentAdmin" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import { useRoute } from 'vue-router'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'

const route = useRoute()
const isContentAdmin = computed(() => route.path.startsWith('/admin'))
</script>
