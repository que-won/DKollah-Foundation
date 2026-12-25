<template>
  <header class="site-navbar">
    <div class="site-navbar__top">
      <RouterLink
        to="/"
        class="site-navbar__brand"
        aria-label="DKollah Foundation home"
      >
        <span
          class="site-navbar__brand-mark"
          aria-hidden="true"
        >
          <img
            src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg"
            alt=""
          >
        </span>
        <span class="site-navbar__brand-name">DKollah Foundation for Hope & Development</span>
      </RouterLink>

      <section class="site-navbar__donate-section">
        <template v-for="item in headerUtilityLinks" :key="item.id || item.to">
          <RouterLink
            v-if="item.linkType === 'internal' && item.target !== '_blank'"
            :to="item.to"
            :class="item.isHighlighted ? 'site-navbar__donate' : 'site-navbar__utility-link'"
          >
            {{ item.label }}
          </RouterLink>
          <a
            v-else
            :href="item.to"
            :target="item.target"
            :rel="item.target === '_blank' ? 'noopener noreferrer' : undefined"
            :class="item.isHighlighted ? 'site-navbar__donate' : 'site-navbar__utility-link'"
          >
            {{ item.label }}
          </a>
        </template>
        <button
          type="button"
          class="site-navbar__login"
          aria-label="Administrator sign in"
          title="Administrator sign in"
          @click="loginDialogOpen = true"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.8" />
            <path d="M5.5 20a6.5 6.5 0 0 1 13 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <span class="sr-only">Administrator sign in</span>
        </button>
      </section>
    </div>

    <nav
      class="site-navbar__bar"
      aria-label="Main navigation"
    >
      <button
        type="button"
        class="site-navbar__search"
        aria-label="Open site search"
        @click="openSearch"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="10.5"
            cy="10.5"
            r="6.2"
            stroke="currentColor"
            stroke-width="2.5"
          />
          <path
            d="M15.2 15.2 21 21"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <button
        type="button"
        class="site-navbar__mobile-toggle"
        :aria-expanded="mobileOpen"
        aria-controls="main-navigation-menu"
        @click="mobileOpen = !mobileOpen"
      >
        Menu
      </button>

      <ul
        id="main-navigation-menu"
        class="site-navbar__sections"
        :class="{ 'is-open': mobileOpen }"
      >
        <li
          v-for="section in navSections"
          :key="section.id"
          class="site-navbar__section"
          @mouseenter="openDropdown = section.id"
          @mouseleave="closeDropdown"
        >
          <button
            type="button"
            class="site-navbar__section-button"
            :class="{ 'is-active': openDropdown === section.id || isSectionActive(section) }"
            :aria-expanded="openDropdown === section.id"
            :aria-controls="`nav-dropdown-${section.id}`"
            @click="handleSectionClick(section)"
          >
            <span>{{ section.label }}</span>
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </button>

          <div
            v-show="openDropdown === section.id"
            :id="`nav-dropdown-${section.id}`"
            class="site-navbar__dropdown"
            role="menu"
            :aria-label="section.label"
          >
            <div
              v-if="currentPageFor(section)"
              class="site-navbar__current"
            >
              <span>Current page</span>
              <strong>{{ currentPageFor(section)?.label }}</strong>
            </div>

            <template
              v-for="item in section.items"
              :key="item.id || item.to"
            >
              <RouterLink
                v-if="item.linkType === 'internal' && item.target !== '_blank'"
                :to="item.to"
                class="site-navbar__dropdown-link"
                :class="{ 'is-current': isCurrentPath(item.to) }"
                role="menuitem"
                @mouseenter="preloadRoute(item.to)"
                @focus="preloadRoute(item.to)"
                @click="closeMobileNav"
              >
                {{ item.label }}
              </RouterLink>
              <a
                v-else
                :href="item.to"
                :target="item.target"
                :rel="item.target === '_blank' ? 'noopener noreferrer' : undefined"
                class="site-navbar__dropdown-link"
                role="menuitem"
                @click="closeMobileNav"
              >
                {{ item.label }}
              </a>
              <template
                v-for="child in item.children"
                :key="child.id"
              >
                <RouterLink
                  v-if="child.linkType === 'internal' && child.target !== '_blank'"
                  :to="child.to"
                  class="site-navbar__dropdown-link site-navbar__dropdown-link--child"
                  :class="{ 'is-current': isCurrentPath(child.to) }"
                  role="menuitem"
                  @mouseenter="preloadRoute(child.to)"
                  @focus="preloadRoute(child.to)"
                  @click="closeMobileNav"
                >
                  {{ child.label }}
                </RouterLink>
                <a
                  v-else
                  :href="child.to"
                  :target="child.target"
                  :rel="child.target === '_blank' ? 'noopener noreferrer' : undefined"
                  class="site-navbar__dropdown-link site-navbar__dropdown-link--child"
                  role="menuitem"
                  @click="closeMobileNav"
                >
                  {{ child.label }}
                </a>
              </template>
            </template>
          </div>
        </li>
      </ul>
    </nav>

    <div
      v-if="searchOpen"
      class="site-search-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-search-title"
      @click.self="closeSearch"
    >
      <div class="site-search-dialog">
        <div class="site-search-dialog__header">
          <div>
            <p
              id="site-search-title"
              class="site-search-dialog__title"
            >
              Search the site
            </p>
            <p
              class="site-search-dialog__subtitle"
            >
              Search across pages, programs, projects, and stories.
            </p>
          </div>
          <button
            aria-label="Close search"
            @click="closeSearch"
          >
            ×
          </button>
        </div>

        <form
          class="site-search-form"
          @submit.prevent="submitSearch"
        >
          <input
            ref="searchInput"
            v-model="searchQuery"
            type="search"
            placeholder="Search for programs, projects, news..."
            class="site-search-input"
            aria-label="Search the site"
            @keydown.enter.prevent="submitSearch"
          >
        </form>

        <div class="site-search-suggestions">
          <p
            class="site-search-suggestions__label"
          >
            Suggestions
          </p>
          <ul class="site-search-suggestions__list">
            <li
              v-for="item in filteredSearchItems"
              :key="item.to"
              class="site-search-suggestion"
            >
              <button
                type="button"
                class="site-search-suggestion__button"
                @click="selectSearch(item)"
              >
                <span class="site-search-suggestion__title">{{ item.title }}</span>
                <span class="site-search-suggestion__meta">{{ item.subtitle }}</span>
              </button>
            </li>
          </ul>
          <p
            v-if="!filteredSearchItems.length"
            class="site-search-empty"
          >
            No matching pages found.
          </p>
        </div>
      </div>
    </div>
    <AdminLoginDialog
      v-if="loginDialogOpen"
      @close="loginDialogOpen = false"
      @authenticated="openAdminDashboard"
    />
  </header>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AdminLoginDialog from '@/components/admin/AdminLoginDialog.vue'
