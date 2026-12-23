<template>
  <main class="bg-slate-50 text-slate-900">
    <section v-if="selectedReport" class="bg-white">
      <div class="bg-[#0A3B5F] text-white">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <RouterLink
            :to="{ path: route.path }"
            class="inline-flex items-center rounded-xl border border-white/25 px-4 py-2 text-sm font-bold text-white transition hover:bg-white hover:text-[#0A3B5F] focus:outline-none focus:ring-4 focus:ring-white/30"
          >
            Back to Reports
          </RouterLink>
          <div class="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <ReportCover :report="selectedReport" size="large" />
            <div>
              <div class="mb-5 flex flex-wrap items-center gap-2">
                <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-cyan-100 ring-1 ring-white/20">
                  {{ selectedReport.year }}
                </span>
                <span class="rounded-full bg-[#32B9E8] px-3 py-1 text-xs font-bold text-[#062C47]">
                  {{ selectedReport.category }}
                </span>
                <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-cyan-100 ring-1 ring-white/20">
                  {{ selectedReport.fileSize }}
                </span>
              </div>
              <h1 class="text-4xl font-bold leading-tight sm:text-5xl">{{ selectedReport.title }}</h1>
              <p class="mt-5 text-lg leading-8 text-blue-50">{{ selectedReport.summary }}</p>
              <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  :href="selectedReport.pdfUrl"
                  class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#32B9E8] px-6 py-3 text-sm font-bold text-[#062C47] transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-200"
                  download
                >
                  <PdfIcon class="h-4 w-4" />
                  Download File
                </a>
                <a
                  :href="selectedReport.viewUrl"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0A3B5F] focus:outline-none focus:ring-4 focus:ring-white/30"
                >
                  Open Document
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div class="grid gap-8 lg:grid-cols-[1fr_0.42fr]">
          <article class="rounded-[6px] bg-slate-50 p-6 ring-1 ring-slate-200 md:p-8">
            <p class="text-sm font-bold uppercase tracking-wide text-[#32B9E8]">Report details</p>
            <h2 class="mt-2 text-2xl font-bold text-[#0A3B5F]">About this publication</h2>
            <p class="mt-4 leading-7 text-slate-700">{{ selectedReport.detail }}</p>
            <div class="mt-8 grid gap-4 sm:grid-cols-2">
              <div class="rounded-[5px] bg-white p-4 ring-1 ring-slate-200">
                <p class="text-xs font-bold uppercase tracking-wide text-slate-500">Topic</p>
                <p class="mt-1 font-bold text-[#0A3B5F]">{{ selectedReport.topic }}</p>
              </div>
              <div class="rounded-[5px] bg-white p-4 ring-1 ring-slate-200">
                <p class="text-xs font-bold uppercase tracking-wide text-slate-500">Published</p>
                <p class="mt-1 font-bold text-[#0A3B5F]">{{ selectedReport.date }}</p>
              </div>
            </div>
          </article>

          <aside class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 class="text-xl font-bold text-[#0A3B5F]">Publication file</h2>
            <dl class="mt-5 space-y-4 text-sm">
              <div class="flex items-center justify-between gap-4">
                <dt class="font-semibold text-slate-500">Format</dt>
                <dd class="font-bold text-slate-800">{{ selectedReport.fileSize }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4">
                <dt class="font-semibold text-slate-500">Category</dt>
                <dd class="font-bold text-slate-800">{{ selectedReport.category }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4">
                <dt class="font-semibold text-slate-500">Year</dt>
                <dd class="font-bold text-slate-800">{{ selectedReport.year }}</dd>
              </div>
            </dl>
            <a
              :href="selectedReport.pdfUrl"
              class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A3B5F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#32B9E8] hover:text-[#062C47] focus:outline-none focus:ring-4 focus:ring-cyan-100"
              download
            >
              <PdfIcon class="h-4 w-4" />
              Download File
            </a>
          </aside>
        </div>
      </div>
    </section>

    <template v-else>
    <section class="relative overflow-hidden bg-[#0A3B5F] text-white">
      <div class="absolute inset-0 opacity-15">
        <div class="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,transparent_58%,#32B9E8_58%,#32B9E8_59%,transparent_59%,transparent_100%)]"></div>
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] bg-[length:28px_28px]"></div>
      </div>

      <div class="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div class="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div class="max-w-3xl">
            <p class="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-cyan-100 ring-1 ring-white/20">
              Research, Reports & Publications
            </p>
            <h1 class="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Evidence and learning from DKollah Foundation programs
            </h1>
            <p class="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
              Explore annual reports, research papers, policy briefs, strategic plans, and field-based
              impact assessments focused on community development across Liberia.
            </p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#download-reports"
                class="inline-flex items-center justify-center rounded-xl bg-[#32B9E8] px-6 py-3 text-sm font-bold text-[#062C47] shadow-lg shadow-cyan-900/20 transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-200"
              >
                Browse Reports
              </a>
              <a
                href="#stay-updated"
                class="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0A3B5F] focus:outline-none focus:ring-4 focus:ring-white/30"
              >
                Get Publication Updates
              </a>
            </div>
          </div>

          <div class="relative flex justify-center lg:justify-end">
            <div class="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/20 bg-white/5 shadow-2xl shadow-cyan-950/20 backdrop-blur-sm">
              <img
                src="https://res.cloudinary.com/enlxs7ct/image/upload/v1785604349/sport_day_19_ej3vjn.jpg"
                alt="DKollah Foundation community learning"
                class="h-[280px] w-full object-cover sm:h-[340px]"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#062C47]/75 via-[#062C47]/20 to-transparent"></div>
              <div class="absolute inset-x-0 bottom-0 p-5">
                <p class="text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">Impact stories</p>
                <p class="mt-2 text-xl font-bold text-white">Learning that drives change</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm font-bold uppercase tracking-wide text-[#32B9E8]">Featured reports</p>
          <h2 class="mt-2 text-3xl font-bold text-[#0A3B5F]">Priority publications</h2>
        </div>
        <p class="max-w-2xl text-slate-600">
          A curated selection of foundation learning products, program evidence, and strategic
          documents for partners, donors, researchers, and community stakeholders.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="report in featuredReports"
          :key="report.id"
          class="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="overflow-hidden">
            <ReportCover :report="report" size="large" />
          </div>
          <div class="p-6">
            <div class="mb-4 flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-[#0A3B5F]/10 px-3 py-1 text-xs font-bold text-[#0A3B5F]">
                {{ report.year }}
              </span>
              <span class="rounded-full bg-[#32B9E8]/15 px-3 py-1 text-xs font-bold text-[#087EA4]">
                {{ report.category }}
              </span>
            </div>
            <h3 class="text-xl font-bold leading-snug text-[#0A3B5F]">{{ report.title }}</h3>
            <p class="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{{ report.summary }}</p>
            <div class="mt-6 grid gap-3 sm:grid-cols-2">
              <RouterLink
                :to="detailLink(report)"
                class="inline-flex items-center justify-center rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#0A3B5F] transition hover:border-[#32B9E8] hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-100"
              >
                View Details
              </RouterLink>
              <a
                :href="report.pdfUrl"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A3B5F] px-4 py-3 text-sm font-bold text-white transition group-hover:bg-[#32B9E8] group-hover:text-[#062C47] focus:outline-none focus:ring-4 focus:ring-cyan-100"
                download
              >
                <PdfIcon class="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="border-y border-slate-200 bg-white">
      <div class="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div v-for="stat in stats" :key="stat.label" class="rounded-2xl bg-slate-50 p-6 text-center ring-1 ring-slate-200">
          <p class="text-4xl font-black text-[#0A3B5F]">
            <CountUp :end="stat.value" :suffix="stat.suffix" />
          </p>
          <p class="mt-2 text-sm font-semibold text-slate-600">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <section id="download-reports" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mb-8 max-w-3xl">
        <p class="text-sm font-bold uppercase tracking-wide text-[#32B9E8]">Publication library</p>
        <h2 class="mt-2 text-3xl font-bold text-[#0A3B5F]">Download Our Reports</h2>
        <p class="mt-4 text-slate-600">
          Download our official reports, research papers, policy documents, annual reports,
          strategic plans, and impact assessments in PDF format.
        </p>
      </div>

      <div class="mb-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div class="grid gap-4 lg:grid-cols-[1.4fr_0.8fr_0.9fr_0.9fr_0.8fr]">
          <label class="block">
            <span class="mb-2 block text-sm font-bold text-slate-700">Search reports</span>
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search by title, topic, category, or summary"
              class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#32B9E8] focus:ring-4 focus:ring-cyan-100"
            />
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-bold text-slate-700">Filter by Year</span>
            <select v-model="selectedYear" class="filter-control">
              <option value="">All years</option>
              <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
            </select>
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-bold text-slate-700">Filter by Category</span>
            <select v-model="selectedCategory" class="filter-control">
              <option value="">All categories</option>
              <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
            </select>
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-bold text-slate-700">Filter by Topic</span>
            <select v-model="selectedTopic" class="filter-control">
              <option value="">All topics</option>
              <option v-for="topic in topics" :key="topic" :value="topic">{{ topic }}</option>
            </select>
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-bold text-slate-700">Sort by</span>
            <select v-model="sortOrder" class="filter-control">
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
            </select>
          </label>
        </div>

        <div class="mt-6">
          <p class="mb-3 text-sm font-bold text-slate-700">Report categories</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="category in categoryChips"
              :key="category"
              type="button"
              class="rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-cyan-100"
              :class="selectedCategory === category ? 'bg-[#0A3B5F] text-white' : 'bg-slate-100 text-slate-700 hover:bg-cyan-50 hover:text-[#0A3B5F]'"
              @click="toggleCategory(category)"
            >
              {{ category }}
            </button>
          </div>
        </div>
      </div>

      <div class="mb-5 flex items-center justify-between gap-4">
        <p class="text-sm font-semibold text-slate-600">
          Showing {{ filteredReports.length }} {{ filteredReports.length === 1 ? 'report' : 'reports' }}
        </p>
        <button
          v-if="hasActiveFilters"
          type="button"
          class="text-sm font-bold text-[#0A3B5F] underline decoration-[#32B9E8] decoration-2 underline-offset-4"
          @click="clearFilters"
        >
          Clear filters
        </button>
      </div>

      <div v-if="filteredReports.length" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="report in filteredReports"
          :key="report.id"
          class="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <ReportCover :report="report" />
          <div class="flex flex-1 flex-col p-6">
            <div class="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="rounded-full bg-[#0A3B5F]/10 px-3 py-1 text-[#0A3B5F]">{{ report.year }}</span>
              <span class="rounded-full bg-[#32B9E8]/15 px-3 py-1 text-[#087EA4]">{{ report.category }}</span>
              <span class="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{{ report.fileSize }}</span>
            </div>
            <h3 class="text-lg font-bold leading-snug text-[#0A3B5F]">{{ report.title }}</h3>
            <p class="mt-3 flex-1 text-sm leading-6 text-slate-600">{{ report.summary }}</p>
            <div class="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                :href="report.pdfUrl"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A3B5F] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#32B9E8] hover:text-[#062C47] focus:outline-none focus:ring-4 focus:ring-cyan-100"
                download
              >
                <PdfIcon class="h-4 w-4" />
                Download
              </a>
              <RouterLink
                :to="detailLink(report)"
                class="inline-flex items-center justify-center rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#0A3B5F] transition hover:border-[#32B9E8] hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-100"
              >
                View Online
              </RouterLink>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
        <h3 class="text-xl font-bold text-[#0A3B5F]">No reports found</h3>
        <p class="mt-2 text-slate-600">Try adjusting your search terms or filters.</p>
      </div>
    </section>

    <section class="bg-white">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-sm font-bold uppercase tracking-wide text-[#32B9E8]">Latest publications</p>
            <h2 class="mt-2 text-3xl font-bold text-[#0A3B5F]">Newest reports and research</h2>
          </div>
          <p class="max-w-2xl text-slate-600">
            Recent publications from DKollah Foundation teams and partners working across education,
            health, agriculture, gender, youth, and community development.
          </p>
        </div>

        <div class="grid gap-6 lg:grid-cols-3">
          <article
            v-for="report in latestReports"
            :key="report.id"
            class="group overflow-hidden rounded-2xl bg-slate-50 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <ReportCover :report="report" />
            <div class="p-6">
              <div class="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold">
                <span class="text-slate-500">{{ report.date }}</span>
                <span class="rounded-full bg-[#32B9E8]/15 px-3 py-1 text-[#087EA4]">{{ report.category }}</span>
              </div>
              <h3 class="text-lg font-bold leading-snug text-[#0A3B5F]">{{ report.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-600">{{ report.summary }}</p>
              <a
                :href="report.pdfUrl"
                class="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0A3B5F] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#32B9E8] hover:text-[#062C47] focus:outline-none focus:ring-4 focus:ring-cyan-100"
                download
              >
                <PdfIcon class="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-[#0A3B5F] text-white">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div class="max-w-2xl">
          <h2 class="text-3xl font-bold">Need More Information?</h2>
          <p class="mt-4 text-lg leading-8 text-blue-50">
            Contact us to request additional publications, research data, or partnership documents.
          </p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row">
          <a
            href="/contact"
            class="inline-flex items-center justify-center rounded-xl bg-[#32B9E8] px-6 py-3 text-sm font-bold text-[#062C47] transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-200"
          >
            Contact Us
          </a>
          <a
            href="mailto:info@dkollahfoundation.org?subject=Request%20a%20Report"
            class="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0A3B5F] focus:outline-none focus:ring-4 focus:ring-white/30"
          >
            Request a Report
          </a>
        </div>
      </div>
    </section>

    <section id="stay-updated" class="bg-slate-50">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div class="max-w-2xl">
            <p class="text-sm font-bold uppercase tracking-wide text-[#32B9E8]">Stay Updated</p>
            <h2 class="mt-2 text-3xl font-bold text-[#0A3B5F]">Receive new reports and research updates</h2>
            <p class="mt-3 text-slate-600">
              Subscribe to receive newly published reports and research updates.
            </p>
          </div>
          <form class="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0" @submit.prevent>
            <label class="sr-only" for="report-email">Email address</label>
            <input
              id="report-email"
              type="email"
              required
              placeholder="Email address"
              class="min-w-0 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#32B9E8] focus:ring-4 focus:ring-cyan-100 sm:w-80"
            />
            <button
              type="submit"
              class="rounded-xl bg-[#0A3B5F] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#32B9E8] hover:text-[#062C47] focus:outline-none focus:ring-4 focus:ring-cyan-100"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
    </template>
  </main>
</template>

<script setup>
import { computed, defineComponent, h, onMounted, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { reports as managedReports } from '@/data/content'

const route = useRoute()
const cloudinaryViewUrl =
  'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx'
const cloudinaryReportUrl =
  'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx'

const reports = reactive([
  {
    id: 1,
    title: 'Annual Impact Report 2026',
    year: 2026,
    date: 'March 18, 2026',
    category: 'Annual Reports',
    topic: 'Community Development',
    fileSize: 'PDF • 4.2 MB',
    featured: true,
    slug: 'annual-impact-report-2025',
    summary:
      'A comprehensive review of DKollah Foundation programs, partnerships, financial stewardship, and measurable progress across priority communities.',
    detail:
      'This publication presents program results, foundation priorities, partner contributions, and lessons learned from DKollah Foundation for Hope & Development activities. It is designed for donors, partners, community leaders, and stakeholders who need a clear view of the foundation’s annual progress.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#32B9E8',
  },
  {
    id: 2,
    title: 'Community Health Outreach Assessment',
    year: 2026,
    date: 'May 12, 2026',
    category: 'Research Papers',
    topic: 'Health',
    fileSize: 'PDF • 3.8 MB',
    featured: true,
    slug: 'community-health-outreach-assessment',
    summary:
      'Findings from community health outreach activities, with recommendations for improving prevention, referral, and household health awareness.',
    detail:
      'This assessment summarizes field observations, community feedback, outreach participation, and recommended actions for strengthening health education and referral pathways in underserved communities.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#14B8A6',
  },
  {
    id: 3,
    title: 'Education Access and Retention Brief',
    year: 2026,
    date: 'February 4, 2026',
    category: 'Policy Briefs',
    topic: 'Education',
    fileSize: 'PDF • 2.7 MB',
    featured: true,
    slug: 'education-access-retention-brief',
    summary:
      'A policy-focused brief on school retention barriers, youth learning support, and practical pathways for stronger community education outcomes.',
    detail:
      'This brief highlights education access challenges, retention risks, and practical recommendations for improving learning continuity among children and youth served by foundation-supported initiatives.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#F59E0B',
  },
  {
    id: 4,
    title: 'Strategic Plan 2026-2030',
    year: 2026,
    date: 'January 20, 2026',
    category: 'Strategic Plans',
    topic: 'Community Development',
    fileSize: 'PDF • 5.1 MB',
    featured: true,
    slug: 'strategic-plan-2026-2030',
    summary:
      'The foundation roadmap for program quality, partnerships, learning systems, and sustainable community-led development through 2030.',
    detail:
      'This strategic plan outlines DKollah Foundation’s direction for the coming years, including program priorities, partnership goals, learning systems, and approaches for sustainable community-led development.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#0A3B5F',
  },
  {
    id: 5,
    title: 'Agriculture Livelihoods Project Report',
    year: 2026,
    date: 'January 2, 2026',
    category: 'Project Reports',
    topic: 'Agriculture',
    fileSize: 'PDF • 3.4 MB',
    featured: false,
    slug: 'agriculture-livelihoods-project-report',
    summary:
      'Lessons from smallholder farmer training, seed support, market linkages, and household food security activities in rural communities.',
    detail:
      'This project report documents agriculture and livelihoods activities, including farmer training, input support, food security outcomes, and lessons for future rural development programming.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#22C55E',
  },
  {
    id: 6,
    title: 'Gender and Youth Participation Study',
    year: 2026,
    date: 'August 1, 2026',
    category: 'Case Studies',
    topic: 'Gender & Youth',
    fileSize: 'PDF • 2.9 MB',
    featured: true,
    slug: 'gender-youth-participation-study',
    summary:
      'Stories and evidence on youth leadership, gender inclusion, and community participation across DKollah Foundation program areas.',
    detail:
      'This study brings together case examples and program evidence on gender inclusion, youth participation, and community leadership in foundation-supported activities.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#A855F7',
  },
  {
    id: 7,
    title: 'Monitoring and Evaluation Learning Note',
    year: 2026,
    date: 'June 10, 2026',
    category: 'Monitoring & Evaluation',
    topic: 'Community Development',
    fileSize: 'PDF • 1.9 MB',
    featured: false,
    slug: 'monitoring-evaluation-learning-note',
    summary:
      'A practical learning note outlining indicators, data quality practices, and feedback loops used to improve program accountability.',
    detail:
      'This learning note explains the monitoring, evaluation, accountability, and learning practices used to track progress, improve program quality, and strengthen evidence-based decisions.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#06B6D4',
  },
  {
    id: 8,
    title: 'Community Development Baseline Report',
    year: 2026,
    date: 'July 7, 2026',
    category: 'Research Papers',
    topic: 'Community Development',
    fileSize: 'PDF • 4.6 MB',
    featured: false,
    slug: 'community-development-baseline-report',
    summary:
      'Baseline data on community priorities, service access, livelihoods, and local development needs to inform program planning.',
    detail:
      'This baseline report captures community priorities, service access conditions, livelihood needs, and local development context to guide future programming and partnership planning.',
    pdfUrl: cloudinaryReportUrl,
    viewUrl: cloudinaryViewUrl,
    accent: '#64748B',
  },
])

watch(
  managedReports,
  (items) => reports.splice(0, reports.length, ...items),
  { immediate: true, deep: true }
)

const categoryChips = [
  'Annual Reports',
  'Research Papers',
  'Project Reports',
  'Policy Briefs',
  'Strategic Plans',
  'Monitoring & Evaluation',
  'Case Studies',
  'Community Development',
  'Education',
  'Health',
  'Agriculture',
  'Gender & Youth',
]

const stats = [
  { value: 50, suffix: '+', label: 'Publications' },
  { value: 20, suffix: '', label: 'Research Projects' },
  { value: 15, suffix: '', label: 'Annual Reports' },
  { value: 10, suffix: '', label: 'Policy Briefs' },
]

const searchQuery = ref('')
const selectedYear = ref('')
const selectedCategory = ref('')
const selectedTopic = ref('')
const sortOrder = ref('latest')

const years = computed(() => [...new Set(reports.map((report) => report.year))].sort((a, b) => b - a))
const categories = computed(() => [...new Set(reports.map((report) => report.category))].sort())
const topics = computed(() => [...new Set(reports.map((report) => report.topic))].sort())
const featuredReports = computed(() => reports.filter((report) => report.featured).slice(0, 6))
const latestReports = computed(() => [...reports].sort((a, b) => b.year - a.year || b.id - a.id).slice(0, 3))
const selectedReport = computed(() => reports.find((report) => report.slug === route.query.report))

const filteredReports = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return [...reports]
    .filter((report) => {
      const matchesSearch =
        !query ||
        [report.title, report.summary, report.category, report.topic, String(report.year)]
          .join(' ')
          .toLowerCase()
          .includes(query)

      const matchesYear = !selectedYear.value || report.year === Number(selectedYear.value)
      const matchesCategory =
        !selectedCategory.value ||
        report.category === selectedCategory.value ||
        report.topic === selectedCategory.value
      const matchesTopic = !selectedTopic.value || report.topic === selectedTopic.value

      return matchesSearch && matchesYear && matchesCategory && matchesTopic
    })
    .sort((a, b) => (sortOrder.value === 'latest' ? b.year - a.year || b.id - a.id : a.year - b.year || a.id - b.id))
})

const hasActiveFilters = computed(
  () => searchQuery.value || selectedYear.value || selectedCategory.value || selectedTopic.value || sortOrder.value !== 'latest',
)

const toggleCategory = (category) => {
  selectedCategory.value = selectedCategory.value === category ? '' : category
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedYear.value = ''
  selectedCategory.value = ''
  selectedTopic.value = ''
  sortOrder.value = 'latest'
}

const detailLink = (report) => ({
  path: route.path,
  query: {
    report: report.slug,
  },
})

const PdfIcon = defineComponent({
  name: 'PdfIcon',
  props: {
    class: {
      type: String,
      default: '',
    },
  },
  setup(props) {
    return () =>
      h(
        'svg',
        {
          class: props.class,
          viewBox: '0 0 24 24',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          'aria-hidden': 'true',
        },
        [
          h('path', {
            d: 'M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-5-5Z',
            stroke: 'currentColor',
            'stroke-width': '2',
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
          }),
          h('path', {
            d: 'M14 2v5h5M8 16h8M8 12h3',
            stroke: 'currentColor',
            'stroke-width': '2',
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
          }),
        ],
      )
  },
})

const CountUp = defineComponent({
  name: 'CountUp',
  props: {
    end: {
      type: Number,
      required: true,
    },
    suffix: {
      type: String,
      default: '',
    },
  },
  setup(props) {
    const current = ref(0)

    onMounted(() => {
      const duration = 900
      const start = performance.now()

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        current.value = Math.round(props.end * (1 - Math.pow(1 - progress, 3)))

        if (progress < 1) {
          requestAnimationFrame(tick)
        }
      }

      requestAnimationFrame(tick)
    })

    return () => `${current.value}${props.suffix}`
  },
})

const ReportCover = defineComponent({
  name: 'ReportCover',
  props: {
    report: {
      type: Object,
      required: true,
    },
    size: {
      type: String,
      default: 'default',
    },
  },
  setup(props) {
    return () =>
      h(
        'div',
        {
          class: [
            'relative overflow-hidden bg-slate-100 transition duration-500 group-hover:scale-[1.02]',
            props.size === 'large' ? 'h-72' : 'h-56',
          ],
          role: 'img',
          'aria-label': `${props.report.title} report cover`,
        },
        [
          props.report.coverImage
            ? h('img', {
              src: props.report.coverImage,
              alt: '',
              class: 'absolute inset-0 h-full w-full object-cover opacity-60',
            })
            : null,
          h('div', {
            class: 'absolute inset-0',
            style: {
              background: `linear-gradient(135deg, #0A3B5F 0%, ${props.report.accent} 55%, #EAF8FC 100%)`,
            },
          }),
          h('div', { class: 'absolute left-6 top-6 h-14 w-14 rounded-2xl bg-white/90 shadow-lg' }, [
            h('div', { class: 'flex h-full w-full items-center justify-center text-[#0A3B5F]' }, [
              h(PdfIcon, { class: 'h-7 w-7' }),
            ]),
          ]),
          h('div', { class: 'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#062C47]/95 to-transparent p-6 pt-20 text-white' }, [
            h('p', { class: 'text-xs font-bold uppercase tracking-wide text-cyan-100' }, props.report.category),
            h('p', { class: 'mt-2 max-w-xs text-xl font-black leading-tight' }, props.report.title),
          ]),
          h('div', { class: 'absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-[#0A3B5F]' }, props.report.year),
          h('div', { class: 'absolute -right-12 bottom-16 h-36 w-36 rounded-full border-[18px] border-white/25' }),
          h('div', { class: 'absolute right-20 top-16 h-16 w-16 rounded-full bg-white/15' }),
        ],
      )
  },
})
</script>

<style scoped>
.filter-control {
  width: 100%;
  border-radius: 0.75rem;
  border: 1px solid rgb(203 213 225);
  background-color: white;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.filter-control:focus {
  border-color: #32B9E8;
  box-shadow: 0 0 0 4px rgb(207 250 254);
}
</style>
