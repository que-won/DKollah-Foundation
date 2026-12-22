<template>
  <main class="campaign-detail-page">
    <section class="campaign-hero" :style="heroStyle">
      <div class="campaign-hero__overlay"></div>
      <div class="campaign-hero__content">
        <RouterLink class="campaign-back" to="/donate">Back to campaigns</RouterLink>
        <p class="eyebrow">Campaign spotlight</p>
        <h1>{{ campaign.title }}</h1>
        <p class="campaign-summary">{{ campaign.shortDescription }}</p>
        <div class="campaign-hero__meta">
          <span>{{ campaign.category }}</span>
          <span>{{ campaign.status }}</span>
        </div>
      </div>
    </section>

    <section class="campaign-detail__intro section-shell">
      <div class="campaign-detail__body">
        <div class="campaign-detail__text">
          <h2>About this campaign</h2>
          <p>{{ campaign.fullDescription }}</p>
        </div>

        <div class="campaign-detail__sidebar">
          <div class="campaign-stat">
            <span>Target</span>
            <strong>{{ formatCurrency(campaign.targetAmount) }}</strong>
          </div>
          <div class="campaign-stat">
            <span>Raised</span>
            <strong>{{ campaign.amountRaised ? formatCurrency(campaign.amountRaised) : 'To be updated' }}</strong>
          </div>
          <div class="campaign-stat">
            <span>Location</span>
            <strong>{{ campaign.location }}</strong>
          </div>
          <div class="campaign-stat">
            <span>Beneficiaries</span>
            <strong>{{ campaign.beneficiaries }}</strong>
          </div>
          <button
            class="campaign-action-button"
            type="button"
            :disabled="!canAcceptDonations"
            @click="openDonate"
            :aria-label="`Open donate popup for ${campaign.title}`"
          >
            {{ canAcceptDonations ? 'Donate Now' : 'Donations closed' }}
          </button>
        </div>
      </div>
    </section>

    <section class="campaign-video section-shell" v-if="campaign.videoUrl">
      <h2>Video story</h2>
      <div class="campaign-video__embed">
        <iframe
          :src="videoSrc"
          title="Campaign video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    </section>

    <section class="campaign-objectives section-shell" v-if="campaign.objectives?.length">
      <h2>What this campaign aims to do</h2>
      <ul>
        <li v-for="(objective, index) in campaign.objectives" :key="index">{{ objective }}</li>
      </ul>
    </section>

    <section class="campaign-related section-shell" v-if="relatedCampaigns.length">
      <div class="section-heading">
        <p class="eyebrow">Related campaigns</p>
        <h2>More ways to support DKollah Foundation</h2>
      </div>
      <div class="related-grid">
        <RouterLink
          v-for="related in relatedCampaigns"
          :key="related.routeSlug"
          :to="{ name: 'CampaignDetail', params: { slug: related.routeSlug } }"
          class="related-card"
        >
          <img :src="related.image" :alt="related.title" />
          <div>
            <span>{{ related.category }}</span>
            <h3>{{ related.title }}</h3>
            <p>{{ related.shortDescription }}</p>
          </div>
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { programs, projects } from '@/data/content'

const route = useRoute()

const normalizeSlug = (value = '') =>
  value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const normalizeCampaign = (item) => {
  const rawSlug = item.slug || item.title || item.name || ''
  const routeSlug = normalizeSlug(rawSlug)
  return {
    ...item,
    routeSlug,
    title: item.title || item.name || 'Campaign',
    category: item.category || item.type || 'Campaign',
    status: item.status || 'Active',
    image: item.image || item.coverImage || item.thumbnail || item.featuredImage || '',
    shortDescription: item.shortDescription || item.description || item.overview || item.excerpt || '',
    fullDescription: item.fullDescription || item.description || item.overview || item.summary || '',
    objectives: Array.isArray(item.objectives)
      ? item.objectives
      : item.objectives
      ? [item.objectives]
      : item.steps
      ? item.steps.map((step) => step.title || step.description).filter(Boolean)
      : [],
    location: item.location || item.region || item.community || '',
    beneficiaries: item.beneficiaries || item.audience || 'Community members',
    targetAmount: item.targetAmount || item.fundraisingGoal || item.goalAmount || item.goal || 0,
    amountRaised: item.amountRaised || item.raisedAmount || item.raised || 0,
    fundraiserUrl:
      item.fundraiserUrl || item.donationUrl || item.campaignUrl || item.externalDonationUrl || '#',
    videoUrl: item.videoUrl || item.media?.videoUrl || '',
  }
}

const allCampaigns = computed(() => [...programs, ...projects].map(normalizeCampaign))
const currentSlug = computed(() => normalizeSlug(route.params.slug || ''))
const campaign = computed(() =>
  allCampaigns.value.find((item) => item.routeSlug === currentSlug.value) || {
    routeSlug: currentSlug.value,
    title: 'Campaign not found',
    category: 'Campaign',
    status: 'Unavailable',
    image: '',
    shortDescription: 'This campaign could not be found.',
    fullDescription: 'Please return to the donations page to select another campaign.',
    objectives: [],
    location: '',
    beneficiaries: '',
    targetAmount: 0,
    amountRaised: 0,
    fundraiserUrl: '/donate',
    videoUrl: '',
  }
)
const canAcceptDonations = computed(() =>
  !['inactive', 'closed', 'archived', 'completed', 'unavailable'].includes(
    String(campaign.value.status).toLowerCase()
  )
)

