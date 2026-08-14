const moduleGroups = import.meta.glob(
  ['../data/**/*.{js,ts}', '../content/**/*.{js,ts}', '../constants/**/*.{js,ts}', '../store/**/*.{js,ts}'],
  { eager: true }
);

const DEFAULT_FUNDRAISER_URL = import.meta.env.VITE_DEFAULT_FUNDRAISER_URL || '#';

function isDonationPage() {
  return /donat(e|ion|ions)?/i.test(window.location.pathname);
}

function money(value) {
  const amount = Number(value || 0);
  if (!amount) return 'Goal to be announced';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

function text(value, fallback = '') {
  if (Array.isArray(value)) return value.filter(Boolean).join(', ');
  return String(value || fallback).trim();
}

function normalizeCampaign(item, index) {
  const title = text(item.title || item.name || item.heading, `Campaign ${index + 1}`);
  const fullDescription = text(
    item.fullDescription || item.longDescription || item.description || item.details || item.summary
  );
  const shortDescription = text(
    item.shortDescription || item.excerpt || item.summary || fullDescription,
    'Support this DKollah Foundation project through our active fundraising campaign.'
  );
  const image = item.image || item.featuredImage || item.thumbnail || item.img || item.cover || '';
  const fundraiserUrl = item.fundraiserUrl || item.donationUrl || item.campaignUrl || item.externalDonationUrl;

  return {
    id: item.id || item.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title,
    slug: item.slug || '',
    image,
    shortDescription,
    fullDescription: fullDescription || shortDescription,
    objectives: item.objectives || item.goals || item.aims || [],
    beneficiaries: item.beneficiaries || item.beneficiary || item.audience || '',
    location: item.location || item.community || item.region || '',
    category: item.category || item.type || 'Campaign',
    targetAmount: item.targetAmount || item.fundraisingGoal || item.goalAmount || item.goal || 0,
    amountRaised: item.amountRaised || item.raisedAmount || item.raised || 0,
    fundraiserUrl: fundraiserUrl || DEFAULT_FUNDRAISER_URL,
    featured: Boolean(item.featured),
    status: item.status || item.progressStatus || 'Active',
  };
}

function getExportedArrays() {
  return Object.values(moduleGroups).flatMap((module) =>
    Object.entries(module)
      .filter(([key, value]) => Array.isArray(value) && /project|program|campaign|initiative/i.test(key))
      .map(([, value]) => value)
  );
}

function getCampaigns() {
  const seen = new Set();
  const candidates = getExportedArrays()
    .flat()
    .filter((item) => item && typeof item === 'object')
    .map(normalizeCampaign)
    .filter((item) => {
      const status = text(item.status).toLowerCase();
      return !['inactive', 'closed', 'archived', 'completed'].includes(status);
    })
    .filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });

  return candidates;
}

