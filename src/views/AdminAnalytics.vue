<template>
  <main :class="embedded ? 'min-h-0 bg-transparent text-slate-900' : 'min-h-screen bg-slate-50 text-slate-900'">
    <section
      v-if="!cmsClient"
      class="m-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950 sm:m-6"
    >
      Configure Supabase to use the analytics dashboard.
    </section>
    <section
      v-else-if="authChecked && !user"
      class="m-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-900 sm:m-6"
    >
      Administrator access is required. <RouterLink
        class="font-bold underline"
        to="/admin"
      >
        Return to sign in
      </RouterLink>.
    </section>
    <section
      v-else-if="user"
      :class="embedded ? 'min-h-0' : 'grid min-h-screen lg:grid-cols-[250px_minmax(0,1fr)]'"
    >
      <aside v-if="!embedded" class="flex flex-col bg-[#0A3B5F] px-3 py-4 text-white shadow-xl sm:px-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div class="mb-6 flex items-center gap-3 px-2 py-2">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-sm font-black text-[#0A3B5F] shadow-sm">DK</span>
          <div class="min-w-0">
            <p class="truncate text-sm font-extrabold">
              DKollah Foundation
            </p>
            <p class="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">
              Admin workspace
            </p>
          </div>
        </div>
        <p class="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-100">
          Dashboard
        </p>
        <RouterLink
          class="mb-2 flex items-center gap-3 rounded-xl bg-white px-3 py-3 text-sm font-bold text-[#0A3B5F] shadow-md"
          to="/admin/analytics"
          aria-current="page"
        >
          <span class="grid h-8 w-8 place-items-center rounded-lg bg-blue-100 text-xs font-black">A</span>
          Analytics overview
        </RouterLink>
        <RouterLink
          class="mt-1 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20"
          to="/admin"
        >
          <span>Content studio</span>
          <span aria-hidden="true">&rsaquo;</span>
        </RouterLink>
        <RouterLink
          class="mt-2 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20"
          to="/admin/website"
        >
          <span>Website management</span>
          <span aria-hidden="true">&rsaquo;</span>
        </RouterLink>
        <RouterLink
          class="mt-auto flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20"
          to="/"
        >
          <span>Visit public website</span>
          <span aria-hidden="true">&rsaquo;</span>
        </RouterLink>
      </aside>

      <div class="min-w-0">
        <header v-if="!embedded" class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-700">
              DKollah Foundation
            </p>
            <h1 class="mt-0.5 text-lg font-black tracking-tight text-slate-950 sm:text-xl">
              Analytics dashboard
            </h1>
          </div>
          <div class="ml-auto flex items-center gap-2 sm:gap-3">
            <div class="hidden text-right sm:block">
              <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Administrator
              </p>
              <p class="max-w-48 truncate text-xs font-semibold text-slate-800">
                {{ user.email }}
              </p>
            </div>
            <button
              class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              type="button"
              :disabled="loading"
              @click="loadDashboard"
            >
              {{ loading ? 'Refreshing…' : 'Refresh data' }}
            </button>
            <button
              class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              type="button"
              @click="signOut"
            >
              Sign out
            </button>
          </div>
        </header>

        <main class="min-w-0 space-y-6 p-4 sm:p-6 lg:p-8">
          <section class="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <p class="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">
                Live reporting
              </p>
              <h2 class="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Site performance at a glance
              </h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Impact figures are editable below. Content, donations, forms, and newsletter totals come from Supabase and refresh every 30 seconds.
              </p>
            </div>
            <div class="flex items-center gap-3">
              <p
                v-if="analytics.generatedAt"
                class="text-xs text-slate-500"
              >
                Updated {{ formatDateTime(analytics.generatedAt) }}
              </p>
              <button
                v-if="embedded"
                class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                type="button"
                :disabled="loading"
                @click="loadDashboard"
              >
                {{ loading ? 'Refreshing…' : 'Refresh data' }}
              </button>
            </div>
          </section>

          <p
            v-if="errorMessage"
            class="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-800"
            role="alert"
          >
            {{ errorMessage }}
          </p>
          <p
            v-if="notice"
            class="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
            role="status"
          >
            {{ notice }}
          </p>
          <p
            v-if="loading && !analytics.generatedAt"
            class="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600"
          >
            Loading analytics from the database…
          </p>

          <template v-if="analytics.generatedAt">
            <section
              class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
              aria-label="Key performance indicators"
            >
              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Published site content
                </p>
                <p class="mt-3 text-3xl font-black tracking-tight text-slate-950">
                  {{ formatNumber(analytics.content.published) }}
                </p>
                <p class="mt-2 text-xs text-slate-500">
                  {{ analytics.content.drafts }} drafts · {{ analytics.content.total }} total records
                </p>
              </article>
              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Completed donations
                </p>
                <p class="mt-3 text-3xl font-black tracking-tight text-slate-950">
                  {{ formatNumber(analytics.donations.completed) }}
                </p>
                <p class="mt-2 text-xs text-slate-500">
                  {{ comparisonText(analytics.donations.completedLast30Days, analytics.donations.completedPrevious30Days) }} · last 30 days
                </p>
              </article>
              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Donation totals
                </p>
                <p
                  v-if="analytics.donations.totalsByCurrency.length"
                  class="mt-3 space-y-1"
                >
                  <span
                    v-for="total in analytics.donations.totalsByCurrency"
                    :key="total.currency"
                    class="block text-lg font-black tracking-tight text-slate-950"
                  >
                    {{ total.currency }} {{ formatNumber(total.amount) }}
                  </span>
                </p>
                <p
                  v-else
                  class="mt-3 text-3xl font-black tracking-tight text-slate-950"
                >
                  —
                </p>
                <p class="mt-2 text-xs text-slate-500">
                  Completed gifts, grouped by currency
                </p>
              </article>
              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Form and contact submissions · 30 days
                </p>
                <p class="mt-3 text-3xl font-black tracking-tight text-slate-950">
                  {{ formatNumber(analytics.submissions.last30Days) }}
                </p>
                <p class="mt-2 text-xs text-slate-500">
                  {{ comparisonText(analytics.submissions.last30Days, analytics.submissions.previous30Days) }} · previous 30 days
                </p>
              </article>
            </section>

            <section class="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 class="font-extrabold text-slate-950">
                      Monthly activity comparison
                    </h3>
                    <p class="mt-1 text-xs text-slate-500">
                      Database records created or updated over the last 12 months
                    </p>
                  </div>
                  <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">12 months</span>
                </div>
                <div class="mt-5 overflow-hidden">
                  <svg
                    class="h-64 w-full"
                    viewBox="0 0 720 250"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label="Line chart comparing monthly donations, form submissions, and content updates"
                  >
                    <line
                      v-for="grid in chartGrid"
                      :key="grid.y"
                      x1="42"
                      :y1="grid.y"
                      x2="710"
                      :y2="grid.y"
                      stroke="#e2e8f0"
                      stroke-dasharray="4 5"
                    />
                    <polyline
                      :points="monthlyLine('donations')"
                      fill="none"
                      stroke="#0A3B5F"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      :points="monthlyLine('submissions')"
                      fill="none"
                      stroke="#0f9f79"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      :points="monthlyLine('contentUpdates')"
                      fill="none"
                      stroke="#f59e0b"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <text
                      v-for="tick in monthTicks"
                      :key="tick.month"
                      :x="chartX(tick.index)"
                      y="238"
                      text-anchor="middle"
                      fill="#64748b"
                      font-size="10"
                    >
                      {{ formatMonth(tick.month) }}
                    </text>
                  </svg>
                </div>
                <div class="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
                  <span class="inline-flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-[#0A3B5F]" /> Completed donations</span>
                  <span class="inline-flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-emerald-600" /> Form and contact submissions</span>
                  <span class="inline-flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-amber-500" /> Content updates</span>
                </div>
              </article>

              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div>
                  <h3 class="font-extrabold text-slate-950">
                    Content by collection
                  </h3>
                  <p class="mt-1 text-xs text-slate-500">
                    Published and draft records currently in the database
                  </p>
                </div>
                <div
                  v-if="analytics.content.byCollection.length"
                  class="mt-5 space-y-4"
                >
                  <div
                    v-for="collection in analytics.content.byCollection"
                    :key="collection.collection"
                  >
                    <div class="mb-1.5 flex items-center justify-between gap-2 text-xs">
                      <span class="truncate font-semibold text-slate-700">{{ collectionLabel(collection.collection) }}</span>
                      <span class="shrink-0 tabular-nums text-slate-500">{{ collection.published }} / {{ collection.total }}</span>
                    </div>
                    <div
                      class="flex h-2.5 overflow-hidden rounded-full bg-slate-100"
                      :aria-label="`${collectionLabel(collection.collection)} content status`"
                    >
                      <span
                        class="bg-blue-600"
                        :style="{ width: `${collectionPercentage(collection.published)}%` }"
                      />
                      <span
                        class="bg-amber-400"
                        :style="{ width: `${collectionPercentage(collection.total - collection.published)}%` }"
                      />
                    </div>
                  </div>
                </div>
                <p
                  v-else
                  class="mt-6 rounded-xl border border-dashed border-slate-300 p-5 text-sm text-slate-500"
                >
                  No site content records have been imported yet.
                </p>
                <div class="mt-5 flex gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span class="inline-flex items-center"><span class="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-blue-600" /> Published</span>
                  <span class="inline-flex items-center"><span class="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-amber-400" /> Draft</span>
                </div>
              </article>
            </section>

            <section class="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,1fr)]">
              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 class="font-extrabold text-slate-950">
                      Impact figure history
                    </h3>
                    <p class="mt-1 text-xs text-slate-500">
                      Values are recorded whenever an administrator changes a figure
                    </p>
                  </div>
                  <select
                    v-model="selectedMetric"
                    class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
                    aria-label="Choose impact figure chart"
                  >
                    <option
                      v-for="metric in analytics.impactMetrics"
                      :key="metric.metric_key"
                      :value="metric.metric_key"
                    >
                      {{ metric.label }}
                    </option>
                  </select>
                </div>
                <div
                  v-if="selectedMetricHistory.length"
                  class="mt-5 overflow-hidden"
                >
                  <svg
                    class="h-56 w-full"
                    viewBox="0 0 720 220"
                    preserveAspectRatio="none"
                    role="img"
                    :aria-label="`${selectedMetricLabel} historical value chart`"
                  >
                    <line
                      v-for="grid in impactGrid"
                      :key="grid.y"
                      x1="42"
                      :y1="grid.y"
                      x2="710"
                      :y2="grid.y"
                      stroke="#e2e8f0"
                      stroke-dasharray="4 5"
                    />
                    <polyline
                      :points="impactLine"
                      fill="none"
                      stroke="#0A3B5F"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle
                      v-for="(point, index) in selectedMetricHistory"
                      :key="`${point.recorded_at}-${index}`"
                      :cx="impactX(index)"
                      :cy="impactY(point.value)"
                      r="4"
                      fill="#0A3B5F"
                    />
                    <text
                      v-for="tick in impactTicks"
                      :key="tick.index"
                      :x="impactX(tick.index)"
                      y="210"
                      text-anchor="middle"
                      fill="#64748b"
                      font-size="10"
                    >
                      {{ formatDate(tick.recorded_at) }}
                    </text>
                  </svg>
                </div>
                <p
                  v-else
                  class="mt-5 rounded-xl border border-dashed border-slate-300 p-5 text-sm leading-6 text-slate-500"
                >
                  No change history yet. The initial database value will appear after the dashboard migration is applied.
                </p>
              </article>

              <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="mb-4">
                  <h3 class="font-extrabold text-slate-950">
                    Manage public impact figures
                  </h3>
                  <p class="mt-1 text-xs leading-5 text-slate-500">
                    Saving a value updates the public homepage and stores a comparison point.
                  </p>
                </div>
                <div class="space-y-3">
                  <form
                    v-for="metric in analytics.impactMetrics"
                    :key="metric.metric_key"
                    class="rounded-xl border border-slate-200 p-3.5"
                    data-no-enhance="true"
                    @submit.prevent="saveMetric(metric)"
                  >
                    <div class="mb-2 flex items-center justify-between gap-2">
                      <label
                        class="text-sm font-bold text-slate-800"
                        :for="`metric-${metric.metric_key}`"
                      >{{ metric.label }}</label>
                      <span class="text-[10px] text-slate-400">{{ formatDate(metric.updated_at) }}</span>
                    </div>
                    <div class="flex gap-2">
                      <input
                        :id="`metric-${metric.metric_key}`"
                        v-model.number="metricDrafts[metric.metric_key].value"
                        class="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        type="number"
                        min="0"
                        step="1"
                        required
                      >
                      <input
                        v-model.trim="metricDrafts[metric.metric_key].display_suffix"
                        class="w-20 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        type="text"
                        maxlength="12"
                        :aria-label="`${metric.label} display suffix`"
                        placeholder="Suffix"
                      >
                      <button
                        class="rounded-lg bg-[#0A3B5F] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#062B43] disabled:opacity-60"
                        type="submit"
                        :disabled="savingMetric === metric.metric_key"
                      >
                        {{ savingMetric === metric.metric_key ? 'Saving…' : 'Save' }}
                      </button>
                    </div>
                  </form>
                </div>
              </section>
            </section>

            <section class="grid gap-6 xl:grid-cols-2">
              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <h3 class="font-extrabold text-slate-950">
                      Form and contact submissions
                    </h3>
                    <p class="mt-1 text-xs text-slate-500">
                      {{ formatNumber(analytics.submissions.total) }} records across all time
                    </p>
                  </div>
                  <span class="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">{{ formatNumber(analytics.submissions.last30Days) }} <span class="text-[10px] font-semibold">30d</span></span>
                </div>
                <ul
                  v-if="analytics.submissions.byType.length"
                  class="mt-4 divide-y divide-slate-100"
                >
                  <li
                    v-for="item in analytics.submissions.byType"
                    :key="item.type"
                    class="flex justify-between gap-3 py-2.5 text-sm"
                  >
                    <span class="capitalize text-slate-600">{{ item.type.replace(/_/g, ' ') }}</span>
                    <span class="font-bold tabular-nums text-slate-900">{{ formatNumber(item.count) }}</span>
                  </li>
                </ul>
                <p
                  v-else
                  class="mt-5 text-sm text-slate-500"
                >
                  No form submissions are recorded yet.
                </p>
              </article>

              <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <h3 class="font-extrabold text-slate-950">
                      Newsletter audience
                    </h3>
                    <p class="mt-1 text-xs text-slate-500">
                      Subscriber records from the database
                    </p>
                  </div>
                  <span class="rounded-xl bg-blue-50 px-3 py-2 text-sm font-black text-blue-800">{{ formatNumber(analytics.subscribers.active) }} active</span>
                </div>
                <p class="mt-6 text-3xl font-black tracking-tight text-slate-950">
                  {{ formatNumber(analytics.subscribers.total) }}
                </p>
                <p class="mt-1 text-xs text-slate-500">
                  Total subscriber records, including inactive subscriptions
                </p>
              </article>
            </section>

            <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 class="font-extrabold text-slate-950">
                    Submission inbox
                  </h3>
                  <p class="mt-1 text-xs text-slate-500">
                    Review recent contact, volunteer, partnership, and newsletter submissions
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <select
                    v-model="submissionFilter"
                    class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
                    aria-label="Filter submissions by type"
                  >
                    <option value="all">
                      All submission types
                    </option>
                    <option value="contact">
                      Contact
                    </option>
                    <option value="volunteer">
                      Volunteer
                    </option>
                    <option value="partnership">
                      Partnership
                    </option>
                    <option value="newsletter">
                      Newsletter
                    </option>
                  </select>
                  <button
                    class="rounded-lg bg-[#0A3B5F] px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                    type="button"
                    :disabled="!selectedRecipients.length"
                    @click="openBulkEmailComposer($event)"
                  >
                    Compose email<span v-if="selectedRecipients.length"> ({{ selectedRecipients.length }})</span>
                  </button>
                </div>
              </div>
              <p class="mb-3 text-xs text-slate-500">
                Select recipients to compose a bulk email. Recipients are added as BCC; review and send from your mail app.
              </p>
              <div
                v-if="visibleSubmissions.length"
                class="overflow-x-auto"
              >
                <table class="w-full min-w-[680px] text-left text-sm">
                  <thead class="text-[10px] uppercase tracking-wider text-slate-500">
                    <tr>
                      <th class="pb-2 pr-3 font-bold">
                        <input
                          type="checkbox"
                          class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                          :checked="allVisibleSubmissionsSelected"
                          aria-label="Select all submissions currently shown"
                          @change="toggleAllVisibleSubmissions"
                        >
                      </th>
                      <th class="pb-2 pr-4 font-bold">
                        Type
                      </th>
                      <th class="pb-2 pr-4 font-bold">
                        Name / email
                      </th>
                      <th class="pb-2 pr-4 text-right font-bold">
                        Received
                      </th>
                      <th class="pb-2 text-right font-bold">
                        &nbsp;
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr
                      v-for="record in visibleSubmissions"
                      :key="record.key"
                      class="transition hover:bg-slate-50"
                    >
                      <td class="py-2.5 pr-3">
                        <input
                          type="checkbox"
                          class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                          :checked="selectedSubmissionKeys.includes(record.key)"
                          :disabled="!isValidEmail(record.email)"
                          :aria-label="`Select ${record.name || record.email || 'submission'} for email`"
                          @change="toggleSubmissionSelection(record.key)"
                        >
                      </td>
                      <td class="py-2.5 pr-4">
                        <span class="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold capitalize text-blue-800">
                          {{ record.type }}
                        </span>
                      </td>
                      <td class="max-w-56 py-2.5 pr-4">
                        <span class="block truncate text-sm font-semibold text-slate-800">
                          {{ record.name || '—' }}
                        </span>
                        <span class="block break-all text-xs text-slate-500">
                          {{ record.email || '—' }}
                        </span>
                      </td>
                      <td class="whitespace-nowrap py-2.5 pr-4 text-right text-xs text-slate-500">
                        {{ formatDateTime(record.receivedAt) }}
                      </td>
                      <td class="py-2.5 text-right">
                        <button
                          class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                          type="button"
                          @click="openSubmission(record, $event)"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p
                v-else
                class="rounded-xl border border-dashed border-slate-300 p-5 text-sm text-slate-500"
              >
                No submissions match this filter yet.
              </p>
            </section>

            <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 class="font-extrabold text-slate-950">
                    Recently updated content
                  </h3>
                  <p class="mt-1 text-xs text-slate-500">
                    Latest CMS changes in the database
                  </p>
                </div>
                <RouterLink
                  class="text-xs font-bold text-blue-700 hover:underline"
                  to="/admin/analytics?tab=content"
                >
                  Open content studio
                </RouterLink>
              </div>
              <div
                v-if="analytics.content.recent.length"
                class="overflow-x-auto"
              >
                <table class="w-full min-w-[560px] text-left text-sm">
                  <thead class="text-[10px] uppercase tracking-wider text-slate-500">
                    <tr>
                      <th class="pb-2 pr-4 font-bold">
                        Title
                      </th>
                      <th class="pb-2 pr-4 font-bold">
                        Collection
                      </th>
                      <th class="pb-2 pr-4 font-bold">
                        Status
                      </th>
                      <th class="pb-2 text-right font-bold">
                        Updated
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr
                      v-for="record in analytics.content.recent"
                      :key="`${record.collection}-${record.slug}`"
                    >
                      <td class="max-w-sm truncate py-3 pr-4 font-semibold text-slate-800">
                        {{ record.title }}
                      </td>
                      <td class="py-3 pr-4 text-slate-600">
                        {{ collectionLabel(record.collection) }}
                      </td>
                      <td class="py-3 pr-4">
                        <span
                          class="rounded-full px-2.5 py-1 text-[10px] font-bold"
                          :class="record.is_published ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'"
                        >
                          {{ record.is_published ? 'Published' : 'Draft' }}
                        </span>
                      </td>
                      <td class="py-3 text-right text-xs text-slate-500">
                        {{ formatDateTime(record.updated_at) }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p
                v-else
                class="rounded-xl border border-dashed border-slate-300 p-5 text-sm text-slate-500"
              >
                No site content records are available yet. Import content in Content Studio to begin tracking publishing activity.
              </p>
            </section>
          </template>
        </main>
      </div>
    </section>
    <p
      v-else-if="authChecked"
      class="m-4 rounded-2xl border border-slate-200 bg-white p-5 text-slate-600 sm:m-6"
    >
      Checking administrator access…
    </p>
    <Teleport to="body">
      <div
        v-if="selectedSubmission"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="submission-dialog-title"
        tabindex="-1"
        @click.self="closeSubmission"
        @keydown.esc.stop.prevent="closeSubmission"
      >
        <section class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
          <div class="flex items-start justify-between gap-4">
            <div class="min-w-0">
              <span class="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold capitalize text-blue-800">
                {{ selectedSubmission.type }}
              </span>
              <h2
                id="submission-dialog-title"
                class="mt-3 truncate text-xl font-black text-slate-950"
              >
                {{ selectedSubmission.name || selectedSubmission.email || 'Submission details' }}
              </h2>
              <p class="mt-1 break-all text-sm text-slate-600">
                {{ selectedSubmission.email || 'No email address provided' }}
              </p>
            </div>
            <button
              ref="closeSubmissionButton"
              class="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              type="button"
              aria-label="Close submission details"
              @click="closeSubmission"
            >
              Close
            </button>
          </div>

          <dl class="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div v-if="selectedSubmission.phone">
              <dt class="text-xs font-bold uppercase tracking-wide text-slate-500">
                Phone
              </dt>
              <dd class="mt-1 text-slate-800">
                {{ selectedSubmission.phone }}
              </dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-slate-500">
                Received
              </dt>
              <dd class="mt-1 text-slate-800">
                {{ formatDateTime(selectedSubmission.receivedAt) }}
              </dd>
            </div>
          </dl>

          <div class="mt-5">
            <h3 class="text-sm font-bold text-slate-900">
              Submission details
            </h3>
            <p class="mt-2 whitespace-pre-wrap break-words rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-700">
              {{ submissionDetails(selectedSubmission) }}
            </p>
          </div>

          <div class="mt-6 flex justify-end">
            <button
              v-if="isValidEmail(selectedSubmission.email)"
              class="rounded-lg bg-[#0A3B5F] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
              type="button"
              @click="openSingleEmailComposer(selectedSubmission, $event)"
            >
              Email user
            </button>
          </div>
        </section>
      </div>
      <div
        v-if="emailDraft"
        class="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-composer-title"
        tabindex="-1"
        @click.self="closeEmailComposer"
        @keydown.esc.stop.prevent="closeEmailComposer"
      >
        <section
          class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
        >
          <div class="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2
                id="email-composer-title"
                class="text-xl font-black text-slate-950"
              >
                Compose email
              </h2>
              <p class="mt-1 text-sm text-slate-500">
                Open a draft in Gmail or your default mail app, then review and send it.
              </p>
            </div>
            <button
              class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              type="button"
              @click="closeEmailComposer"
            >
              Close
            </button>
          </div>

          <div class="block text-xs font-bold uppercase tracking-wide text-slate-600">
            {{ emailDraft.mode === 'bulk' ? `BCC (${emailDraft.recipients.length})` : 'To' }}
            <div class="mt-1 max-h-20 overflow-y-auto break-all rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-normal normal-case text-slate-700">
              {{ emailDraft.recipients.join(', ') }}
            </div>
          </div>

          <label class="mt-4 block text-xs font-bold uppercase tracking-wide text-slate-600">
            Subject
            <input
              ref="emailSubjectInput"
              v-model="emailDraft.subject"
              class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal normal-case text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              type="text"
              maxlength="200"
              placeholder="Add an email subject"
            >
          </label>

          <label class="mt-4 block text-xs font-bold uppercase tracking-wide text-slate-600">
            Message
            <textarea
              v-model="emailDraft.body"
              class="mt-1 min-h-48 w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal normal-case leading-6 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              maxlength="10000"
              placeholder="Write your message..."
            />
          </label>

          <div class="mt-5 flex flex-wrap justify-end gap-2">
            <button
              class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              type="button"
              @click="closeEmailComposer"
            >
              Cancel
            </button>
            <a
              class="rounded-lg bg-[#0A3B5F] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
              :class="emailDraft.body.trim() ? '' : 'pointer-events-none opacity-50'"
              :href="emailDraft.body.trim() ? emailDraftUrls.gmail : undefined"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Gmail
            </a>
            <a
              class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              :class="emailDraft.body.trim() ? '' : 'pointer-events-none opacity-50'"
              :href="emailDraft.body.trim() ? emailDraftUrls.defaultMailApp : undefined"
            >
              Default mail app
            </a>
          </div>
        </section>
      </div>
    </Teleport>
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { cmsClient, contentCollections } from '@/lib/cms'
import { loadAdminAnalytics, updateAdminImpactMetric } from '@/services/adminAnalytics'

defineProps({
  embedded: {
    type: Boolean,
    default: false,
  },
})

const router = useRouter()
const user = ref(null)
const authChecked = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const notice = ref('')
const analytics = ref({
  generatedAt: '',
  impactMetrics: [],
  metricHistory: [],
  content: { total: 0, published: 0, drafts: 0, updatedLast30Days: 0, byCollection: [], recent: [] },
  donations: { completed: 0, completedLast30Days: 0, completedPrevious30Days: 0, totalsByCurrency: [] },
  submissions: { total: 0, last30Days: 0, previous30Days: 0, byType: [], recent: [] },
  subscribers: { total: 0, active: 0 },
  monthly: [],
})
const metricDrafts = ref({})
const savingMetric = ref('')
const selectedMetric = ref('families_reached')
const submissionFilter = ref('all')
const selectedSubmissionKeys = ref([])
const selectedSubmission = ref(null)
const closeSubmissionButton = ref(null)
const submissionModalOpener = ref(null)
const emailDraft = ref(null)
const emailSubjectInput = ref(null)
const emailComposerOpener = ref(null)
const chartGrid = [{ y: 30 }, { y: 85 }, { y: 140 }, { y: 195 }]
const impactGrid = [{ y: 25 }, { y: 75 }, { y: 125 }, { y: 175 }]
let refreshTimer = null

const monthlyMaximum = computed(() => Math.max(
  1,
  ...analytics.value.monthly.flatMap((month) => [month.donations, month.submissions, month.contentUpdates])
))
const monthTicks = computed(() => analytics.value.monthly
  .map((item, index) => ({ month: item.month, index }))
  .filter((item, index) => index % 2 === 0 || index === analytics.value.monthly.length - 1))
const selectedMetricHistory = computed(() => {
  const rows = analytics.value.metricHistory.filter((item) => item.metric_key === selectedMetric.value)
  return rows.slice(-24)
})
const selectedMetricLabel = computed(() =>
  analytics.value.impactMetrics.find((metric) => metric.metric_key === selectedMetric.value)?.label || 'Impact figure'
)
const impactMaximum = computed(() => Math.max(1, ...selectedMetricHistory.value.map((item) => Number(item.value))))
const impactTicks = computed(() => selectedMetricHistory.value
  .map((item, index) => ({ ...item, index }))
  .filter((item, index, rows) => index === 0 || index === rows.length - 1 || (rows.length > 8 && index % 4 === 0)))
const impactLine = computed(() => selectedMetricHistory.value
  .map((item, index) => `${impactX(index)},${impactY(item.value)}`)
  .join(' '))
const visibleSubmissions = computed(() => {
  const rows = analytics.value.submissions.recent || []
  return submissionFilter.value === 'all'
    ? rows
    : rows.filter((row) => row.type === submissionFilter.value)
})
const allVisibleSubmissionsSelected = computed(() =>
  visibleSubmissions.value.some((row) => isValidEmail(row.email))
  && visibleSubmissions.value
    .filter((row) => isValidEmail(row.email))
    .every((row) => selectedSubmissionKeys.value.includes(row.key))
)
const selectedRecipients = computed(() => {
  const selectedKeys = new Set(selectedSubmissionKeys.value)
  const seenEmails = new Set()
  return (analytics.value.submissions.recent || []).filter((row) => {
    if (!selectedKeys.has(row.key) || !isValidEmail(row.email)) return false
    const normalizedEmail = row.email.trim().toLowerCase()
    if (seenEmails.has(normalizedEmail)) return false
    seenEmails.add(normalizedEmail)
    return true
  })
})
const emailDraftUrls = computed(() => {
  if (!emailDraft.value) return { gmail: '', defaultMailApp: '' }

  const draft = emailDraft.value
  const recipientQuery = draft.mode === 'bulk'
    ? `bcc=${encodeURIComponent(draft.recipients.join(','))}`
    : `to=${encodeURIComponent(draft.recipients[0])}`
  const subjectQuery = `su=${encodeURIComponent(draft.subject)}`
  const bodyQuery = `body=${encodeURIComponent(draft.body)}`
  const gmailQuery = new URLSearchParams({
    view: 'cm',
    fs: '1',
    [draft.mode === 'bulk' ? 'bcc' : 'to']: draft.mode === 'bulk'
      ? draft.recipients.join(',')
      : draft.recipients[0],
    su: draft.subject,
    body: draft.body,
  })

  return {
    gmail: `https://mail.google.com/mail/?${gmailQuery.toString()}`,
    defaultMailApp: `mailto:${draft.mode === 'single' ? encodeURIComponent(draft.recipients[0]) : ''}?${recipientQuery.startsWith('bcc=') ? `${recipientQuery}&` : ''}${subjectQuery}&${bodyQuery}`,
  }
})

onMounted(async () => {
  if (!cmsClient) {
    authChecked.value = true
    return
  }
  try {
    const { data, error } = await cmsClient.auth.getSession()
    if (error) throw error
    if (data.session?.user?.app_metadata?.role !== 'admin') {
      await router.replace('/admin')
      return
    }
    user.value = data.session.user
    await loadDashboard()
    refreshTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible' && !savingMetric.value) loadDashboard()
    }, 30000)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : String(error)
  } finally {
    authChecked.value = true
  }
})

