<template>
  <section class="relative overflow-hidden bg-[linear-gradient(110deg,#d72638_0%,#7b3d65_48%,#0a4f7f_100%)] py-24 text-white">
    <div class="absolute inset-y-0 left-0 w-1/3 bg-red-600/25"></div>
    <div class="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[36px] border-white/5"></div>
    <div class="absolute bottom-0 left-1/2 h-1 w-40 -translate-x-1/2 bg-[#34c0f7]"></div>

    <div class="container-custom relative z-10 text-center">
      <h2 class="font-poppins text-4xl font-extrabold leading-tight md:text-5xl">{{ title }}</h2>
      <p class="mx-auto mt-6 max-w-3xl text-xl leading-8 text-white/95">{{ subtitle }}</p>
      <div v-if="$slots.default" class="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
        <slot />
      </div>
      <div v-else class="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
        <Button
          variant="secondary"
          size="lg"
          class="!rounded-lg !bg-[#0a4f7f] !px-12 !py-5 !text-xl !font-extrabold !text-white hover:!bg-blue-900"
          @click="$emit('primary-click')"
        >
          {{ primaryCTA }}
        </Button>
        <Button
          variant="accent"
          size="lg"
          class="!rounded-lg !bg-[#f9a826] !px-12 !py-5 !text-xl !font-extrabold !text-gray-900 hover:!bg-amber-500"
          @click="$emit('secondary-click')"
        >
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