import { programs, projects, impactStories } from '@/data/content'
import { cmsClient } from '@/lib/cms'
import { fetchNavigation } from '@/services/websiteCms'

const route = useRoute()
const router = useRouter()
const openDropdown = ref(null)
const mobileOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)
const loginDialogOpen = ref(false)
let navigationChannel

async function openAdminDashboard() {
  loginDialogOpen.value = false
  await router.push('/admin/analytics')
}

const searchItems = computed(() => [
  ...routeSearchItems.value,
  ...programs.map((program) => ({
    title: program.title,
    subtitle: program.description,
    to: { name: 'ProgramDetail', params: { slug: program.slug } },
  })),
  ...projects.map((project) => ({
    title: project.title,
    subtitle: project.description,
    to: { name: 'ProjectDetail', params: { slug: project.slug } },
  })),
  ...impactStories.map((story) => ({
    title: story.title,
    subtitle: story.category || story.location || 'Impact story',
    to: { name: 'StoryDetail', params: { slug: story.slug } },
  })),
])

const searchIndex = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return searchItems.value.filter((item) => {
    if (!query) return true
    const title = String(item.title).toLowerCase()
    const subtitle = String(item.subtitle).toLowerCase()
    return title.includes(query) || subtitle.includes(query)
  })
})

const filteredSearchItems = computed(() => searchIndex.value.slice(0, 8))