function injectStyles() {
  if (document.getElementById('donation-campaign-enhancer-styles')) return;
  const style = document.createElement('style');
  style.id = 'donation-campaign-enhancer-styles';
  style.textContent = `
    .campaign-donation-section {
      padding: 72px 20px;
      background: #f8fafc;
    }
    .campaign-donation-inner {
      width: min(1180px, 100%);
      margin: 0 auto;
    }
    .campaign-donation-kicker {
      margin: 0 0 8px;
      color: #155e75;
      font-size: 0.83rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .campaign-donation-title {
      margin: 0;
      color: #0f172a;
      font-size: clamp(2rem, 4vw, 3.2rem);
      line-height: 1.08;
      letter-spacing: 0;
    }
    .campaign-donation-copy {
      max-width: 760px;
      margin: 16px 0 32px;
      color: #475569;
      font-size: 1.03rem;
      line-height: 1.75;
    }
    .campaign-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
      gap: 22px;
    }
    .campaign-card {
      overflow: hidden;
      display: flex;
      min-height: 100%;
      flex-direction: column;
      background: #ffffff;
      border: 1px solid #dbe4ee;
      border-radius: 8px;
      box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
      transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
    }
    .campaign-card:hover {
      transform: translateY(-4px);
      border-color: #9cc8b4;
      box-shadow: 0 18px 44px rgba(15, 23, 42, 0.12);
    }
    .campaign-card-image {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      background: linear-gradient(135deg, #e0f2fe, #dcfce7);
    }
    .campaign-card-body {
      display: flex;
      flex: 1;
      flex-direction: column;
      padding: 22px;
    }
    .campaign-card-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
      color: #0f766e;
      font-size: 0.78rem;
      font-weight: 800;
      text-transform: uppercase;
    }
    .campaign-status {
      padding: 5px 9px;
      border-radius: 999px;
      background: #ecfdf5;
      color: #166534;
      white-space: nowrap;
    }
    .campaign-card h3 {
      margin: 0 0 10px;
      color: #0f172a;
      font-size: 1.22rem;
      line-height: 1.35;
      letter-spacing: 0;
    }
    .campaign-description {
      display: -webkit-box;
      overflow: hidden;
      margin: 0 0 18px;
      color: #475569;
      line-height: 1.65;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
    }
    .campaign-target {
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid #e2e8f0;
      color: #334155;
      font-weight: 700;
    }
    .campaign-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 18px;
    }
    .campaign-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 42px;
      padding: 0 16px;
      border: 1px solid #155e75;
      border-radius: 6px;
      background: #155e75;
      color: #ffffff;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
      transition: background 160ms ease, color 160ms ease, transform 160ms ease;
    }
    .campaign-button:hover {
      transform: translateY(-1px);
      background: #0f4758;
      color: #ffffff;
    }
    .campaign-button.secondary {
      background: #ffffff;
      color: #155e75;
    }
    .campaign-button.secondary:hover {
      background: #e6f6f3;
      color: #0f4758;
    }
    .campaign-empty {
      padding: 36px;
      border: 1px dashed #94a3b8;
      border-radius: 8px;
      background: #ffffff;
      color: #475569;
      text-align: center;
    }
    .campaign-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9998;
      display: grid;
      place-items: center;
      padding: 18px;
      background: rgba(15, 23, 42, 0.62);
      opacity: 0;
      pointer-events: none;
      transition: opacity 160ms ease;
    }
    .campaign-modal-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }
    .campaign-modal {
      width: min(900px, 100%);
      max-height: min(90vh, 860px);
      overflow: auto;
      background: #ffffff;
      border-radius: 8px;
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
      transform: translateY(16px) scale(0.98);
      transition: transform 180ms ease;
    }
    .campaign-modal-backdrop.open .campaign-modal {
      transform: translateY(0) scale(1);
    }
    .campaign-modal-image {
      width: 100%;
      max-height: 360px;
      object-fit: cover;
      background: linear-gradient(135deg, #e0f2fe, #dcfce7);
    }
    .campaign-modal-content {
      padding: 28px;
    }
    .campaign-modal-header {
      display: flex;
      align-items: start;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 18px;
    }
    .campaign-modal h2 {
      margin: 0;
      color: #0f172a;
      font-size: clamp(1.6rem, 4vw, 2.35rem);
      line-height: 1.15;
      letter-spacing: 0;
    }
    .campaign-modal-close {
      display: inline-grid;
      flex: 0 0 42px;
      width: 42px;
      height: 42px;
      place-items: center;
      border: 1px solid #cbd5e1;
      border-radius: 50%;
      background: #ffffff;
      color: #0f172a;
      font-size: 1.5rem;
      cursor: pointer;
    }
    .campaign-modal p,
    .campaign-modal li {
      color: #475569;
      line-height: 1.7;
    }
    .campaign-detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
      margin: 22px 0;
    }
    .campaign-detail {
      padding: 14px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      background: #f8fafc;
    }
    .campaign-detail strong {
      display: block;
      margin-bottom: 4px;
      color: #0f172a;
      font-size: 0.8rem;
      text-transform: uppercase;
    }
    .campaign-progress {
      overflow: hidden;
      height: 10px;
      margin: 16px 0 8px;
      border-radius: 999px;
      background: #e2e8f0;
    }
    .campaign-progress span {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: #16a34a;
    }
    @media (max-width: 640px) {
      .campaign-donation-section {
        padding: 52px 16px;
      }
      .campaign-modal-content {
        padding: 22px;
      }
      .campaign-actions {
        flex-direction: column;
      }
      .campaign-button {
        width: 100%;
      }
    }
  `;
  document.head.appendChild(style);
}

