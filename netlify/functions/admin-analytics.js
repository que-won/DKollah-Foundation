import { getSupabaseClient } from './utils/supabase.js';
import { error, serverError, success, unauthorized } from './utils/response.js';

const pageSize = 1000;
const allowedMetricKeys = new Set([
  'families_reached',
  'communities_served',
  'emergencies_responded',
  'youth_jobs_created',
]);

export const handler = async (event) => {
  if (event.httpMethod !== 'GET' && event.httpMethod !== 'PUT') {
    return error('Method not allowed', [], 405);
  }

  let authenticatedAdmin = false;
  try {
    const token = (event.headers?.authorization || event.headers?.Authorization || '')
      .match(/^Bearer\s+([^\s]+)$/i)?.[1];
    if (!token) return unauthorized('Administrator authentication is required.');

    const { data: authData, error: authError } = await getSupabaseClient().auth.getUser(token);
    if (authError || authData.user?.app_metadata?.role !== 'admin') {
      return unauthorized('Administrator authentication is required.');
    }
    authenticatedAdmin = true;

    if (event.httpMethod === 'PUT') return updateImpactMetric(event);
    return await loadAnalytics();
  } catch (requestError) {
    console.error('[ADMIN_ANALYTICS_ERROR]', requestError);
    if (
      authenticatedAdmin ||
      /^Missing SUPABASE_(URL|SERVICE_ROLE_KEY)/.test(requestError.message || '')
    ) {
      const code = requestError.code ? `${requestError.code}: ` : '';
      return error('Unable to load website analytics.', [`${code}${requestError.message}`], 500);
    }
    return serverError('Unable to load website analytics.');
  }
};

async function updateImpactMetric(event) {
  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return error('Invalid JSON body.', [], 400);
  }

  if (
    !allowedMetricKeys.has(body.metric_key) ||
    !Number.isSafeInteger(body.value) ||
    body.value < 0 ||
    typeof body.display_suffix !== 'string' ||
    body.display_suffix.length > 12
  ) {
    return error('Provide a valid impact metric value and display suffix.', [], 400);
  }

  const { data, error: updateError } = await getSupabaseClient()
    .from('website_impact_metrics')
    .update({ value: body.value, display_suffix: body.display_suffix })
    .eq('metric_key', body.metric_key)
    .select('metric_key, label, value, display_suffix, description, sort_order, updated_at')
    .single();

  if (updateError) throw updateError;
  return success({ metric: data }, 'Impact figure updated.');
}

async function loadRows(table, columns, orderColumn) {
  const client = getSupabaseClient();
  const rows = [];

  for (let offset = 0; ; offset += pageSize) {
    const { data, error: queryError } = await client
      .from(table)
      .select(columns)
      .order(orderColumn, { ascending: true })
      .range(offset, offset + pageSize - 1);

    if (queryError) throw queryError;
    rows.push(...(data || []));
    if (!data || data.length < pageSize) return rows;
  }
}

async function loadAnalytics() {
  const client = getSupabaseClient();
  const [impactMetrics, metricHistory, contentRows, donations, submissions, subscribers] = await Promise.all([
    client
      .from('website_impact_metrics')
      .select('metric_key, label, value, display_suffix, description, sort_order, updated_at')
      .order('sort_order'),
    client
      .from('website_impact_metric_history')
      .select('metric_key, value, recorded_at')
      .order('recorded_at', { ascending: false })
      .limit(240),
    loadRows('site_content', 'collection, slug, title, is_published, updated_at', 'updated_at'),
    loadRows('donations', 'amount, currency, payment_status, created_at', 'created_at'),
    loadRows('form_submissions', 'type, created_at', 'created_at'),
    loadRows('newsletter_subscribers', 'status, subscribed_at', 'subscribed_at'),
  ]);

  for (const result of [impactMetrics, metricHistory]) {
    if (result.error) throw result.error;
  }

  const now = new Date();
  const currentWindowStart = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const previousWindowStart = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);
  const chartStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11, 1));
  const months = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(Date.UTC(chartStart.getUTCFullYear(), chartStart.getUTCMonth() + index, 1));
    return {
      month: date.toISOString().slice(0, 7),
      donations: 0,
      submissions: 0,
      contentUpdates: 0,
    };
  });
  const monthlyByKey = new Map(months.map((month) => [month.month, month]));
  const contentByCollection = new Map();
  let publishedContent = 0;
  let contentUpdatedLast30Days = 0;

  for (const row of contentRows) {
    const summary = contentByCollection.get(row.collection) || { collection: row.collection, total: 0, published: 0 };
    summary.total += 1;
    if (row.is_published) {
      summary.published += 1;
      publishedContent += 1;
    }
    contentByCollection.set(row.collection, summary);

    const updatedAt = new Date(row.updated_at);
    if (updatedAt >= currentWindowStart) contentUpdatedLast30Days += 1;
    if (updatedAt >= chartStart) {
      const month = monthlyByKey.get(updatedAt.toISOString().slice(0, 7));
      if (month) month.contentUpdates += 1;
    }
  }

  const donationTotals = new Map();
  let completedDonations = 0;
  let completedDonationsLast30Days = 0;
  let completedDonationsPrevious30Days = 0;
  for (const row of donations) {
    if (row.payment_status !== 'completed') continue;
    const amount = Number(row.amount);
    if (!Number.isFinite(amount)) continue;
    const currency = row.currency || 'Unknown';
    donationTotals.set(currency, (donationTotals.get(currency) || 0) + amount);
    completedDonations += 1;
    const createdAt = new Date(row.created_at);
    if (createdAt >= currentWindowStart) completedDonationsLast30Days += 1;
    else if (createdAt >= previousWindowStart) completedDonationsPrevious30Days += 1;
    if (createdAt >= chartStart) {
      const month = monthlyByKey.get(createdAt.toISOString().slice(0, 7));
      if (month) month.donations += 1;
    }
  }

  const submissionCounts = new Map();
  let submissionsLast30Days = 0;
  let submissionsPrevious30Days = 0;
  for (const row of submissions) {
    submissionCounts.set(row.type, (submissionCounts.get(row.type) || 0) + 1);
    const createdAt = new Date(row.created_at);
    if (createdAt >= currentWindowStart) submissionsLast30Days += 1;
    else if (createdAt >= previousWindowStart) submissionsPrevious30Days += 1;
    if (createdAt >= chartStart) {
      const month = monthlyByKey.get(createdAt.toISOString().slice(0, 7));
      if (month) month.submissions += 1;
    }
  }

  const activeSubscribers = subscribers.filter((subscriber) => subscriber.status === 'active').length;
  const recentContent = [...contentRows]
    .sort((left, right) => new Date(right.updated_at) - new Date(left.updated_at))
    .slice(0, 6);

  return success({
    generatedAt: now.toISOString(),
    impactMetrics: impactMetrics.data || [],
    metricHistory: (metricHistory.data || []).reverse(),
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
      total: submissions.length,
      last30Days: submissionsLast30Days,
      previous30Days: submissionsPrevious30Days,
      byType: [...submissionCounts.entries()].map(([type, count]) => ({ type, count })),
    },
    subscribers: {
      total: subscribers.length,
      active: activeSubscribers,
    },
    monthly: months,
  });
}