const openSearch = async () => {
  searchOpen.value = true
  await nextTick()
  searchInput.value?.focus()
}

const closeSearch = () => {
  searchOpen.value = false
  searchQuery.value = ''
}

const selectSearch = (item) => {
  router.push(item.to)
  closeSearch()
}

const submitSearch = () => {
  const item = searchIndex.value[0]
  if (item) {
    selectSearch(item)
  }
}

const routeModules = {
  '/about': () => import('../../views/About.vue'),
  '/team': () => import('../../views/Team.vue'),
  '/contact': () => import('../../views/Contact.vue'),
  '/programs': () => import('../../views/Programs.vue'),
  '/projects': () => import('../../views/OurWork.vue'),
  '/impact-stories': () => import('../../views/OurImpact.vue'),
  '/news': () => import('../../views/News.vue'),
  '/reports': () => import('../../views/Report.vue'),
  '/donate': () => import('../../views/Donate.vue'),
  '/volunteer': () => import('../../views/BecomeVolunteer.vue'),
  '/partner': () => import('../../views/Partner.vue'),
}

const preloadRoute = (path) => {
  if (!path || import.meta.env.SSR) return

  const loader = routeModules[path]
  if (loader) {
    loader().catch(() => {})
  }
}

const defaultNavSections = [
  {
    id: 'who-we-are',
    label: 'WHO WE ARE',
    items: [
      { label: 'About Us', to: '/about', linkType: 'internal', target: '_self' },
      { label: 'Our Team', to: '/team', linkType: 'internal', target: '_self' },
      { label: 'Contact', to: '/contact', linkType: 'internal', target: '_self' },
    ],
  },
  {
    id: 'what-we-do',
    label: 'WHAT WE DO',
    items: [
     
      { label: 'Programs', to: '/programs', linkType: 'internal', target: '_self' },
      { label: 'Projects', to: '/projects', linkType: 'internal', target: '_self' },
    ],
  },
  {
    id: 'stories',
    label: 'STORIES',
    items: [
      { label: 'Impact Stories', to: '/impact-stories', linkType: 'internal', target: '_self' },
      { label: 'News', to: '/news', linkType: 'internal', target: '_self' },
      { label: 'Gallery', to: '/gallery', linkType: 'internal', target: '_self' },
    ],
  },
  {
    id: 'research-report',
    label: 'RESEARCH & REPORT',
    items: [
      { label: 'Reports', to: '/reports', linkType: 'internal', target: '_self' },
    ],
  },
  {
    id: 'take-action',
    label: 'TAKE ACTION',
    items: [
      { label: 'Donate', to: '/donate', linkType: 'internal', target: '_self' },
      { label: 'Volunteer', to: '/volunteer', linkType: 'internal', target: '_self' },
      { label: 'Partner With Us', to: '/partner', linkType: 'internal', target: '_self' },
    ],
  },
]

const navSections = ref(defaultNavSections)
const headerUtilityLinks = ref([
  { label: 'News', to: '/news', linkType: 'internal', target: '_self' },
  { label: 'Donate', to: '/donate', linkType: 'internal', target: '_self', isHighlighted: true },
])
const routeSearchItems = computed(() => {
  const links = [
    ...navSections.value.flatMap((section) => section.items.map((item) => ({ ...item, sectionLabel: section.label }))),
    ...headerUtilityLinks.value,
  ]
  const uniqueLinks = new Map()
  links.forEach((item) => {
    if (item.linkType === 'internal' && item.to) {
      uniqueLinks.set(item.to, {
        title: item.label,
        subtitle: item.sectionLabel || 'Website page',
        to: item.to,
      })
      item.children?.forEach((child) => {
        if (child.linkType === 'internal' && child.to) {
          uniqueLinks.set(child.to, {
            title: child.label,
            subtitle: item.label,
            to: child.to,
          })
        }
      })
    }
  })
  return [{ title: 'Home', subtitle: 'Go to homepage', to: '/' }, ...uniqueLinks.values()]
})

