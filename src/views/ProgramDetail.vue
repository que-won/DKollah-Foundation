<template>
  <div v-if="program" class="bg-slate-50">
    <section class="relative isolate overflow-hidden bg-slate-950 text-white">
      <img
        :src="program.image"
        :alt="program.title"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-slate-950/70"></div>

      <div class="relative mx-auto flex min-h-[420px] max-w-6xl flex-col justify-end px-6 py-20 sm:px-8 lg:px-16">
        <RouterLink
          to="/programs"
          class="mb-6 inline-flex w-fit items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
        >
          ← Back to all programs
        </RouterLink>

        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Program spotlight</p>
        <h1 class="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
          {{ program.title }}
        </h1>
        <p class="mt-5 max-w-3xl text-lg leading-8 text-slate-200">
          {{ program.description }}
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <span class="rounded-full bg-cyan-400/20 px-4 py-2 text-sm font-semibold text-cyan-200">
            {{ program.status }} program
          </span>
          <span class="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
            {{ program.beneficiaries.toLocaleString() }} people reached
          </span>
          <span class="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
            Budget: {{ formatCurrency(program.budget) }}
          </span>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
      <div class="grid gap-10 lg:grid-cols-[1.35fr_0.8fr]">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Program overview</p>
          <h2 class="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
            What this initiative does
          </h2>
          <p class="mt-5 text-lg leading-8 text-slate-700">
            {{ program.overview }}
          </p>

          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            <div
              v-for="item in program.highlights"
              :key="item.title"
              class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 class="text-lg font-bold text-slate-900">{{ item.title }}</h3>
              <p class="mt-2 text-sm leading-7 text-slate-600">{{ item.description }}</p>
            </div>
          </div>
        </div>

        <aside class="rounded-3xl bg-[#0f4b6c] p-8 text-white shadow-xl">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Why it matters</p>
          <p class="mt-4 text-lg leading-8 text-slate-100">
            {{ program.impact }}
          </p>

          <ul class="mt-8 space-y-3 text-sm text-slate-100">
            <li
              v-for="point in program.focusAreas"
              :key="point"
              class="flex items-start gap-3"
            >
              <span class="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300"></span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <section class="border-t border-slate-200 bg-white">
      <div class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
        <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">How we work</p>
        <h2 class="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
          A practical approach from planning to delivery
        </h2>

        <div class="mt-8 grid gap-6 md:grid-cols-3">
          <div
            v-for="step in program.steps"
            :key="step.title"
            class="rounded-2xl border border-slate-200 bg-slate-50 p-6"
          >
            <h3 class="text-xl font-bold text-slate-900">{{ step.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-slate-600">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-16">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4b6c]">Related work</p>
          <h2 class="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            Explore more programs
          </h2>
        </div>
      </div>

      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <RouterLink
          v-for="item in relatedPrograms"
          :key="item.slug"
          :to="{ name: 'ProgramDetail', params: { slug: item.slug } }"
          class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <h3 class="text-xl font-bold text-slate-900">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-slate-600">{{ item.description }}</p>
        </RouterLink>
      </div>
    </section>
  </div>

  <div v-else class="mx-auto max-w-4xl px-6 py-20 text-center sm:px-8 lg:px-16">
    <h1 class="text-3xl font-black text-slate-900">Program not found</h1>
    <p class="mt-4 text-lg text-slate-600">The program you requested does not exist yet.</p>
    <RouterLink to="/programs" class="mt-8 inline-flex rounded-full bg-[#0f4b6c] px-6 py-3 text-sm font-semibold text-white">
      Return to programs
    </RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { programs } from '@/data/content'

const route = useRoute()

const program = computed(() => programs.find((item) => item.slug === route.params.slug) || null)
const relatedPrograms = computed(() => {
  if (!program.value) {
    return programs.slice(0, 3)
  }

  return programs.filter((item) => item.slug !== program.value.slug).slice(0, 3)
})

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}
</script>