const relatedCampaigns = computed(() =>
  allCampaigns.value
    .filter((item) => item.routeSlug !== campaign.value.routeSlug)
    .slice(0, 3)
)

const heroStyle = computed(() => ({
  backgroundImage: campaign.value.image ? `linear-gradient(rgba(0,0,0,0.32), rgba(0,0,0,0.32)), url(${campaign.value.image})` : '#0f172a',
}))

const videoSrc = computed(() => {
  if (!campaign.value.videoUrl) return ''
  return campaign.value.videoUrl.includes('youtube.com') || campaign.value.videoUrl.includes('youtu.be')
    ? campaign.value.videoUrl
    : campaign.value.videoUrl
})

const formatCurrency = (value) => {
  if (!value && value !== 0) return 'To be announced'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(value))
}

const router = useRouter()
const openDonate = () => {
  if (!canAcceptDonations.value) return
  const slug = campaign.value?.routeSlug || ''
  const title = campaign.value?.title || ''
  try {
    // prefer router navigation; include title and default amount
    router.push({ path: '/donate', query: { open: '1', campaign: slug, campaignTitle: title, amount: '10' } })
  } catch (e) {
    // fallback to full navigation if router fails
    window.location.href = `/donate?open=1&campaign=${encodeURIComponent(slug)}&campaignTitle=${encodeURIComponent(title)}&amount=10`
  }
}
</script>

<style scoped>
.campaign-detail-page {
  background: #ffffff;
  color: #0f172a;
}

.campaign-hero {
  min-height: 52vh;
  display: grid;
  place-items: center;
  background-size: cover;
  background-position: center;
  position: relative;
}

.campaign-hero__overlay {
  position: absolute;
  inset: 0;
  background: rgba(4, 10, 19, 0.55);
}

.campaign-hero__content {
  position: relative;
  z-index: 1;
  width: min(1120px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 4rem 0;
}

.campaign-back {
  display: inline-flex;
  margin-bottom: 1rem;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}

.eyebrow {
  margin: 0 0 0.75rem;
  color: #cfeafe;
  font-size: 0.85rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.campaign-hero__content h1 {
  margin: 0 0 1rem;
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 900;
  line-height: 1.05;
  color: #ffffff;
}

.campaign-summary {
  max-width: 760px;
  margin: 0 0 1.5rem;
  color: #e2e8f0;
  line-height: 1.8;
}

.campaign-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  color: #ffffff;
  font-weight: 700;
}

.section-shell {
  width: min(1180px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 3rem 0;
}

.campaign-detail__body {
  display: grid;
  gap: 2rem;
  grid-template-columns: minmax(0, 1.25fr) minmax(320px, 1fr);
}

.campaign-detail__text h2,
.campaign-video h2,
.campaign-objectives h2,
.section-heading h2 {
  margin: 0 0 1rem;
  font-size: 2rem;
  font-weight: 900;
  color: #0f172a;
}

.campaign-detail__text p,
.campaign-objectives ul,
.campaign-related p {
  color: #475569;
  line-height: 1.8;
  margin: 0;
}

.campaign-detail__sidebar {
  display: grid;
  gap: 1rem;
}

.campaign-stat {
  padding: 1.25rem;
  border-radius: 6px;
  background: #f8fbff;
}

.campaign-stat span {
  display: block;
  margin-bottom: 0.55rem;
  color: #64748b;
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 0.14em;
}

.campaign-stat strong {
  font-size: 1.15rem;
  color: #0f172a;
}

.campaign-action-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 1.5rem;
  border-radius: 999px;
  background: #0f4a7a;
  color: #ffffff;
  font-weight: 800;
  text-decoration: none;
  text-align: center;
}

.campaign-action-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.campaign-video__embed {
  margin-top: 1rem;
  max-width: 820px;
  aspect-ratio: 16 / 9;
  background: transparent;
  border-radius: 0.75rem;
  overflow: hidden;
}

.campaign-video__embed iframe {
  width: 100%;
  height: 100%;
  border: none;
}

.campaign-objectives ul {
  display: grid;
  gap: 0.9rem;
  margin: 0;
  padding-left: 1.15rem;
}

.campaign-objectives li {
  color: #334155;
  line-height: 1.7;
}

.campaign-related .section-heading {
  margin-bottom: 1.5rem;
}

.related-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}

.related-card {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  border-radius: 1rem;
  background: #f8fbff;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  color: inherit;
}

.related-card img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 0.85rem;
}

.related-card span {
  display: inline-block;
  margin-bottom: 0.5rem;
  color: #0f766e;
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 700;
}

.related-card h3 {
  margin: 0 0 0.5rem;
  font-size: 1.15rem;
}

.related-card p {
  margin: 0;
  color: #475569;
  line-height: 1.75;
}

@media (max-width: 960px) {
  .campaign-detail__body {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .campaign-hero__content {
    padding: 2.5rem 0;
  }
  .campaign-hero__content h1 {
    font-size: 2.5rem;
  }
}
</style>