async function loadNavigation() {
  if (!cmsClient) return

  try {
    const menus = await fetchNavigation()
    const normalizeMenu = (menu) => {
      const activeItems = menu.items.filter((item) => item.is_enabled)
      const toNavItem = (item, children = []) => ({
        id: item.id,
        label: item.label,
        linkType: item.link_type,
        to: item.link_type === 'internal' ? item.page?.route_path : item.external_url,
        target: item.target,
        isHighlighted: item.is_highlighted,
        children,
      })
      return {
        id: menu.slug,
        label: menu.label,
        items: activeItems
          .filter((item) => !item.parent_item_id)
          .map((item) => toNavItem(
            item,
            activeItems
              .filter((child) => child.parent_item_id === item.id)
              .map((child) => toNavItem(child))
          )),
      }
    }

    navSections.value = menus
      .filter((menu) => menu.placement === 'primary')
      .map(normalizeMenu)
    headerUtilityLinks.value = menus
      .filter((menu) => menu.placement === 'utility')
      .flatMap((menu) => normalizeMenu(menu).items)
  } catch (error) {
    console.error('Unable to load website navigation:', error)
    navSections.value = []
    headerUtilityLinks.value = []
  }
}

function subscribeToNavigation() {
  if (!cmsClient) return
  navigationChannel = cmsClient
    .channel('public-website-navigation')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'website_navigation_menus' }, loadNavigation)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'website_navigation_items' }, loadNavigation)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'website_pages' }, loadNavigation)
    .subscribe((status) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error(`Website navigation realtime subscription failed: ${status}`)
      }
    })
}

const normalizePath = (path) => path.replace(/\/$/, '') || '/'

const isCurrentPath = (path) => normalizePath(route.path) === normalizePath(path)

const currentPageFor = (section) =>
  section.items.find((item) =>
    isCurrentPath(item.to) || item.children?.some((child) => isCurrentPath(child.to))
  )

const isSectionActive = (section) => Boolean(currentPageFor(section))

const toggleDropdown = (id) => {
  openDropdown.value = openDropdown.value === id ? null : id
}

const closeDropdown = () => {
  openDropdown.value = null
}

const closeMobileNav = () => {
  closeDropdown()
  mobileOpen.value = false
}

const handleSectionClick = (section) => {
  toggleDropdown(section.id)
}

onMounted(() => {
  loadNavigation()
  subscribeToNavigation()
})
onUnmounted(() => {
  navigationChannel?.unsubscribe()
})
watch(() => route.fullPath, loadNavigation)
</script>

<style scoped>
.site-navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: #0A3B5F;
  box-shadow: 0 8px 28px rgba(12, 36, 48, 0.12);
}

.site-navbar__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: 1280px;
  min-height: 80px;
  margin: 0 auto;
  padding: 0 2rem;
}

.site-navbar__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  color: #f6f6f7;
  font-weight: 800;
  text-decoration: none;
}

.site-navbar__brand-mark {
  display: grid;
  flex: 0 0 auto;
  width: 54px;
  height: 54px;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  background: #ffffff;
}

