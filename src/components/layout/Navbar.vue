<template>
  <header class="site-navbar">
    <div class="site-navbar__top">
      <RouterLink to="/" class="site-navbar__brand" aria-label="DKollah Foundation home">
        <span class="site-navbar__brand-mark" aria-hidden="true">
          <img
            src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg"
            alt=""
          />
        </span>
        <span class="site-navbar__brand-name">DKollah Foundation for Hope & Development</span>
      </RouterLink>

      <section class="site-navbar__donate-section">
      <RouterLink to="/news" class="site-navbar__news">
          News
      </RouterLink>
      <RouterLink to="/donate" class="site-navbar__donate">
          Donate
      </RouterLink>
      </section>
     
      
    </div>

    <nav class="site-navbar__bar" aria-label="Main navigation">
      <RouterLink to="/search" class="site-navbar__search" aria-label="Search">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.2" stroke="currentColor" stroke-width="2.5" />
          <path d="M15.2 15.2 21 21" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
        </svg>
      </RouterLink>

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
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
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
            <div v-if="currentPageFor(section)" class="site-navbar__current">
              <span>Current page</span>
              <strong>{{ currentPageFor(section)?.label }}</strong>
            </div>

            <RouterLink
              v-for="item in section.items"
              :key="item.to"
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
          </div>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const openDropdown = ref(null)
const mobileOpen = ref(false)

const routeModules = {
  '/about': () => import('../../views/About.vue'),
  '/team': () => import('../../views/Team.vue'),
  '/contact': () => import('../../views/Contact.vue'),
  '/programs': () => import('../../views/Programs.vue'),
  '/projects': () => import('../../views/OurWork.vue'),
  '/impact-stories': () => import('../../views/OurImpact.vue'),
  '/news': () => import('../../views/News.vue'),
  '/reports': () => import('../../views/Report.vue'),
  '/research': () => import('../../views/News.vue'),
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

const navSections = [
  {
    id: 'who-we-are',
    label: 'WHO WE ARE',
    items: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Team', to: '/team' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    id: 'what-we-do',
    label: 'WHAT WE DO',
    items: [
     
      { label: 'Programs', to: '/programs' },
      { label: 'Projects', to: '/projects' },
    ],
  },
  {
    id: 'stories',
    label: 'STORIES',
    items: [
      { label: 'Impact Stories', to: '/impact-stories' },
      { label: 'News', to: '/news' },
    ],
  },
  {
    id: 'research-report',
    label: 'RESEARCH & REPORT',
    items: [
      { label: 'Reports', to: '/reports' },
      { label: 'Research', to: '/research' },
    ],
  },
  {
    id: 'take-action',
    label: 'TAKE ACTION',
    items: [
  { label: 'Donate', to: '/donate' },
      { label: 'Volunteer', to: '/volunteer' },
      { label: 'Partner With Us', to: '/partner' },
    ],
  },
]

const normalizePath = (path) => path.replace(/\/$/, '') || '/'

const isCurrentPath = (path) => normalizePath(route.path) === normalizePath(path)

const currentPageFor = (section) => section.items.find((item) => isCurrentPath(item.to))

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
  if (section.id === 'who-we-are') {
    router.push('/')
    closeMobileNav()
    return
  }

  toggleDropdown(section.id)
}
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
