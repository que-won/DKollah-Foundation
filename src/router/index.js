import { createRouter, createWebHistory } from 'vue-router'

const routes = [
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
    component: () => import('../views/NotFound.vue'),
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

// Update page title and meta tags
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'DKollah Foundation'
  const metaDescription = document.querySelector('meta[name="description"]')
  if (to.meta.description && metaDescription) {
    metaDescription.setAttribute('content', to.meta.description)
  }
  next()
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
