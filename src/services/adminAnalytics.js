import { cmsClient } from '@/lib/cms'

const pageSize = 1000

async function loadRows(table, columns, orderColumn, stableColumn) {
  const rows = []

  for (let offset = 0; ; offset += pageSize) {
    let query = cmsClient
      .from(table)
      .select(columns)
      .order(orderColumn, { ascending: true })

    if (stableColumn) query = query.order(stableColumn, { ascending: true })
    const { data, error } = await query.range(offset, offset + pageSize - 1)

    if (error) throw error
    rows.push(...(data || []))
    if (!data || data.length < pageSize) return rows
  }
}

export async function loadAdminAnalytics() {
  if (!cmsClient) throw new Error('Supabase is not configured.')

  const [
    impactMetrics,
    metricHistoryResult,
    contentRows,
    donations,
    submissions,
    contacts,
    subscribers,
    recentFormRows,
    recentContactRows,
    recentSubscriberRows,
  ] =
    await Promise.all([
      cmsClient
        .from('website_impact_metrics')
        .select('metric_key, label, value, display_suffix, description, sort_order, updated_at')
        .order('sort_order'),
      cmsClient
        .from('website_impact_metric_history')
        .select('metric_key, value, recorded_at')
        .order('recorded_at', { ascending: false })
        .limit(240),
      loadRows('site_content', 'collection, slug, title, is_published, updated_at', 'updated_at', 'slug'),
      loadRows('donations', 'id, amount, currency, payment_status, created_at', 'created_at', 'id'),
      loadRows('form_submissions', 'id, type, created_at', 'created_at', 'id'),
      loadRows('contact_messages', 'id, subject, created_at', 'created_at', 'id'),
      loadRows('newsletter_subscribers', 'id, status, subscribed_at', 'subscribed_at', 'id'),
      cmsClient
        .from('form_submissions')
        .select('id, type, full_name, email, phone, subject, message, metadata, created_at')
        .order('created_at', { ascending: false })
        .limit(50),
      cmsClient
        .from('contact_messages')
        .select('id, name, email, phone, subject, message, status, created_at')
        .order('created_at', { ascending: false })
        .limit(50),
      cmsClient
        .from('newsletter_subscribers')
        .select('id, email, status, subscribed_at')
        .order('subscribed_at', { ascending: false })
        .limit(50),
    ])

  for (const result of [
    impactMetrics,
    metricHistoryResult,
    recentFormRows,
    recentContactRows,
    recentSubscriberRows,
  ]) {
    if (result.error) throw result.error
  }

  const now = new Date()
  const currentWindowStart = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  const previousWindowStart = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)
  const chartStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11, 1))
  const monthly = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(Date.UTC(chartStart.getUTCFullYear(), chartStart.getUTCMonth() + index, 1))
    return {
      month: date.toISOString().slice(0, 7),
      donations: 0,
      submissions: 0,
      contentUpdates: 0,
    }
  })
  const monthlyByKey = new Map(monthly.map((month) => [month.month, month]))
  const contentByCollection = new Map()
  let publishedContent = 0
  let contentUpdatedLast30Days = 0

  for (const row of contentRows) {
    const summary = contentByCollection.get(row.collection) || {
      collection: row.collection,
      total: 0,
      published: 0,
    }
    summary.total += 1
    if (row.is_published) {
      summary.published += 1
      publishedContent += 1
    }
    contentByCollection.set(row.collection, summary)

    const updatedAt = new Date(row.updated_at)
    if (updatedAt >= currentWindowStart) contentUpdatedLast30Days += 1
    if (updatedAt >= chartStart) {
      const month = monthlyByKey.get(updatedAt.toISOString().slice(0, 7))
      if (month) month.contentUpdates += 1
    }
  }

  const donationTotals = new Map()
  let completedDonations = 0
  let completedDonationsLast30Days = 0
  let completedDonationsPrevious30Days = 0
  for (const row of donations) {
    if (row.payment_status !== 'completed') continue
    const amount = Number(row.amount)
    if (!Number.isFinite(amount)) continue
    const currency = row.currency || 'Unknown'
    donationTotals.set(currency, (donationTotals.get(currency) || 0) + amount)
    completedDonations += 1
    const createdAt = new Date(row.created_at)
    if (createdAt >= currentWindowStart) completedDonationsLast30Days += 1
    else if (createdAt >= previousWindowStart) completedDonationsPrevious30Days += 1
    if (createdAt >= chartStart) {
      const month = monthlyByKey.get(createdAt.toISOString().slice(0, 7))
      if (month) month.donations += 1
    }
  }

  const submissionCounts = new Map()
  let submissionsLast30Days = 0
  let submissionsPrevious30Days = 0
  for (const row of submissions) {
    submissionCounts.set(row.type, (submissionCounts.get(row.type) || 0) + 1)
    const createdAt = new Date(row.created_at)
    if (createdAt >= currentWindowStart) submissionsLast30Days += 1
    else if (createdAt >= previousWindowStart) submissionsPrevious30Days += 1
    if (createdAt >= chartStart) {
      const month = monthlyByKey.get(createdAt.toISOString().slice(0, 7))
      if (month) month.submissions += 1
    }
  }

  const contactCounts = { total: contacts.length, last30Days: 0, previous30Days: 0 }
  for (const row of contacts) {
    const createdAt = new Date(row.created_at)
    if (createdAt >= currentWindowStart) contactCounts.last30Days += 1
    else if (createdAt >= previousWindowStart) contactCounts.previous30Days += 1
    if (createdAt >= chartStart) {
      const month = monthlyByKey.get(createdAt.toISOString().slice(0, 7))
      if (month) month.submissions += 1
    }
  }
  for (const row of contacts) {
    const subject = String(row.subject || '').toLowerCase()
    const type = subject.includes('volunteer')
      ? 'volunteer'
      : (subject.includes('partnership') ? 'partnership' : 'contact')
    submissionCounts.set(type, (submissionCounts.get(type) || 0) + 1)
  }

  const recentSubmissions = [
    ...(recentFormRows.data || []).map((row) => ({
      ...row,
      key: `form-${row.id}`,
      name: row.full_name,
      receivedAt: row.created_at,
    })),
    ...(recentContactRows.data || []).map((row) => {
      const subject = String(row.subject || '').toLowerCase()
      return {
        ...row,
        key: `contact-${row.id}`,
        type: subject.includes('volunteer')
          ? 'volunteer'
          : (subject.includes('partnership') ? 'partnership' : 'contact'),
        receivedAt: row.created_at,
      }
    }),
    ...(recentSubscriberRows.data || []).map((row) => ({
      ...row,
      key: `newsletter-${row.id}`,
      type: 'newsletter',
      name: '',
      receivedAt: row.subscribed_at,
      message: `Subscriber status: ${row.status || 'active'}`,
    })),
  ]
    .sort((left, right) => new Date(right.receivedAt) - new Date(left.receivedAt))
    .slice(0, 50)

  const recentContent = [...contentRows]
    .sort((left, right) => new Date(right.updated_at) - new Date(left.updated_at))
    .slice(0, 6)

  return {
    generatedAt: now.toISOString(),
    impactMetrics: impactMetrics.data || [],
    metricHistory: (metricHistoryResult.data || []).reverse(),
    content: {
      total: contentRows.length,
      published: publishedContent,
      drafts: contentRows.length - publishedContent,
      updatedLast30Days: contentUpdatedLast30Days,
      byCollection: [...contentByCollection.values()].sort((left, right) => left.collection.localeCompare(right.collection)),
      recent: recentContent,
    },
    donations: {
      completed: completedDonations,
      completedLast30Days: completedDonationsLast30Days,
      completedPrevious30Days: completedDonationsPrevious30Days,
      totalsByCurrency: [...donationTotals.entries()].map(([currency, amount]) => ({ currency, amount })),
    },
    submissions: {
      total: submissions.length + contacts.length,
      last30Days: submissionsLast30Days,
      previous30Days: submissionsPrevious30Days,
      byType: [...submissionCounts.entries()].map(([type, count]) => ({ type, count })),
      recent: recentSubmissions,
    },
    subscribers: {
      total: subscribers.length,
      active: subscribers.filter((subscriber) => subscriber.status === 'active').length,
    },
    monthly,
  }
}

export async function updateAdminImpactMetric(metricKey, value, displaySuffix) {
  if (!cmsClient) throw new Error('Supabase is not configured.')
  if (!Number.isSafeInteger(value) || value < 0 || typeof displaySuffix !== 'string' || displaySuffix.length > 12) {
    throw new Error('Provide a non-negative whole number and a display suffix of at most 12 characters.')
  }

  const { data, error } = await cmsClient
    .from('website_impact_metrics')
    .update({ value, display_suffix: displaySuffix })
    .eq('metric_key', metricKey)
    .select('metric_key, label, value, display_suffix, description, sort_order, updated_at')
    .single()

  if (error) throw error
  return data
}
