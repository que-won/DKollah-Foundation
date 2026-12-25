<template>
  <main :class="embedded ? 'min-h-0 bg-transparent py-0 text-slate-900' : 'min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100 py-0 text-slate-900'">
    <div class="w-full">
      <header v-if="!user && !embedded" class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 shadow-sm sm:px-7">
        <div>
          <p class="text-[10px] font-extrabold uppercase tracking-[0.22em] text-blue-700 sm:text-xs">
            DKollah Foundation
          </p>
          <div class="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 class="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Content studio</h1>
            <span class="hidden text-slate-300 sm:inline">/</span>
            <p class="hidden text-sm text-slate-600 sm:block">Manage your public website content</p>
          </div>
        </div>
        <RouterLink class="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#0A3B5F]" to="/">
          Visit website
        </RouterLink>
      </header>

      <section
        v-if="!user && !embedded"
        class="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:px-10"
      >
        <div class="hidden lg:block">
          <span class="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0A3B5F] shadow-sm">
            <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Secure administrator access
          </span>
          <h2 class="mt-6 max-w-xl text-4xl font-black leading-tight tracking-tight text-slate-950 xl:text-5xl">
            Manage your website with confidence.
          </h2>
          <p class="mt-4 max-w-lg text-base leading-7 text-slate-600">
            Sign in to update programs, projects, stories, and the pages visitors see across the DKollah Foundation website.
          </p>
          <div class="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-slate-600">
            <span class="rounded-xl border border-slate-200 bg-white/80 px-4 py-3 shadow-sm">Content publishing</span>
            <span class="rounded-xl border border-slate-200 bg-white/80 px-4 py-3 shadow-sm">Website management</span>
          </div>
        </div>

        <section class="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
          <div class="mb-6">
            <span class="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
              <img
                class="h-full w-full object-contain p-1"
                src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg"
                alt="DKollah Foundation logo"
              >
            </span>
            <p class="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">Administrator portal</p>
            <h2 class="mt-1 text-2xl font-black tracking-tight text-slate-950">Welcome back</h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">Sign in with your authorized administrator account.</p>
          </div>
          <p
            v-if="!cmsClient"
            class="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm leading-5 text-amber-900"
            role="alert"
          >
            Supabase is not configured. Set <code class="font-bold">VITE_SUPABASE_URL</code> and
            <code class="font-bold">VITE_SUPABASE_PUBLISHABLE_KEY</code> in your deployment environment, then rebuild the site.
          </p>
          <p v-if="errorMessage" class="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm leading-5 text-rose-800" role="alert">
            {{ errorMessage }}
          </p>
          <form class="space-y-5" data-no-enhance="true" @submit.prevent="signIn">
            <label class="block text-sm font-bold text-slate-800">
              Email address
              <input
                v-model.trim="email"
                class="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                name="email"
                autocomplete="username"
                type="email"
                placeholder="admin@example.org"
                required
              >
            </label>
            <label class="block text-sm font-bold text-slate-800">
              Password
              <span class="relative mt-2 block">
                <input
                  v-model="password"
                  class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-16 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  name="password"
                  autocomplete="current-password"
                  :type="passwordVisible ? 'text' : 'password'"
                  placeholder="Enter your password"
                  required
                >
                <button
                  class="absolute inset-y-0 right-3 my-auto h-8 rounded-md px-2 text-xs font-bold text-slate-500 transition hover:bg-slate-100 hover:text-[#0A3B5F]"
                  type="button"
                  :aria-label="passwordVisible ? 'Hide password' : 'Show password'"
                  @click="passwordVisible = !passwordVisible"
                >
                  {{ passwordVisible ? 'Hide' : 'Show' }}
                </button>
              </span>
            </label>
            <button
              class="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A3B5F] px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#062B43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="busy || !cmsClient"
              type="submit"
            >
              <svg v-if="busy" class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              {{ busy ? 'Signing in…' : 'Sign in to dashboard' }}
            </button>
          </form>
          <p class="mt-6 border-t border-slate-100 pt-5 text-center text-xs leading-5 text-slate-500">
            Access is limited to accounts granted the administrator role.
          </p>
        </section>
      </section>

      <section
        v-else-if="user"
        :class="embedded ? 'min-h-0 border-0 bg-transparent shadow-none' : 'grid min-h-0 gap-0 border-0 bg-white shadow-none lg:h-screen lg:grid-cols-[250px_minmax(0,1fr)] lg:overflow-hidden'"
      >
        <aside v-if="!embedded" class="flex flex-col bg-[#0A3B5F] px-3 py-4 text-white shadow-xl sm:px-4 lg:sticky lg:top-0 lg:h-screen lg:self-start lg:overflow-y-auto">
          <div class="mb-5 flex items-center gap-3 px-2 py-2">
            <span class="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white shadow-sm">
              <img
                class="h-full w-full object-contain p-1"
                src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg"
                alt="DKollah Foundation logo"
              >
            </span>
            <div class="min-w-0">
              <p class="truncate text-sm font-extrabold">DKollah Foundation</p>
              <p class="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">Admin workspace</p>
            </div>
          </div>
          <h2 class="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-100">Content collections</h2>
          <nav class="mb-4 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0" aria-label="Content collections">
            <button
              v-for="collection in contentCollections"
              :key="collection.key"
              class="group flex shrink-0 items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-sm font-semibold transition lg:mb-1 lg:w-full lg:py-3"
              :class="selectedCollection === collection.key ? 'bg-white text-[#0A3B5F] shadow-md' : 'text-blue-50 hover:bg-white/10'"
              type="button"
              :aria-current="selectedCollection === collection.key ? 'page' : undefined"
              @click="selectCollection(collection.key)"
            >
              <span
                class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-black"
                :class="selectedCollection === collection.key ? 'bg-blue-100 text-[#0A3B5F]' : 'bg-white/15 text-white'"
              >
                {{ collection.label.charAt(0) }}
              </span>
              <span class="min-w-0 flex-1 truncate">{{ collection.label }}</span>
              <span class="text-xs tabular-nums" :class="selectedCollection === collection.key ? 'text-blue-700' : 'text-blue-100'">
                {{ collectionRecords[collection.key]?.length ?? '—' }}
              </span>
            </button>
          </nav>
          <RouterLink
            class="mb-2 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            to="/admin/website?module=banners"
          >
            <span>Banner management</span>
            <svg class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </RouterLink>
          <RouterLink
            class="mb-2 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            to="/admin/analytics"
          >
            <span>Analytics dashboard</span>
            <svg class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </RouterLink>
          <RouterLink
            class="mt-6 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-sm font-bold text-white transition hover:bg-white/20 lg:mt-auto"
            to="/admin/website"
          >
            <span>Website management</span>
            <svg class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </RouterLink>
        </aside>

        <section class="min-w-0" :class="embedded ? 'bg-transparent' : 'bg-slate-50 lg:min-h-0 lg:overflow-y-auto'">
          <nav
            v-if="embedded"
            class="mb-4 flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2"
            aria-label="Content collections"
          >
            <button
              v-for="collection in contentCollections"
              :key="collection.key"
              class="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold transition"
              :class="selectedCollection === collection.key ? 'bg-[#0A3B5F] text-white' : 'text-slate-600 hover:bg-slate-100'"
              type="button"
              :aria-current="selectedCollection === collection.key ? 'page' : undefined"
              @click="selectCollection(collection.key)"
            >
              {{ collection.label }}
              <span class="ml-1 text-xs opacity-75">{{ collectionRecords[collection.key]?.length ?? '—' }}</span>
            </button>
          </nav>
          <header class="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-6 py-3 sm:px-8 lg:px-10">
            <label class="flex min-w-[220px] flex-1 items-center gap-3 rounded-xl bg-slate-100 px-4 py-2.5 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-200">
              <svg class="h-5 w-5 shrink-0 text-slate-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M8.5 3a5.5 5.5 0 103.478 9.762l3.63 3.63a1 1 0 001.414-1.414l-3.63-3.63A5.5 5.5 0 008.5 3zM5 8.5a3.5 3.5 0 117 0 3.5 3.5 0 01-7 0z" clip-rule="evenodd" />
              </svg>
              <input
                v-model.trim="search"
                class="w-full border-0 bg-transparent p-0 text-sm outline-none placeholder:text-slate-500 focus:ring-0"
                type="search"
                placeholder="Search this collection"
                aria-label="Search content"
              >
            </label>
            <div v-if="!embedded" class="ml-auto flex items-center gap-2 sm:gap-3">
              <div class="hidden text-right sm:block">
                <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Administrator</p>
                <p class="max-w-48 truncate text-xs font-semibold text-slate-800">{{ user.email }}</p>
              </div>
              <span class="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-black text-[#0A3B5F]">
                {{ user.email?.charAt(0).toUpperCase() || 'A' }}
              </span>
              <button
                class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                type="button"
                @click="signOut"
              >
                Sign out
              </button>
            </div>
          </header>

          <div class="p-4 sm:p-6 lg:p-8">
            <div class="mb-6 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div>
                <p class="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">Content workspace</p>
                <h2 class="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{{ selectedLabel }}</h2>
                <p class="mt-1 text-sm text-slate-600">Manage entries, or export all programs, projects, and news as an image-free PDF reference.</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button
                  class="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                  :disabled="busy"
                  type="button"
                  @click="importAllDefaults"
                >
                  {{ busy ? 'Importing…' : 'Import all site content' }}
                </button>
                <button
                  class="rounded-xl border border-[#0A3B5F] bg-white px-4 py-2.5 text-sm font-bold text-[#0A3B5F] transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
                  :disabled="busy || exportingPdf"
                  type="button"
                  title="Opens the print dialog; choose Save as PDF to download."
                  @click="exportContentPdf"
                >
                  {{ exportingPdf ? 'Preparing PDF…' : 'Download content PDF' }}
                </button>
                <button
                  class="rounded-xl bg-[#0A3B5F] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#062B43] disabled:opacity-60"
                  :disabled="busy"
                  type="button"
                  @click="newItem"
                >
                  Add content
                </button>
              </div>
            </div>

            <section class="mb-6 grid gap-3 sm:grid-cols-3" aria-label="Website content summary">
              <article
                v-for="metric in workspaceMetrics"
                :key="metric.label"
                class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <p class="text-xs font-bold uppercase tracking-wider text-slate-500">{{ metric.label }}</p>
                <p class="mt-2 text-3xl font-black tracking-tight text-slate-950">{{ metric.value }}</p>
                <p class="mt-1 text-xs text-slate-500">{{ metric.description }}</p>
              </article>
            </section>

          <p
            v-if="notice"
            class="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
          >
            {{ notice }}
          </p>
          <p
            v-if="errorMessage"
            class="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-800"
          >
            {{ errorMessage }}
          </p>

          <section class="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-extrabold text-slate-900">Manage {{ selectedLabel.toLowerCase() }}</h3>
                <p class="mt-1 text-xs text-slate-500">{{ records.length }} total entries in this collection</p>
              </div>
              <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">{{ filteredRecords.length }} shown</span>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <select v-model="publicationFilter" class="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm" aria-label="Filter by publication status">
                <option value="all">All publication statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
              <select
                v-if="hasWorkflowStatus"
                v-model="workflowFilter"
                class="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                aria-label="Filter by project status"
              >
                <option value="all">All {{ workflowStatusLabel.toLowerCase() }} values</option>
                <option v-for="status in workflowStatuses" :key="status" :value="status">{{ status }}</option>
              </select>
            </div>
          </section>
          <div>
            <div>
              <p
                v-if="busy"
                class="py-8 text-center text-slate-500"
              >
                Loading content…
              </p>
              <div
                v-else-if="!filteredRecords.length"
                class="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center"
              >
                <p class="text-sm leading-6 text-slate-600">
                  {{ records.length ? 'No entries match the current filters.' : `No ${selectedLabel.toLowerCase()} entries are in the database yet.` }}
                </p>
                <button
                  v-if="!records.length"
                  class="mt-4 rounded-xl bg-[#0A3B5F] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#062B43] disabled:cursor-not-allowed disabled:opacity-60"
                  :disabled="busy"
                  type="button"
                  @click="importSelectedDefaults"
                >
                  {{ busy ? 'Importing…' : `Import existing ${selectedLabel.toLowerCase()} data` }}
                </button>
              </div>
              <ul
                v-else
                class="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3"
              >
                <li
                  v-for="record in filteredRecords"
                  :key="record.slug"
                  class="min-w-0"
                >
                  <article
                    class="group h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                    :class="draft.slug === record.slug ? 'border-sky-400 ring-2 ring-sky-100' : 'border-slate-200 hover:border-blue-200'"
                  >
                    <button class="block w-full text-left" type="button" :aria-label="`Edit ${record.title}`" @click="editRecord(record)">
                      <div class="relative h-44 overflow-hidden bg-gradient-to-br from-sky-100 to-blue-200">
                        <img
                          v-if="record.content?.image || record.content?.coverImage || record.content?.heroImage"
                          class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          :src="record.content.image || record.content.coverImage || record.content.heroImage"
                          :alt="record.title"
                          loading="lazy"
                        >
                        <div v-else class="grid h-full place-items-center text-4xl font-black text-blue-700/40">
                          {{ record.title.charAt(0).toUpperCase() }}
                        </div>
                        <span class="absolute left-3 top-3 max-w-[65%] truncate rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow-sm">
                          {{ record.content?.category || selectedLabel }}
                        </span>
                        <span
                          class="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold shadow-sm"
                          :class="record.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'"
                        >
                          {{ record.is_published ? 'Published' : 'Draft' }}
                        </span>
                      </div>
                      <div class="px-4 pb-4 pt-4">
                        <h4 class="line-clamp-2 min-h-12 text-lg font-bold leading-6 text-slate-950">{{ record.title }}</h4>
                        <p class="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">
                          {{ contentPreview(record) || 'Add a short description to help visitors understand this content.' }}
                        </p>
                        <span v-if="hasWorkflowStatus" class="mt-3 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">
                          {{ record.content?.status || 'Active' }}
                        </span>
                      </div>
                    </button>
                    <div class="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                      <div class="min-w-0">
                        <p class="truncate text-xs font-semibold text-slate-700">{{ record.content?.author || 'DKollah Foundation' }}</p>
                        <p class="mt-0.5 text-[11px] text-slate-500">Updated {{ formatUpdatedAt(record.updated_at) }}</p>
                      </div>
                      <div class="flex items-center gap-2">
                        <select
                          v-if="hasWorkflowStatus"
                          class="max-w-32 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:opacity-50"
                          :value="record.content?.status || 'Active'"
                          :disabled="busy"
                          :aria-label="`Update ${workflowStatusLabel.toLowerCase()} for ${record.title}`"
                          @change="updateWorkflowStatus(record, $event.target.value)"
                        >
                          <option
                            v-if="!workflowStatuses.includes(record.content?.status || 'Active')"
                            :value="record.content?.status"
                          >
                            {{ record.content?.status }}
                          </option>
                          <option v-for="status in workflowStatuses" :key="status" :value="status">{{ status }}</option>
                        </select>
                        <button
                          v-if="pdfExportCollections.has(selectedCollection)"
                          class="rounded-lg border border-[#0A3B5F] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0A3B5F] transition hover:bg-blue-50"
                          type="button"
                          :aria-label="`Download PDF for ${record.title}`"
                          :title="`Export ${record.title} without images`"
                          @click="exportRecordPdf(record)"
                        >
                          PDF
                        </button>
                        <button
                          class="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                          type="button"
                          :disabled="busy"
                          :aria-label="`${record.is_published ? 'Unpublish' : 'Publish'} ${record.title}`"
                          @click="togglePublication(record)"
                        >
                          {{ record.is_published ? 'Unpublish' : 'Publish' }}
                        </button>
                      </div>
                    </div>
                  </article>
                </li>
              </ul>
            </div>

            <Teleport to="body">
              <div
                v-if="editing"
                class="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="content-editor-title"
                @keydown.esc="editing = false"
              >
                <section class="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl">
                  <header class="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-7">
                    <div class="min-w-0">
                      <p class="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">{{ selectedLabel }}</p>
                      <h2 id="content-editor-title" class="mt-1 text-xl font-black text-slate-950 sm:text-2xl">
                        {{ isNewItem ? 'Create entry' : 'Edit entry' }}
                      </h2>
                      <p class="mt-1 text-sm text-slate-600">Update the details shown on your public website.</p>
                    </div>
                    <div class="flex shrink-0 items-center gap-2">
                      <button
                        v-if="!isNewItem"
                        class="rounded-lg px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
                        type="button"
                        :disabled="busy"
                        @click="deleteItem"
                      >
                        Delete
                      </button>
                      <button
                        class="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                        type="button"
                        aria-label="Close editor"
                        :disabled="busy"
                        @click="editing = false"
                      >
                        <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </header>

                  <form data-no-enhance="true" class="flex min-h-0 flex-1 flex-col" @submit.prevent="saveItem">
                    <div class="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
                      <p v-if="errorMessage" class="rounded-lg bg-rose-50 p-3 text-sm text-rose-800" role="alert">
                        {{ errorMessage }}
                      </p>
                      <div class="grid gap-4 sm:grid-cols-2">
                        <label class="block text-sm font-semibold sm:col-span-2">
                          Title
                          <input
                            v-model.trim="draft.title"
                            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5"
                            required
                            autofocus
                            @input="updateNewSlug"
                          >
                        </label>
                        <label class="block text-sm font-semibold sm:col-span-2">
                          URL slug
                          <input
                            v-model.trim="draft.slug"
                            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5"
                            :pattern="isNewItem ? '[a-z0-9]+(-[a-z0-9]+)*' : undefined"
                            required
                            @input="slugAuto = false"
                          >
                        </label>
                        <label v-if="hasWorkflowStatus" class="block text-sm font-semibold sm:col-span-2">
                          {{ workflowStatusLabel }}
                          <select v-model="draft.workflow_status" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5">
                            <option v-for="status in workflowStatuses" :key="status" :value="status">{{ status }}</option>
                          </select>
                          <span class="mt-1 block font-normal text-slate-500">
                            This controls the project/program lifecycle shown on related public features.
                          </span>
                        </label>
                      </div>
                      <fieldset class="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
                        <legend class="px-1 text-sm font-bold text-slate-800">Content details</legend>
                        <StructuredContentFields v-model="contentDraft" :shape="contentShape" />
                      </fieldset>
                      <label class="block text-sm font-semibold">
                        Publication status
                        <select v-model="draft.is_published" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5">
                          <option :value="false">Draft — hidden from the public site</option>
                          <option :value="true">Published — visible on the public site</option>
                        </select>
                        <span class="mt-1 block font-normal text-slate-500">
                          Published changes appear on the website after saving. Drafts remain private.
                        </span>
                      </label>
                    </div>
                    <footer class="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 bg-white px-5 py-4 sm:px-7">
                      <button
                        class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        type="button"
                        :disabled="busy"
                        @click="editing = false"
                      >
                        Cancel
                      </button>
                      <button
                        class="rounded-lg bg-[#0A3B5F] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0A3B5F] disabled:cursor-not-allowed disabled:opacity-60"
                        :disabled="busy"
                        type="submit"
                      >
                        {{ busy ? 'Saving…' : draft.is_published ? 'Save and publish' : 'Save draft' }}
                      </button>
                    </footer>
                  </form>
                </section>
              </div>
            </Teleport>
          </div>
          </div>
        </section>
      </section>
      <p v-else-if="embedded" class="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        Loading content manager…
      </p>
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import StructuredContentFields from '@/components/admin/StructuredContentFields.vue'
import { cmsClient, contentCollections, contentService } from '@/lib/cms'
import {
  openContentPdfWindow,
  printContentPdf,
} from '@/services/contentPdfExport'
import {
  impactStories,
  newsItems,
  galleryItems,
  teamMembers,
  reports,
  volunteerSteps,
  partnerTypes,
  programs,
  projects,
  historyImageDefaults,
  refreshContentCollection,
} from '@/data/content'