function hideLegacyPaymentSections(root) {
  const paymentWords = [
    'flutterwave',
    'mobile money',
    'credit',
    'debit',
    'card',
    'billing',
    'payment information',
    'donation amount',
    'select amount',
    'amount selector',
  ];

  const candidates = Array.from(root.querySelectorAll('section, form, .payment, [class*="payment"], [id*="payment"], [class*="donation"], [id*="donation"]'));
  candidates.forEach((node) => {
    if (node.classList.contains('campaign-donation-section')) return;
    const textContent = node.textContent.toLowerCase();
    if (paymentWords.some((word) => textContent.includes(word))) {
      node.dataset.legacyPaymentHidden = 'true';
      node.hidden = true;
    }
  });
}

function progressPercent(campaign) {
  const target = Number(campaign.targetAmount || 0);
  const raised = Number(campaign.amountRaised || 0);
  if (!target || !raised) return 0;
  return Math.max(0, Math.min(100, Math.round((raised / target) * 100)));
}

function campaignImage(campaign) {
  return campaign.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 750%22%3E%3Crect width=%221200%22 height=%22750%22 fill=%22%23e0f2fe%22/%3E%3Cpath d=%22M0 620 290 410l180 120 240-230 490 360v90H0z%22 fill=%22%23155e75%22 opacity=%220.9%22/%3E%3Ccircle cx=%22920%22 cy=%22200%22 r=%2290%22 fill=%22%23fbbf24%22/%3E%3C/svg%3E';
}

function openFundraiser(campaign) {
  // Prefer internal donate flow: navigate to donate page with query to open modal
  const slug = campaign.slug || campaign.id || '';
  const title = campaign.title || '';
  const encoded = encodeURIComponent(String(slug));
  const encodedTitle = encodeURIComponent(String(title));
  window.location.href = `/donate?open=1&campaign=${encoded}&campaignTitle=${encodedTitle}&amount=10`;
}

function createModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'campaign-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(backdrop);

  function close() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  function open(campaign) {
    const percent = progressPercent(campaign);
    const objectives = Array.isArray(campaign.objectives) ? campaign.objectives : text(campaign.objectives).split(/\n|;/).filter(Boolean);
    backdrop.innerHTML = `
      <article class="campaign-modal">
        <img class="campaign-modal-image" src="${campaignImage(campaign)}" alt="">
        <div class="campaign-modal-content">
          <div class="campaign-modal-header">
            <div>
              <p class="campaign-card-meta">${campaign.category}<span class="campaign-status">${campaign.status}</span></p>
              <h2>${campaign.title}</h2>
            </div>
            <button class="campaign-modal-close" type="button" aria-label="Close campaign details">&times;</button>
          </div>
          <p>${campaign.fullDescription}</p>
          ${objectives.length ? `
            <h3>Objectives</h3>
            <ul>${objectives.map((item) => `<li>${text(item)}</li>`).join('')}</ul>
          ` : ''}
          <div class="campaign-detail-grid">
            <div class="campaign-detail"><strong>Beneficiaries</strong>${text(campaign.beneficiaries, 'Community members')}</div>
            <div class="campaign-detail"><strong>Location</strong>${text(campaign.location, 'Liberia')}</div>
            <div class="campaign-detail"><strong>Target</strong>${money(campaign.targetAmount)}</div>
            <div class="campaign-detail"><strong>Raised</strong>${campaign.amountRaised ? money(campaign.amountRaised) : 'To be updated'}</div>
          </div>
          ${percent ? `<div class="campaign-progress" aria-label="${percent}% funded"><span style="width:${percent}%"></span></div>` : ''}
          <div class="campaign-actions">
            <button class="campaign-button" type="button" data-modal-donate>Donate Now</button>
          </div>
        </div>
      </article>
    `;
    backdrop.querySelector('.campaign-modal-close').addEventListener('click', close);
    backdrop.querySelector('[data-modal-donate]').addEventListener('click', () => openFundraiser(campaign));
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  return { open, close };
}