.site-navbar__brand-mark img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.site-navbar__brand-name {
  overflow: hidden;
  font-size: 1.25rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.site-navbar__donate-section {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 1.2rem;
  
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 900;
  text-decoration: none;
  text-transform: uppercase;
}
.site-navbar__donate-section .site-navbar__donate {
  color: #ffffff;
   background: #ea580c;
   padding:  0.5rem;
  text-decoration: none;
  border-radius: 4px;
}
.site-navbar__donate-section .site-navbar__news {
  margin-right: 1rem;
  color: #ffffff;
  text-decoration: none;
}
.site-navbar__donate-section .site-navbar__utility-link {
  margin-right: 1rem;
  color: #ffffff;
  text-decoration: none;
}
.site-navbar__donate-section .site-navbar__login {
  display: grid;
  width: 42px;
  height: 42px;
  margin-left: 0.75rem;
  padding: 0;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.site-navbar__donate-section .site-navbar__login svg {
  width: 22px;
  height: 22px;
}
.site-navbar__donate-section .site-navbar__login:hover,
.site-navbar__donate-section .site-navbar__login:focus-visible {
  background: rgba(255, 255, 255, 0.14);
  border-color: #ffffff;
  outline: none;
}
.site-navbar__bar {
  display: flex;
  align-items: center;
  min-height: 66px;
  padding: 0 2rem;
  background: #32b9e8;
}

.site-navbar__search {
  display: grid;
  flex: 0 0 auto;
  width: 46px;
  height: 46px;
  place-items: center;
  border-radius: 6px;
  color: #ffffff;
  text-decoration: none;
}

.site-navbar__search:hover,
.site-navbar__mobile-toggle:hover,
.site-navbar__section-button:hover,
.site-navbar__section-button.is-active {
  background: rgba(255, 255, 255, 0.16);
  border-bottom: 4px solid #043752;
}

.site-navbar__search svg {
  width: 28px;
  height: 28px;
}

.site-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(9, 19, 43, 0.72);
  display: grid;
  place-items: center;
  padding: 1.5rem;
}

.site-search-dialog {
  width: min(100%, 720px);
  max-height: min(100%, 760px);
  overflow: hidden;
  border-radius: 5px;
  background: #ffffff;
  box-shadow: 0 32px 80px rgba(11, 37, 77, 0.28);
}

.site-search-dialog__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.75rem 1.75rem 0.75rem;
}

.site-search-dialog__title {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 900;
  color: #0f172a;
}

.site-search-dialog__subtitle {
  margin: 0.5rem 0 0;
  color: #475569;
  line-height: 1.6;
}

.site-search-dialog__close {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 12px;
  background: #f1f5f9;
  color: #0f172a;
  font-size: 1.5rem;
  font-weight: 800;
  cursor: pointer;
}

.site-search-form {
  padding: 0 1.75rem 1rem;
}

.site-search-input {
  width: 100%;
  min-height: 56px;
  padding: 1rem 1.25rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 1rem;
  color: #0f172a;
  outline: none;
}

.site-search-input:focus {
  border-color: #0A3B5F;
  box-shadow: 0 0 0 4px rgba(50, 185, 232, 0.18);
}

.site-search-suggestions {
  border-top: 1px solid #e2e8f0;
  padding: 0.51rem 1.75rem 0.51rem;
}