const { embedded } = defineProps({
  embedded: {
    type: Boolean,
    default: false,
  },
})

const defaultsByCollection = {
  programs,
  projects,
  news: newsItems,
  history_images: historyImageDefaults,
  impact_stories: impactStories,
  gallery: galleryItems,
  team: teamMembers,
  reports,
  volunteers: volunteerSteps,
  partners: partnerTypes,
}
const router = useRouter()
const user = ref(null)
const email = ref('')
const password = ref('')
const passwordVisible = ref(false)
const selectedCollection = ref('programs')
const records = ref([])
const collectionRecords = ref({})
const draft = ref({})
const contentDraft = ref({})
const contentShape = ref({})
const editing = ref(false)
const isNewItem = ref(false)
const slugAuto = ref(true)
const busy = ref(false)
const exportingPdf = ref(false)
const notice = ref('')
const errorMessage = ref('')
const search = ref('')
const publicationFilter = ref('all')
const workflowFilter = ref('all')
const workflowStatuses = ['Active', 'Completed', 'Closed', 'Archived', 'Inactive']
const pdfExportCollections = new Set(['programs', 'projects', 'news'])
const hasWorkflowStatus = computed(() => ['programs', 'projects'].includes(selectedCollection.value))
const workflowStatusLabel = computed(() =>
  selectedCollection.value === 'projects' ? 'Project status' : 'Program status'
)
const filteredRecords = computed(() => {
  const query = search.value.toLowerCase()
  return records.value.filter((record) => {
    const matchesSearch = !query || `${record.title} ${record.slug}`.toLowerCase().includes(query)
    const matchesPublication =
      publicationFilter.value === 'all' ||
      (publicationFilter.value === 'published' ? record.is_published : !record.is_published)
    const currentWorkflowStatus = String(record.content?.status || 'Active').toLowerCase()
    const matchesWorkflow =
      !hasWorkflowStatus.value ||
      workflowFilter.value === 'all' ||
      currentWorkflowStatus === workflowFilter.value.toLowerCase()
    return matchesSearch && matchesPublication && matchesWorkflow
  })
})
const selectedLabel = computed(
  () => contentCollections.find((collection) => collection.key === selectedCollection.value)?.label
)
const allCollectionsLoaded = computed(() =>
  contentCollections.every(({ key }) => Array.isArray(collectionRecords.value[key]))
)
const workspaceMetrics = computed(() => {
  const allRecords = contentCollections.flatMap(({ key }) => collectionRecords.value[key] || [])
  const publishedCount = allRecords.filter((record) => record.is_published).length
  const unavailable = allCollectionsLoaded.value ? null : '—'
  return [
    {
      label: 'Total entries',
      value: unavailable ?? allRecords.length,
      description: 'Across all content collections',
    },
    {
      label: 'Published',
      value: unavailable ?? publishedCount,
      description: 'Visible on the public website',
    },
    {
      label: 'Drafts',
      value: unavailable ?? allRecords.length - publishedCount,
      description: 'Not currently published',
    },
  ]
})
const collectionShape = computed(() => {
  const shape = { ...(defaultsByCollection[selectedCollection.value]?.[0] || {}) }
  delete shape.id
  delete shape.slug
  delete shape.title
  delete shape.status
  return shape
})