function card(campaign, modal) {
  const article = document.createElement('article');
  article.className = 'campaign-card';
  article.innerHTML = `
    <img class="campaign-card-image" src="${campaignImage(campaign)}" alt="">
    <div class="campaign-card-body">
      <div class="campaign-card-meta">
        <span>${campaign.category}</span>
        <span class="campaign-status">${campaign.status}</span>
      </div>
      <h3>${campaign.title}</h3>
      <p class="campaign-description">${campaign.shortDescription}</p>
      <div class="campaign-target">Target: ${money(campaign.targetAmount)}</div>
        <div class="campaign-actions">
          <button class="campaign-button secondary" type="button" data-view-details>View Details</button>
          <button class="campaign-button" type="button" data-card-donate aria-label="Open donate popup for ${campaign.title}">Donate Now</button>
        </div>
    </div>
  `;
  article.querySelector('[data-view-details]').addEventListener('click', () => modal.open(campaign));
  const donateBtn = article.querySelector('[data-card-donate]');
  if (donateBtn) {
    donateBtn.addEventListener('click', () => openFundraiser(campaign));
    if (!campaign.fundraiserUrl || campaign.fundraiserUrl === '#') {
      donateBtn.setAttribute('aria-disabled', 'true');
    }
  }
  return article;
}

function renderCampaignSection(campaigns) {
  const section = document.createElement('section');
  section.className = 'campaign-donation-section';
  section.innerHTML = `
    <div class="campaign-donation-inner">
      <p class="campaign-donation-kicker">Campaign-based giving</p>
      <h2 class="campaign-donation-title">Support Our Projects & Programs</h2>
      <p class="campaign-donation-copy">Choose a project or program below and give through its dedicated fundraising page. Direct card, Flutterwave, and Mobile Money payments are paused while we complete our payment setup.</p>
      <div class="${campaigns.length ? 'campaign-grid' : 'campaign-empty'}" data-campaign-list>
        ${campaigns.length ? '' : 'No active fundraising campaigns are available right now. Please check back soon for new opportunities to support DKollah Foundation programs.'}
      </div>
    </div>
  `;

  if (campaigns.length) {
    const modal = createModal();
    const list = section.querySelector('[data-campaign-list]');
    campaigns.forEach((campaign) => list.appendChild(card(campaign, modal)));
  }

  return section;
}

function mount() {
  if (!isDonationPage() || document.querySelector('.campaign-donation-section')) return;
  injectStyles();

  const main = document.querySelector('main') || document.body;
  hideLegacyPaymentSections(main);

  const section = renderCampaignSection(getCampaigns());
  const hero = main.querySelector('section, header, .hero, [class*="hero"], [id*="hero"]');
  if (hero && hero.parentElement) {
    hero.insertAdjacentElement('afterend', section);
  } else {
    main.prepend(section);
  }
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  const run = () => requestAnimationFrame(mount);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }

  window.addEventListener('popstate', run);
  document.addEventListener('click', () => setTimeout(run, 40), true);
}
