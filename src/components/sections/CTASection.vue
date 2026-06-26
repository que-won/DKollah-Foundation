<template>
  <section class="relative overflow-hidden bg-[#0a3a5e] py-24 text-white md:py-28">
    <div
      v-if="backgroundImage"
      class="absolute inset-0 scale-105 bg-cover bg-center"
      :style="{ backgroundImage: `url(${backgroundImage})` }"
    ></div>
    <div class="absolute inset-0 bg-[#0a3a5e]/45"></div>
    <div class="absolute inset-0 bg-[linear-gradient(290deg,rgba(52,192,247,0.5)_0%,rgba(10,58,94,0.82)_46%,rgba(19,38,136,0.68)_100%)]"></div>
    <div class="absolute inset-y-0 right-0 hidden w-[18%] skew-x-12 bg-[#34c0f7]/45 md:block"></div>
    <div class="absolute inset-y-0 right-[6%] hidden w-[28%] skew-x-12 bg-white/10 md:block"></div>
    <div class="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[34px] border-[#34c0f7]/10"></div>
    <div class="absolute right-16 top-10 hidden h-28 w-28 rounded-full bg-white/5 md:block"></div>
    <div class="absolute inset-x-0 bottom-0 h-2 bg-[#0a3a5e]"></div>
    <div class="absolute bottom-0 left-1/2 h-1.5 w-52 -translate-x-1/2 bg-[#34c0f7]"></div>

    <div class="container-custom relative z-10 text-center">
      <h2 class="font-poppins text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
        {{ title }}
      </h2>
      <p class="mx-auto mt-6 max-w-3xl text-lg font-medium leading-8 text-white/95 md:text-xl">
        {{ subtitle }}
      </p>
      <div v-if="$slots.default" class="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
        <slot />
      </div>
      <div v-else class="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
        <Button
          variant="secondary"
          size="lg"
          class="!rounded-lg !bg-[#0a3a5e] !px-12 !py-5 !text-xl !font-extrabold !text-white shadow-xl shadow-blue-950/25 ring-1 ring-white/10 hover:!-translate-y-0.5 hover:!bg-[#08304f]"
          @click="$emit('primary-click')"
        >
          {{ primaryCTA }}
        </Button>
        <Button
          variant="accent"
          size="lg"
          class="!rounded-lg !bg-[#34c0f7] !px-12 !py-5 !text-xl !font-extrabold !text-[#06283f] shadow-xl shadow-blue-950/20 ring-1 ring-white/20 hover:!-translate-y-0.5 hover:!bg-[#65d3fb]"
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
  backgroundImage: {
    type: String,
    default: '',
  },
})

defineEmits(['primary-click', 'secondary-click'])
</script>