function emptyContentFromShape(shape) {
  return Object.fromEntries(Object.entries(shape).map(([key, value]) => {
    if (Array.isArray(value)) return [key, []]
    if (typeof value === 'number') return [key, null]
    if (typeof value === 'boolean') return [key, false]
    if (value && typeof value === 'object') return [key, emptyContentFromShape(value)]
    return [key, '']
  }))
}

function setError(error) {
  errorMessage.value = error instanceof Error ? error.message : String(error)
}

function contentPreview(record) {
  const content = record.content || {}
  const value = content.description ||
    content.excerpt ||
    content.summary ||
    content.overview ||
    content.highlight ||
    content.story ||
    content.content
  const preview = Array.isArray(value) ? value.find((item) => typeof item === 'string') : value
  return typeof preview === 'string' ? preview.trim() : ''
}

function formatUpdatedAt(value) {
  if (!value) return 'recently'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'recently'
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date)
}

function clearMessages() {
  notice.value = ''
  errorMessage.value = ''
}

function isAdmin(sessionUser) {
  return sessionUser?.app_metadata?.role === 'admin'
}

async function loadRecords(loadAllCollections = false) {
  clearMessages()
  busy.value = true
  try {
    if (loadAllCollections) {
      const collections = await Promise.all(contentCollections.map(async (collection) => [
        collection.key,
        await contentService.list(collection.key),
      ]))
      collectionRecords.value = Object.fromEntries(collections)
    } else {
      collectionRecords.value = {
        ...collectionRecords.value,
        [selectedCollection.value]: await contentService.list(selectedCollection.value),
      }
    }
    records.value = collectionRecords.value[selectedCollection.value] || []
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function signIn() {
  clearMessages()
  if (!cmsClient) {
    setError('Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY before signing in.')
    return
  }
  busy.value = true
  try {
    const { data, error } = await cmsClient.auth.signInWithPassword({ email: email.value, password: password.value })
    if (error) throw error
    if (!isAdmin(data.user)) {
      await cmsClient.auth.signOut()
      throw new Error('This account does not have the required administrator role.')
    }
    user.value = data.user
    await loadRecords(true)
    await router.replace('/admin/analytics')
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function signOut() {
  clearMessages()
  try {
    const { error } = await cmsClient.auth.signOut()
    if (error) throw error
    user.value = null
    records.value = []
    collectionRecords.value = {}
    editing.value = false
  } catch (error) {
    setError(error)
  }
}

async function selectCollection(collection) {
  selectedCollection.value = collection
  editing.value = false
  search.value = ''
  publicationFilter.value = 'all'
  workflowFilter.value = 'all'
  await loadRecords()
}

function editRecord(record) {
  const content = { ...(record.content || {}) }
  const id = content.id
  const workflowStatus = hasWorkflowStatus.value ? content.status || 'Active' : undefined
  delete content.id
  if (hasWorkflowStatus.value) delete content.status
  contentShape.value = { ...content }
  draft.value = {
    id,
    slug: record.slug,
    title: record.title,
    is_published: record.is_published,
    workflow_status: workflowStatus,
  }
  contentDraft.value = content
  isNewItem.value = false
  slugAuto.value = false
  editing.value = true
  clearMessages()
}

function newItem() {
  draft.value = {
    slug: '',
    title: '',
    is_published: false,
    workflow_status: hasWorkflowStatus.value ? 'Active' : undefined,
  }
  contentShape.value = collectionShape.value
  contentDraft.value = emptyContentFromShape(collectionShape.value)
  isNewItem.value = true
  slugAuto.value = true
  editing.value = true
  clearMessages()
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function updateNewSlug() {
  if (isNewItem.value && slugAuto.value) draft.value.slug = slugify(draft.value.title)
}

async function saveItem() {
  clearMessages()
  const content = { ...contentDraft.value }
  if (hasWorkflowStatus.value) content.status = draft.value.workflow_status || 'Active'

  busy.value = true
  try {
    await contentService.save(
      selectedCollection.value,
      { ...content, id: draft.value.id ?? draft.value.slug, slug: draft.value.slug, title: draft.value.title },
      draft.value.is_published
    )
    await loadRecords()
    await refreshContentCollection(selectedCollection.value)
    notice.value = 'Content saved.'
    editing.value = false
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function togglePublication(record) {
  if (
    record.is_published &&
    !window.confirm(`Unpublish "${record.title}"? It will be hidden from public pages.`)
  ) return

  clearMessages()
  busy.value = true
  const nextStatus = !record.is_published
  try {
    await contentService.setPublished(selectedCollection.value, record.slug, nextStatus)
    records.value = await contentService.list(selectedCollection.value)
    collectionRecords.value = {
      ...collectionRecords.value,
      [selectedCollection.value]: records.value,
    }
    await refreshContentCollection(selectedCollection.value)
    if (draft.value.slug === record.slug) draft.value.is_published = nextStatus
    notice.value = `${record.title} is now ${nextStatus ? 'published' : 'a draft'}.`
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function updateWorkflowStatus(record, nextStatus) {
  const currentStatus = record.content?.status || 'Active'
  if (nextStatus === currentStatus) return

  clearMessages()
  busy.value = true
  try {
    await contentService.save(
      selectedCollection.value,
      {
        ...(record.content || {}),
        id: record.content?.id ?? record.slug,
        slug: record.slug,
        title: record.title,
        status: nextStatus,
      },
      record.is_published
    )
    records.value = await contentService.list(selectedCollection.value)
    collectionRecords.value = {
      ...collectionRecords.value,
      [selectedCollection.value]: records.value,
    }
    await refreshContentCollection(selectedCollection.value)
    notice.value = record.is_published
      ? `${record.title} is now ${nextStatus} and the public site has been refreshed.`
      : `${record.title} is now ${nextStatus}. It remains a private draft.`
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function deleteItem() {
  if (!window.confirm(`Delete “${draft.value.title}”? This cannot be undone.`)) return
  clearMessages()
  busy.value = true
  try {
    await contentService.remove(selectedCollection.value, draft.value.slug)
    await loadRecords()
    await refreshContentCollection(selectedCollection.value)
    editing.value = false
    notice.value = 'Content deleted.'
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function importAllDefaults() {
  clearMessages()
  busy.value = true
  try {
    let importedCount = 0
    for (const collection of contentCollections) {
      const existingRecords = await contentService.list(collection.key)
      const existingSlugs = new Set(existingRecords.map((record) => record.slug))
      const missingItems = (defaultsByCollection[collection.key] || [])
        .filter((item) => !existingSlugs.has(item.slug))

      const collectionImportCount = await contentService.importMissing(collection.key, missingItems)
      importedCount += collectionImportCount
      if (!collectionImportCount && existingRecords.length) {
        await contentService.setCollectionManaged(collection.key)
      }
      await refreshContentCollection(collection.key)
      collectionRecords.value = {
        ...collectionRecords.value,
        [collection.key]: await contentService.list(collection.key),
      }
    }

    records.value = collectionRecords.value[selectedCollection.value] || []
    notice.value = importedCount
      ? `Imported ${importedCount} missing entries across all collections. Existing records were preserved.`
      : 'All existing site content is already imported. No records were changed.'
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function importSelectedDefaults() {
  clearMessages()
  busy.value = true
  const collection = selectedCollection.value
  try {
    const existingRecords = await contentService.list(collection)
    const existingSlugs = new Set(existingRecords.map((record) => record.slug))
    const missingItems = (defaultsByCollection[collection] || [])
      .filter((item) => !existingSlugs.has(item.slug))
    const importedCount = await contentService.importMissing(collection, missingItems)
    const updatedRecords = await contentService.list(collection)

    if (!importedCount && updatedRecords.length) {
      await contentService.setCollectionManaged(collection)
    }
    await refreshContentCollection(collection)

    records.value = updatedRecords
    collectionRecords.value = {
      ...collectionRecords.value,
      [collection]: updatedRecords,
    }
    if (importedCount) {
      notice.value = `Imported ${importedCount} missing ${selectedLabel.value.toLowerCase()} entries. Existing database records were preserved.`
    } else if (updatedRecords.length) {
      notice.value = `Loaded ${updatedRecords.length} existing ${selectedLabel.value.toLowerCase()} entries from the database.`
    } else {
      notice.value = `There is no existing ${selectedLabel.value.toLowerCase()} content to import.`
    }
  } catch (error) {
    setError(error)
  } finally {
    busy.value = false
  }
}

async function exportContentPdf() {
  clearMessages()
  exportingPdf.value = true
  const printWindow = openContentPdfWindow()
  if (!printWindow) {
    errorMessage.value = 'Allow pop-ups for this site to create the PDF.'
    exportingPdf.value = false
    return
  }

  try {
    const groups = await Promise.all([
      { key: 'programs', label: 'Programs' },
      { key: 'projects', label: 'Projects' },
      { key: 'news', label: 'News' },
    ].map(async (collection) => ({
      label: collection.label,
      records: await contentService.list(collection.key),
    })))
    await printContentPdf(printWindow, groups)
    notice.value = 'PDF is ready. Choose “Save as PDF” in the print dialog to download it.'
  } catch (error) {
    printWindow.close()
    setError(error)
  } finally {
    exportingPdf.value = false
  }
}

async function exportRecordPdf(record) {
  clearMessages()
  const printWindow = openContentPdfWindow()
  if (!printWindow) {
    errorMessage.value = 'Allow pop-ups for this site to create the PDF.'
    return
  }

  try {
    await printContentPdf(printWindow, [{
      label: selectedLabel.value,
      records: [record],
    }])
    notice.value = `PDF for “${record.title}” is ready. Choose “Save as PDF” in the print dialog to download it.`
  } catch (error) {
    printWindow.close()
    setError(error)
  }
}

onMounted(async () => {
  if (!cmsClient) return
  const { data, error } = await cmsClient.auth.getSession()
  if (error) {
    setError(error)
    return
  }
  if (isAdmin(data.session?.user)) {
    user.value = data.session.user
    await loadRecords(true)
    if (!embedded) await router.replace('/admin/analytics')
  }
})
</script>
