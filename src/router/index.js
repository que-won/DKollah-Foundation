import { createRouter, createWebHistory } from 'vue-router'
import History from '../views/History.vue'
import Team from '../views/Team.vue'
import BecomeMember from '../views/BecomeMember.vue'
import BecomeVolunteer from '../views/BecomeVolunteer.vue'
import OurWork from '../views/OurWork.vue'
import GetInvolved from '../views/GetInvolved.vue'
import News from '../views/News.vue'
import Partner from '../views/Partner.vue'
import Emergencies from '../views/Emergencies.vue'
import Impact from '../views/OurImpact.vue'
import Programs from '../views/Programs.vue'

const routes = [
  {
    path: '/history',
    name: 'History',
    component: History,
  },
  {
    path: '/team',
    name: 'Team',
    component: Team,
  },
  {
    path: '/become-a-member',
    name: 'BecomeMember',
    component: BecomeMember,
  },
  {
    path: '/become-a-volunteer',
    name: 'BecomeVolunteer',
    component: BecomeVolunteer,
  },
  {
    path: '/projects',
    name: 'Projects',
    component: OurWork,
  },
  {
    path: '/campaign-with-us',
    name: 'CampaignWithUs',
    component: GetInvolved,
  },
  {
    path: '/updates',
    name: 'Updates',
    component: News,
  },
  {
    path: '/testimonials',
    name: 'Testimonials',
    component: News,
  },
  {
    path: '/research',
    name: 'Research',
    component: News,
  },
  {
    path: '/partner',
    name: 'Partner',
    component: Partner,
  },
  {
    path: '/emergencies',
    name: 'Emergencies',
    component: Emergencies,
  },
  {
    path: '/impact',
    name: 'Impact',
    component: Impact,
  },
  {
    path: '/programs',
    name: 'Programs',
    component: Programs,
  },
  {
    path: '/emergencies',
    name: 'emergencies',
    component: () => import('../views/Emergencies.vue'),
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
    path: '/programs',
    name: 'Programs',
    component: () => import('../views/Programs.vue'),
    meta: {
      title: 'Our Programs - DKollah Foundation',
      description: 'Explore our impactful programs and initiatives',
    },
  },
  {
    path: '/impact',
    name: 'Impact',
    component: () => import('../views/Impact.vue'),
    meta: {
      title: 'Our Impact - DKollah Foundation',
      description: 'See the measurable impact of our work',
    },
  },
  {
    path: '/news',
    name: 'News',
    component: () => import('../views/News.vue'),
    meta: {
      title: 'News & Stories - DKollah Foundation',
      description: 'Latest news and stories from DKollah Foundation',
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
    component: () => import('../views/GetInvolved.vue'),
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
    alias: '/reports',
    component: () => import('../views/Report.vue')
  },
  {
    path: '/volunteer',
    name: 'BecomeVolunteer',
    alias: ['/become-volunteer', '/becomeVolunteer', '/volunteers'],
    component: () => import('../views/BecomeVolunteer.vue')
  },
  {
      path: '/impact-stories',
    name: 'ImpactStories',
    alias: ['/impact', '/impactStories'],
    component: () => import('../views/OurImpact.vue')
  },
  {
    path: '/news',
    name: 'News',
    component: () => import('../views/News.vue')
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
