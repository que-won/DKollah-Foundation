<template>
  <section class="space-y-6">
    <header>
      <h2 class="text-2xl font-black text-[#0A3B5F]">Website preview</h2>
      <p class="mt-1 text-sm text-slate-600">Open published pages and review recent administrator changes.</p>
    </header>

    <p v-if="errorMessage" class="rounded-lg bg-rose-50 p-3 text-sm text-rose-800" role="alert">{{ errorMessage }}</p>

    <div class="grid gap-6 xl:grid-cols-2">
      <section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 class="font-bold">Pages</h3>
          <input v-model="search" class="rounded-lg border border-slate-300 px-3 py-2 text-sm" type="search" placeholder="Search pages" aria-label="Search preview pages">
        </div>
        <ul class="max-h-[34rem] space-y-2 overflow-y-auto">
          <li v-for="page in filteredPages" :key="page.id" class="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
            <div class="min-w-0">
              <p class="truncate font-semibold">{{ page.title }}</p>
              <p class="truncate text-xs text-slate-500">{{ page.route_path }}</p>
            </div>
            <span class="rounded-full px-2 py-1 text-xs font-bold" :class="page.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'">
              {{ page.status }}
            </span>
            <a
              v-if="page.status === 'published'"
              class="shrink-0 rounded-xl bg-[#0A3B5F] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#062B43]"
              :href="page.route_path"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open
            </a>
          </li>
        </ul>
      </section>

      <section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <h3 class="mb-3 font-bold">Recent activity</h3>
        <ul v-if="audit.length" class="max-h-[34rem] space-y-3 overflow-y-auto">
          <li v-for="entry in audit" :key="entry.id" class="border-b border-slate-100 pb-3 last:border-0">
            <p class="text-sm font-semibold">
              {{ entry.action.toLowerCase() }} {{ entry.table_name.replace('website_', '').replaceAll('_', ' ') }}
            </p>
            <p class="mt-1 break-all text-xs text-slate-500">{{ entry.row_data.label || entry.row_data.title || entry.row_data.slug || entry.row_id }}</p>
            <time class="mt-1 block text-xs text-slate-400" :datetime="entry.created_at">{{ formatDate(entry.created_at) }}</time>
          </li>
        </ul>
        <p v-else-if="!loading" class="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">No recent changes recorded.</p>
        <p v-if="loading" class="py-4 text-sm text-slate-500">Loading preview data…</p>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { listAuditHistory, listPages } from '@/services/websiteCms'

const pages = ref([])
const audit = ref([])
const search = ref('')
const loading = ref(false)
const errorMessage = ref('')
const filteredPages = computed(() => pages.value.filter((page) =>
  `${page.title} ${page.route_path}`.toLowerCase().includes(search.value.toLowerCase())
))

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
}

onMounted(async () => {
  loading.value = true
  try {
    const [pageRows, auditRows] = await Promise.all([listPages(), listAuditHistory()])
    pages.value = pageRows
    audit.value = auditRows
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : String(error)
  } finally {
    loading.value = false
  }
})
</script>
