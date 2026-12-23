import { reactive } from 'vue'
import { cmsClient } from '@/lib/cms'

export const impactMetrics = reactive([
  {
    metric_key: 'families_reached',
    label: 'Families Reached',
    value: 1000,
    display_suffix: '+',
    description: 'Families reached through education, healthcare, livelihood, and related programs.',
    sort_order: 1,
  },
  {
    metric_key: 'communities_served',
    label: 'Communities Served',
    value: 3,
    display_suffix: '',
    description: 'Communities served by DKollah Foundation programs across Liberia.',
    sort_order: 2,
  },
  {
    metric_key: 'emergencies_responded',
    label: 'Emergencies Responded',
    value: 0,
    display_suffix: '',
    description: 'Emergency and crisis situations supported, including health, food security, and disaster response.',
    sort_order: 3,
  },
  {
    metric_key: 'youth_jobs_created',
    label: 'Youth Jobs Created',
    value: 0,
    display_suffix: '',
    description: 'Youth supported into employment or business creation through skills and entrepreneurship programs.',
    sort_order: 4,
  },
])

export async function refreshImpactMetrics() {
  if (!cmsClient) return

  const { data, error } = await cmsClient
    .from('website_impact_metrics')
    .select('metric_key, label, value, display_suffix, description, sort_order')
    .order('sort_order')

  if (error) throw error
  if (data?.length) impactMetrics.splice(0, impactMetrics.length, ...data)
}

export function formatImpactMetric(metric) {
  return `${Number(metric.value).toLocaleString()}${metric.display_suffix || ''}`
}
