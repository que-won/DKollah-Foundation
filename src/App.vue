<template>
  <div class="min-h-screen bg-white flex flex-col">
    <Navbar v-if="!isContentAdmin" />
    <main class="flex-grow">
      <RouterView v-slot="{ Component }">
        <CmsDynamicPage v-if="route.meta.cmsManagedPage" />
        <component :is="Component" v-else />
      </RouterView>
      <CmsLegacySections
        v-if="!isContentAdmin && !route.meta.cmsManagedPage && !route.params.slug && route.name !== 'NotFound'"
        :route-path="route.path"
      />
    </main>
    <Footer v-if="!isContentAdmin" />
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { RouterView } from 'vue-router'
import { useRoute } from 'vue-router'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import CmsLegacySections from '@/components/cms/CmsLegacySections.vue'

const route = useRoute()
const CmsDynamicPage = defineAsyncComponent(() => import('@/views/CmsDynamicPage.vue'))
const isContentAdmin = computed(() => route.path.startsWith('/admin'))
</script>
