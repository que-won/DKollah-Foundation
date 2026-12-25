import { createRouter, createWebHistory } from 'vue-router'
import { cmsClient } from '@/lib/cms'

const routes = [
  {
    path: '/admin/analytics',
    name: 'AdminAnalytics',
    component: () => import('../views/WebsiteManagement.vue'),
    meta: {
      title: 'Analytics Dashboard - DKollah Foundation',
    },
  },
  {
    path: '/admin/website',
    name: 'WebsiteManagement',
    component: () => import('../views/WebsiteManagement.vue'),
    meta: {
      title: 'Website Management - DKollah Foundation',
    },
  },
  {
    path: '/admin',
    name: 'ContentAdmin',
    component: () => import('../views/ContentAdmin.vue'),
    meta: {
      title: 'Content Studio - DKollah Foundation',
    },
  },
  {
    path: '/history',
    name: 'History',
    component: () => import('../views/History.vue'),
  },
  {
    path: '/team',
    name: 'Team',
    component: () => import('../views/Team.vue'),
  },
  {
    path: '/become-a-member',
    name: 'BecomeMember',
    component: () => import('../views/BecomeMember.vue'),
  },
  {
    path: '/become-a-volunteer',
    name: 'BecomeVolunteer',
    component: () => import('../views/BecomeVolunteer.vue'),
  },
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('../views/OurWork.vue'),
  },
  {
    path: '/campaign-with-us',
    name: 'CampaignWithUs',
    component: () => import('../views/Donate.vue'),
  },
  {
    path: '/updates',
    name: 'Updates',
    component: () => import('../views/News.vue'),
  },
  {
    path: '/testimonials',
    name: 'Testimonials',
    component: () => import('../views/News.vue'),
  },
  {
    path: '/partner',
    name: 'Partner',
    component: () => import('../views/Partner.vue'),
  },
  {
    path: '/gallery',
    name: 'Gallery',
    component: () => import('../views/Gallery.vue'),
    meta: {
      title: 'Gallery - DKollah Foundation',
      description: 'Explore our gallery of photos and videos',
    },
  },
  {
    path: '/emergencies',
    name: 'Emergencies',
    component: () => import('../views/Emergencies.vue'),
  },
  {
    path: '/impact',
    name: 'Impact',
    component: () => import('../views/OurImpact.vue'),
    alias: ['/impact-stories', '/impactStories'],
    meta: {
      title: 'Our Impact - DKollah Foundation',
      description: 'See the measurable impact of our work',
    },
  },
  {
    path: '/programs',
    name: 'Programs',
    component: () => import('../views/Programs.vue'),
    meta: {
      title: 'Our Programs - DKollah Foundation',
      description: 'Explore our impactful programs and initiatives',
    },
  },
  {
    path: '/programs/:slug',
    name: 'ProgramDetail',
    component: () => import('../views/ProgramDetail.vue'),
  },
  {
    path: '/projects/:slug',
    name: 'ProjectDetail',
    component: () => import('../views/ProjectDetail.vue'),
  },
  {
    path: '/campaign/:slug',
    name: 'CampaignDetail',
    component: () => import('../views/CampaignDetail.vue'),
  },
  {
    path: '/impact-stories/:slug',
    name: 'StoryDetail',
    component: () => import('../views/StoryDetail.vue'),
  },
  {
    path: '/news/:slug',
    name: 'NewsDetail',
    component: () => import('../views/NewsDetail.vue'),
  },
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: {
      title: 'DKollah Foundation - Home',
      description: 'Welcome to DKollah Foundation for Hope & Development',
    },
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue'),
    meta: {
      title: 'About Us - DKollah Foundation',
      description: 'Learn more about DKollah Foundation\'s mission and vision',
    },
  },
  {
    path: '/donate',
    name: 'Donate',
    component: () => import('../views/Donate.vue'),
    meta: {
      title: 'Donate - DKollah Foundation',
      description: 'Support our mission with a donation',
    },
  },
  {
    path: '/get-involved',
    name: 'GetInvolved',
    component: () => import('../views/Donate.vue'),
    meta: {
      title: 'Get Involved - DKollah Foundation',
      description: 'Join us in making a difference',
    },
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/Contact.vue'),
    meta: {
      title: 'Contact Us - DKollah Foundation',
      description: 'Get in touch with DKollah Foundation',
    },
  },
  {
    path: '/report',
    name: 'Report',
    alias: ['/reports'],
    component: () => import('../views/Report.vue'),
  },
  {
    path: '/volunteer',
    name: 'BecomeVolunteer',
    alias: ['/become-volunteer', '/becomeVolunteer', '/volunteers'],
    component: () => import('../views/BecomeVolunteer.vue'),
  },
  {
    path: '/news',
    name: 'News',
    alias: ['/updates', '/testimonials', '/research'],
    component: () => import('../views/News.vue'),
    meta: {
      title: 'News & Stories - DKollah Foundation',
      description: 'Latest news and stories from DKollah Foundation',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/CmsDynamicPage.vue'),
    meta: {
      title: 'Page Not Found - DKollah Foundation',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

const managedLegacyPaths = new Set([
  '/',
  '/history',
  '/team',
  '/become-a-member',
  '/become-a-volunteer',
  '/projects',
  '/campaign-with-us',
  '/updates',
  '/testimonials',
  '/partner',
  '/gallery',
  '/emergencies',
  '/impact',
  '/impact-stories',
  '/programs',
  '/about',
  '/donate',
  '/get-involved',
  '/contact',
  '/report',
  '/reports',
  '/volunteer',
  '/news',
  '/research',
  '/our-work',
  '/our-impact',
  '/impactStories',
  '/become-volunteer',
  '/becomeVolunteer',
  '/volunteers',
])
const dynamicContentRouteNames = new Set([
  'ProgramDetail',
  'ProjectDetail',
  'CampaignDetail',
  'StoryDetail',
  'NewsDetail',
])
const contentCollectionsByRoute = {
  ProgramDetail: ['programs'],
  ProjectDetail: ['projects'],
  StoryDetail: ['impact_stories'],
  NewsDetail: ['news'],
  CampaignDetail: ['programs', 'projects'],
}

function normalizeContentSlug(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

async function isPublishedManagedContentRoute(to) {
  const collections = contentCollectionsByRoute[to.name] || []
  if (!collections.length) return true

  const { data: states, error: stateError } = await cmsClient
    .from('website_content_collections')
    .select('collection, is_managed')
    .in('collection', collections)
  if (stateError) throw stateError

  const managedCollections = (states || [])
    .filter((state) => state.is_managed)
    .map((state) => state.collection)
  if (!managedCollections.length) return true

  const records = await Promise.all(managedCollections.map(async (collection) => {
    const { data, error } = await cmsClient
      .from('site_content')
      .select('slug, is_published')
      .eq('collection', collection)
    if (error) throw error
    return data || []
  }))
  const requestedSlug = normalizeContentSlug(to.params.slug)
  const isPublished = records.some((collectionRecords) =>
    collectionRecords.some((record) =>
      record.is_published && normalizeContentSlug(record.slug) === requestedSlug
    )
  )

  return isPublished || managedCollections.length < collections.length
}

// Apply CMS SEO fields and prevent direct access to unpublished legacy pages.
router.beforeEach(async (to) => {
  document.title = to.meta.title || 'DKollah Foundation'
  const metaDescription = document.querySelector('meta[name="description"]')
  if (to.meta.description && metaDescription) {
    metaDescription.setAttribute('content', to.meta.description)
  }

  const isLegacyPage = managedLegacyPaths.has(to.path)
  const isDynamicContentRoute = dynamicContentRouteNames.has(to.name)
  if (!cmsClient || (!isLegacyPage && !isDynamicContentRoute)) return true

  try {
    const { data, error } = await cmsClient
      .from('website_pages')
      .select('status, title, seo_title, seo_description, description, legacy_component, render_mode')
      .eq('route_path', to.path)
      .maybeSingle()

    if (error) {
      console.error('Unable to verify page publication status:', error)
      return isLegacyPage ? '/404' : true
    }

    if (!data) {
      if (isLegacyPage) return '/404'
      if (!isDynamicContentRoute) return true
      const isPublished = await isPublishedManagedContentRoute(to)
      return isPublished ? true : '/404'
    }
    if (data.status !== 'published') return '/404'
    to.meta.cmsManagedPage = data.render_mode === 'cms' || !data.legacy_component
    document.title = data.seo_title || data.title
    const description = data.seo_description || data.description || ''
    if (metaDescription) metaDescription.setAttribute('content', description)
  } catch (error) {
    console.error('Unable to verify page publication status:', error)
    return isLegacyPage ? '/404' : true
  }
  return true
})

router.addRoute({
  path: '/partner',
  name: 'partner',
  component: () => import('../views/Partner.vue'),
})

router.addRoute({
  path: '/our-work',
  name: 'our-work',
  component: () => import('../views/OurWork.vue'),
})

router.addRoute({
  path: '/our-impact',
  name: 'our-impact',
  component: () => import('../views/OurImpact.vue'),
})

export default router