onBeforeUnmount(() => {
  if (refreshTimer) window.clearInterval(refreshTimer)
})

async function loadDashboard() {
  if (!user.value || loading.value) return
  loading.value = true
  errorMessage.value = ''
  try {
    const result = await loadAdminAnalytics()
    analytics.value = result
    if (!metricDrafts.value || !Object.keys(metricDrafts.value).length) syncMetricDrafts(result.impactMetrics)
    if (!result.impactMetrics.some((metric) => metric.metric_key === selectedMetric.value)) {
      selectedMetric.value = result.impactMetrics[0]?.metric_key || ''
    }
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : String(error)
  } finally {
    loading.value = false
  }
}

function syncMetricDrafts(metrics) {
  metricDrafts.value = Object.fromEntries(metrics.map((metric) => [
    metric.metric_key,
    { value: Number(metric.value), display_suffix: metric.display_suffix || '' },
  ]))
}

async function saveMetric(metric) {
  const draft = metricDrafts.value[metric.metric_key]
  if (!draft || !Number.isSafeInteger(draft.value) || draft.value < 0) {
    errorMessage.value = 'Impact figure values must be non-negative whole numbers.'
    return
  }

  savingMetric.value = metric.metric_key
  errorMessage.value = ''
  notice.value = ''
  try {
    await updateAdminImpactMetric(metric.metric_key, draft.value, draft.display_suffix)
    await loadDashboard()
    syncMetricDrafts(analytics.value.impactMetrics)
    notice.value = `${metric.label} was updated. The public homepage will refresh automatically.`
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : String(error)
  } finally {
    savingMetric.value = ''
  }
}

