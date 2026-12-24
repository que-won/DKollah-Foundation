import { ref } from 'vue'
import { cmsClient } from '@/lib/cms'

const homeHeroImages = [
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/banner6_ddla2l.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/Team_nltoi7.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/woman-teaching-kids-class_aaifua.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/community-development_37_eyxfot.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/community-development_25_kutxb5.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/community-development_8_c116ey.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/community-development_18_mbnyox.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/banner5_pk3nxc.jpg',
  'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
]
const sharedCtaImage = 'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg'
const defaultCtaImage = 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=2400&q=85'

export const siteBannerDefinitions = [
  ...[
    'Hope Today, Development Tomorrow',
    'The Faces Behind the Impact',
    'Education & Capacity Building',
    'Community Development',
    'Impact Stories',
    "Don't Miss What's Happening",
    'Knowledge That Creates Change',
    'Donate Today',
    'Volunteer With Us',
    'Partner With Us',
  ].map((title, index) => ({
    key: `home-hero-slide-${index + 1}`,
    group: 'Home page',
    label: `Home hero · Slide ${index + 1}: ${title}`,
    location: `Home page → Main hero carousel → Slide ${index + 1}`,
    description: 'Background image behind this carousel slide’s heading and call to action.',
    defaultImage: homeHeroImages[index],
    defaultAltText: `${title} banner`,
  })),
  {
    key: 'home-cta',
    group: 'Home page',
    label: 'Home call-to-action banner',
    location: 'Home page → Bottom “Make a Difference Today” section',
    description: 'Background image behind the final call-to-action section on the home page.',
    defaultImage: sharedCtaImage,
    defaultAltText: 'Volunteers working together',
  },
  {
    key: 'donate-hero',
    group: 'Other pages',
    label: 'Donate page hero',
    location: 'Donate page → Main hero behind “Hope Today, Development Tomorrow”',
    description: 'Background image at the top of the Donate page.',
    defaultImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/adorable-african-black-kids.jpg_avmj9i',
    defaultAltText: 'Children featured on the Donate page',
  },
  ...[
    { key: 'volunteer-cta', page: 'Volunteer' },
    { key: 'news-cta', page: 'News' },
    { key: 'partner-cta', page: 'Partner' },
    { key: 'team-cta', page: 'Team' },
  ].map(({ key, page }) => ({
    key,
    group: 'Other pages',
    label: `${page} page call-to-action banner`,
    location: `${page} page → Bottom “Make a Difference Today” section`,
    description: `Background image behind the final call-to-action section on the ${page} page.`,
    defaultImage: sharedCtaImage,
    defaultAltText: 'Volunteers working together',
  })),
  ...[
    { key: 'contact-cta', page: 'Contact' },
    { key: 'programs-cta', page: 'Programs' },
  ].map(({ key, page }) => ({
    key,
    group: 'Other pages',
    label: `${page} page call-to-action banner`,
    location: `${page} page → Bottom call-to-action section`,
    description: `Background image behind the final call-to-action section on the ${page} page.`,
    defaultImage: defaultCtaImage,
    defaultAltText: 'Community development call-to-action',
  })),
]

export const siteBannerOverrides = ref({})
let loadPromise = null

export async function loadSiteBannerOverrides({ force = false } = {}) {
  if (!cmsClient) return siteBannerOverrides.value
  if (force) loadPromise = null

  if (!loadPromise) {
    loadPromise = (async () => {
      const { data, error } = await cmsClient
        .from('website_banners')
        .select('banner_key, image_url, alt_text, updated_at')

      if (error) throw error

      siteBannerOverrides.value = Object.fromEntries((data || []).map((row) => [
        row.banner_key,
        {
          imageUrl: row.image_url,
          altText: row.alt_text || '',
          updatedAt: row.updated_at,
        },
      ]))
      return siteBannerOverrides.value
    })().catch((error) => {
      loadPromise = null
      throw error
    })
  }

  return loadPromise
}

export function getSiteBannerImage(bannerKey, fallbackImage) {
  return siteBannerOverrides.value[bannerKey]?.imageUrl || fallbackImage
}

export function getSiteBannerDefaultImage(bannerKey) {
  return siteBannerDefinitions.find((banner) => banner.key === bannerKey)?.defaultImage || ''
}

export async function saveSiteBanner(bannerKey, imageUrl, altText) {
  if (!cmsClient) throw new Error('Supabase is not configured.')
  if (!siteBannerDefinitions.some((banner) => banner.key === bannerKey)) {
    throw new Error('Select a valid banner placement.')
  }
  if (typeof imageUrl !== 'string' || !/^https:\/\/\S+$/i.test(imageUrl.trim())) {
    throw new Error('Enter a secure HTTPS image URL.')
  }

  const { data, error } = await cmsClient
    .from('website_banners')
    .upsert({
      banner_key: bannerKey,
      image_url: imageUrl,
      alt_text: String(altText || '').trim(),
    }, { onConflict: 'banner_key' })
    .select('banner_key, image_url, alt_text, updated_at')
    .single()

  if (error) throw error

  const override = {
    imageUrl: data.image_url,
    altText: data.alt_text || '',
    updatedAt: data.updated_at,
  }
  siteBannerOverrides.value = {
    ...siteBannerOverrides.value,
    [data.banner_key]: override,
  }
  return override
}

export async function deleteSiteBanner(bannerKey) {
  if (!cmsClient) throw new Error('Supabase is not configured.')

  const { error } = await cmsClient
    .from('website_banners')
    .delete()
    .eq('banner_key', bannerKey)

  if (error) throw error

  const nextOverrides = { ...siteBannerOverrides.value }
  delete nextOverrides[bannerKey]
  siteBannerOverrides.value = nextOverrides
}