.site-search-suggestions__label {
  margin: 0 0 1rem;
  color: #64748b;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.site-search-suggestions__list {
  display: grid;
  gap: 0.85rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-search-suggestion__button {
  width: 100%;
  text-align: left;
  padding: 0.31rem 1rem;
  border-radius: 6px;
  background: #f8fafc;
  color: #0f172a;
  cursor: pointer;
}

.site-search-suggestion__button:hover,
.site-search-suggestion__button:focus-visible {
  background: #e2e8f0;
  outline: none;
}

.site-search-suggestion__title {
  display: block;
  font-size: 1rem;
  font-weight: 800;
}

.site-search-suggestion__meta {
  display: block;
  margin-top: 0.35rem;
  color: #64748b;
  font-size: 0.94rem;
}

.site-search-empty {
  margin: 1rem 0 0;
  color: #64748b;
  font-size: 0.95rem;
}

.site-navbar__mobile-toggle {
  display: none;
  min-height: 44px;
  margin-left: auto;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 900;
  text-transform: uppercase;
}

.site-navbar__sections {
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
  flex: 1;
  gap: 0.2rem;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.site-navbar__section {
  position: relative;
  display: flex;
  margin: 0;
}

.site-navbar__section-button {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 66px;
  padding: 0 1.1rem;
  border: 0;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-size: 1rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: uppercase;
  white-space: nowrap;
  
}

.site-navbar__section-button svg {
  width: 16px;
  height: 16px;
}

.site-navbar__dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 60;
  display: grid;
  width: 280px;
  padding: 0.5rem;
  border-radius: 0 0 8px 8px;
  background: #ffffff;
  box-shadow: 0 20px 36px rgba(15, 23, 42, 0.2);
}

.site-navbar__current {
  display: grid;
  gap: 0.2rem;
  margin-bottom: 0.4rem;
  padding: 0.75rem 0.9rem;
  border-radius: 6px;
  background: #e8f8fe;
  color: #0f172a;
 
  
}

.site-navbar__current span {
  color: #036486;
  font-size: 0.72rem;
  font-weight: 900;
  text-transform: uppercase;
}

.site-navbar__current strong {
  font-size: 1rem;
  font-weight: 900;
}

.site-navbar__dropdown-link {
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 0 0.9rem;
  border-radius: 6px;
  color: #1e293b;
  font-size: 0.92rem;
  font-weight: 800;
  text-decoration: none;
  
}

.site-navbar__dropdown-link--child {
  padding-left: 1.75rem;
}

.site-navbar__dropdown-link:hover,
.site-navbar__dropdown-link:focus-visible,
.site-navbar__dropdown-link.is-current {
  background: #0f172a;
  color: #ffffff;
  outline: none;
}

@media (max-width: 1024px) {
  .site-navbar__top,
  .site-navbar__bar {
    padding-right: 1rem;
    padding-left: 1rem;
  }

  .site-navbar__mobile-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 0.9rem;
  }

  .site-navbar__sections {
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    padding: 0.5rem 1rem 1rem;
    background: #32b9e8;
    
  }

  .site-navbar__sections.is-open {
    display: flex;
    
  }

  .site-navbar__section {
    display: block;
  }

  .site-navbar__section-button {
    justify-content: space-between;
    width: 100%;
    min-height: 46px;
    padding: 0;
  }

  .site-navbar__dropdown {
    position: static;
    width: 100%;
    margin-bottom: 0.5rem;
  }
}

@media (max-width: 560px) {
  .site-navbar__top {
    min-height: 70px;
  }

  .site-navbar__brand-name {
    font-size: 1rem;
  }

  .site-navbar__brand-mark {
    width: 44px;
    height: 44px;
  }

  .site-navbar__donate {
    min-height: 38px;
    padding: 0 0.85rem;
    font-size: 0.78rem;
  }

  .site-navbar__donate-section .site-navbar__login {
    margin-left: 0.45rem;
    width: 40px;
    height: 40px;
  }
}
</style>
<style scoped>
.top-news-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin-right: 14px;
  padding: 0 22px;
  border: 2px solid #ffffff;
  border-radius: 8px;
  background: transparent;
  color: #ffffff;
  font-size: 1rem;
  font-weight: 800;
  line-height: 1;
  text-decoration: none;
  text-transform: uppercase;
}

.top-news-button:hover {
  background: #ffffff;
  color: #0b4668;
}

.topbar-news-button {
  position: fixed;
  top: 25px;
  right: 300px;
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 108px;
  height: 52px;
  padding: 0 24px;
  border: 2px solid #ffffff;
  border-radius: 8px;
  background: transparent;
  color: #ffffff;
  font-size: 1rem;
  font-weight: 800;
  line-height: 1;
  text-decoration: none;
  letter-spacing: 0;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.topbar-news-button:hover {
  background: #ffffff;
  color: #0b4668;
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .topbar-news-button {
    top: 22px;
    right: 180px;
    min-width: 86px;
    height: 44px;
    padding: 0 16px;
    font-size: 0.88rem;
  }
}

@media (max-width: 640px) {
  .topbar-news-button {
    display: none;
  }
}
</style>