async function signOut() {
  const { error } = await cmsClient.auth.signOut()
  if (error) {
    errorMessage.value = error.message
    return
  }
  user.value = null
  await router.replace('/admin')
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString()
}

function formatDateTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

function submissionDetails(record) {
  const metadata = record.metadata && typeof record.metadata === 'object'
    ? Object.entries(record.metadata)
      .filter(([key, value]) => typeof value === 'string'
        && value.trim()
        && !/(password|passcode|secret|token|api[_ -]?key|credential|authorization)/i.test(key))
      .map(([key, value]) => `${key.replace(/_/g, ' ')}: ${value}`)
    : []
  const details = [record.subject, record.message, ...metadata]
    .filter(Boolean)
    .join('\n')
    .replace(/\b(password|passcode|secret|access[_ -]?token|api[_ -]?key|credential|authorization)\b(\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi, '$1$2[redacted]')
  return details || 'No additional details provided.'
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

function toggleSubmissionSelection(key) {
  selectedSubmissionKeys.value = selectedSubmissionKeys.value.includes(key)
    ? selectedSubmissionKeys.value.filter((selectedKey) => selectedKey !== key)
    : [...selectedSubmissionKeys.value, key]
}

function toggleAllVisibleSubmissions(event) {
  const visibleKeys = visibleSubmissions.value
    .filter((row) => isValidEmail(row.email))
    .map((row) => row.key)
  const selectedKeys = new Set(selectedSubmissionKeys.value)

  if (event.target.checked) {
    visibleKeys.forEach((key) => selectedKeys.add(key))
  } else {
    visibleKeys.forEach((key) => selectedKeys.delete(key))
  }
  selectedSubmissionKeys.value = [...selectedKeys]
}

async function openSubmission(record, event) {
  submissionModalOpener.value = event.currentTarget
  selectedSubmission.value = record
  await nextTick()
  closeSubmissionButton.value?.focus()
}

function closeSubmission() {
  selectedSubmission.value = null
  nextTick(() => submissionModalOpener.value?.focus())
}

async function openSingleEmailComposer(record, event) {
  if (!isValidEmail(record?.email)) return
  emailComposerOpener.value = event.currentTarget
  emailDraft.value = {
    mode: 'single',
    recipients: [record.email.trim()],
    subject: `Following up on your ${record.type} submission`,
    body: '',
  }
  await nextTick()
  emailSubjectInput.value?.focus()
}

async function openBulkEmailComposer(event) {
  if (!selectedRecipients.value.length) return
  emailComposerOpener.value = event.currentTarget
  emailDraft.value = {
    mode: 'bulk',
    recipients: selectedRecipients.value.map((row) => row.email.trim()),
    subject: '',
    body: '',
  }
  await nextTick()
  emailSubjectInput.value?.focus()
}

function closeEmailComposer() {
  emailDraft.value = null
  nextTick(() => emailComposerOpener.value?.focus())
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date)
}

function formatMonth(value) {
  const date = new Date(`${value}-01T00:00:00Z`)
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat(undefined, { month: 'short', timeZone: 'UTC' }).format(date)
}

function collectionLabel(key) {
  return contentCollections.find((collection) => collection.key === key)?.label || key.replace(/_/g, ' ')
}

function collectionPercentage(count) {
  const total = analytics.value.content.total
  return total ? Math.max(0, Math.min(100, (count / total) * 100)) : 0
}

function comparisonText(current, previous) {
  if (previous === 0) return current ? `${formatNumber(current)} new` : 'No activity'
  const change = Math.round(((current - previous) / previous) * 100)
  return `${change > 0 ? '+' : ''}${change}% vs previous 30 days`
}

function chartX(index) {
  const last = Math.max(1, analytics.value.monthly.length - 1)
  return 44 + (index / last) * 660
}

function chartY(value) {
  return 195 - (Number(value) / monthlyMaximum.value) * 165
}

function monthlyLine(key) {
  return analytics.value.monthly
    .map((item, index) => `${chartX(index)},${chartY(item[key])}`)
    .join(' ')
}

function impactX(index) {
  const last = Math.max(1, selectedMetricHistory.value.length - 1)
  return 44 + (index / last) * 660
}

function impactY(value) {
  return 175 - (Number(value) / impactMaximum.value) * 150
}
</script>
