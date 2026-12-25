const imageFieldPattern = /(^|_)(image|images|photo|photos|picture|pictures|gallery|galleries|thumbnail|thumbnails|avatar|avatars|logo|logos|media|media_id|media_ids)(_|$)|(^|_)(cover|hero|banner)_(image|images)(_|$)/i

function isImageField(key) {
  const normalized = String(key)
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .toLowerCase()
  return imageFieldPattern.test(normalized)
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function labelForField(value) {
  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function renderValue(value) {
  if (value === null || value === undefined || value === '') return ''

  if (Array.isArray(value)) {
    const items = value.map((item) => renderValue(item)).filter(Boolean)
    return items.length ? `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>` : ''
  }

  if (typeof value === 'object') {
    const fields = Object.entries(value)
      .filter(([key]) => !isImageField(key))
      .filter(([key]) => key.toLowerCase() !== 'id')
      .map(([key, fieldValue]) => {
        const rendered = renderValue(fieldValue)
        return rendered
          ? `<div class="nested-field"><dt>${escapeHtml(labelForField(key))}</dt><dd>${rendered}</dd></div>`
          : ''
      })
      .filter(Boolean)

    return fields.length ? `<dl>${fields.join('')}</dl>` : ''
  }

  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return escapeHtml(value).replace(/\r?\n/g, '<br>')
}

function renderRecord(record) {
  const fields = Object.entries(record.content || {})
    .filter(([key]) => !isImageField(key) && key.toLowerCase() !== 'id')
    .map(([key, value]) => {
      const rendered = renderValue(value)
      return rendered
        ? `<div class="field"><dt>${escapeHtml(labelForField(key))}</dt><dd>${rendered}</dd></div>`
        : ''
    })
    .filter(Boolean)

  return `
    <article class="record">
      <header class="record-header">
        <h3>${escapeHtml(record.title || 'Untitled entry')}</h3>
        <p><strong>Slug:</strong> ${escapeHtml(record.slug || '—')}</p>
        <p><strong>Publication:</strong> ${record.is_published ? 'Published' : 'Draft'}</p>
      </header>
      ${fields.length ? `<dl class="fields">${fields.join('')}</dl>` : '<p class="empty">No text fields are available for this entry.</p>'}
    </article>
  `
}

export function buildContentPdfHtml(groups, exportedAt = new Date()) {
  const date = new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(exportedAt)
  const records = groups.flatMap((group) => group.records.map((record) => ({
    ...record,
    collectionLabel: group.label,
  })))
  const singleRecord = records.length === 1 ? records[0] : null
  const reportTitle = singleRecord
    ? `${singleRecord.collectionLabel}: ${singleRecord.title}`
    : 'DKollah Foundation — Website Content'
  const reportDescription = singleRecord
    ? `${singleRecord.collectionLabel} content • Exported ${date}`
    : `Programs, projects, and news • Exported ${date}`
  const content = groups.map((group) => {
    const entries = group.records.length
      ? group.records.map(renderRecord).join('')
      : '<p class="empty">No entries found.</p>'

    return `
      <section class="collection">
        <h2>${escapeHtml(group.label)} <span>(${group.records.length})</span></h2>
        ${entries}
      </section>
    `
  }).join('')

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(reportTitle)} — ${escapeHtml(date)}</title>
  <style>
    :root { color-scheme: light; font-family: Arial, Helvetica, sans-serif; color: #243447; background: #f1f5f9; }
    * { box-sizing: border-box; }
    body { max-width: 900px; min-height: 100vh; margin: 24px auto; padding: 34px 42px; background: #ffffff; box-shadow: 0 12px 40px rgba(10, 59, 95, 0.12); line-height: 1.6; }
    .letterhead { position: relative; display: grid; grid-template-columns: 64px minmax(0, 1fr) auto; align-items: center; gap: 16px; padding: 0 0 18px; border-bottom: 1px solid #dbe4ec; }
    .letterhead::after { position: absolute; bottom: -2px; left: 0; width: 76px; height: 4px; border-radius: 4px; background: #32B9E8; content: ''; }
    .logo-frame { position: relative; display: grid; width: 64px; height: 64px; place-items: center; overflow: hidden; border: 1px solid #e2e8f0; border-radius: 14px; background: #ffffff; }
    .letterhead-logo { width: 100%; height: 100%; padding: 4px; object-fit: contain; }
    .logo-fallback { display: none; color: #0A3B5F; font-size: 20px; font-weight: 900; }
    .organization-name { margin: 0; color: #0A3B5F; font-size: 17px; font-weight: 800; line-height: 1.25; }
    .organization-tagline { margin: 4px 0 7px; color: #64748b; font-size: 11px; }
    .organization-contact { display: flex; flex-wrap: wrap; gap: 4px 13px; color: #475569; font-size: 10px; }
    .organization-contact a { color: #0A3B5F; text-decoration: none; }
    .letterhead-label { align-self: start; padding: 6px 9px; border: 1px solid #f2d2bf; border-radius: 999px; color: #a3400c; background: #fff7ed; font-size: 8px; font-weight: 800; letter-spacing: 0.11em; text-align: center; text-transform: uppercase; white-space: nowrap; }
    .report-heading { margin: 30px 0 28px; padding-left: 17px; border-left: 4px solid #32B9E8; }
    .report-kicker { margin: 0 0 8px; color: #168EAD; font-size: 9px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }
    h1 { margin: 0; color: #0A3B5F; font-size: 27px; line-height: 1.2; }
    .report-description { margin: 8px 0 0; color: #64748b; font-size: 11px; }
    .notice { display: flex; align-items: flex-start; gap: 8px; margin-top: 15px; padding: 9px 11px; border: 1px solid #f2d2bf; border-radius: 7px; color: #7c3b16; background: #fffaf6; font-size: 10px; line-height: 1.5; }
    .notice-mark { flex: 0 0 auto; color: #EA580C; font-weight: 900; }
    .collection { margin-top: 24px; }
    h2 { display: flex; align-items: center; gap: 9px; margin: 0 0 14px; padding-bottom: 9px; border-bottom: 1px solid #dbe4ec; color: #0A3B5F; font-size: 16px; }
    h2 span { display: inline-grid; min-width: 23px; height: 23px; place-items: center; padding: 0 6px; border-radius: 999px; color: #0A3B5F; background: #eaf8fd; font-size: 10px; font-weight: 700; }
    h3 { margin: 0 0 10px; color: #0A3B5F; font-size: 14px; line-height: 1.4; }
    .record { margin: 0 0 14px; overflow: hidden; border: 1px solid #dbe4ec; border-radius: 9px; background: #ffffff; break-inside: avoid; }
    .record-header { padding: 13px 15px 11px; border-bottom: 1px solid #e8eef3; background: #f8fbfd; }
    .record-header p { display: inline-block; margin: 0 13px 0 0; color: #475569; font-size: 9px; overflow-wrap: anywhere; }
    .record-header strong { color: #0A3B5F; }
    .fields, .fields dl { display: grid; gap: 0; margin: 0; }
    .field, .nested-field { min-width: 0; }
    .field { padding: 10px 15px; border-bottom: 1px solid #edf1f5; }
    .field:last-child { border-bottom: 0; }
    dt { margin-bottom: 3px; color: #0A3B5F; font-size: 9px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
    dd { margin: 0; color: #334155; font-size: 10px; overflow-wrap: anywhere; }
    .nested-field + .nested-field { margin-top: 6px; }
    dd ul { margin: 5px 0 0; padding-left: 17px; }
    dd li { padding-left: 2px; }
    dd li + li { margin-top: 3px; }
    .empty { padding: 14px; border: 1px dashed #cbd5e1; border-radius: 7px; color: #64748b; font-size: 11px; }
    .report-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 32px; padding-top: 10px; border-top: 1px solid #dbe4ec; color: #64748b; font-size: 8px; }
    .report-footer strong { color: #0A3B5F; }
    .footer-accent { width: 26px; height: 3px; border-radius: 3px; background: #EA580C; }
    @page { size: A4; margin: 38mm 17mm 23mm; }
    @media print {
      :root { background: #ffffff; }
      body { max-width: none; min-height: 0; margin: 0; padding: 0; box-shadow: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .letterhead { position: fixed; top: -29mm; right: 0; left: 0; grid-template-columns: 48px minmax(0, 1fr) auto; gap: 10px; padding-bottom: 9px; background: #ffffff; }
      .logo-frame { width: 48px; height: 48px; border-radius: 10px; }
      .organization-name { font-size: 13px; }
      .organization-tagline { margin: 2px 0 4px; font-size: 8px; }
      .organization-contact { gap: 3px 9px; font-size: 7px; }
      .letterhead-label { padding: 5px 7px; font-size: 6px; }
      .report-heading { margin: 0 0 20px; }
      .report-heading { break-inside: avoid; }
      .report-footer { position: fixed; right: 0; bottom: -17mm; left: 0; margin: 0; padding-top: 6px; background: #ffffff; }
      .record { border-color: #cbd5e1; }
      .collection + .collection { break-before: page; }
      .collection h2 { break-after: avoid; }
      .record-header { break-after: avoid; }
    }
  </style>
</head>
<body>
  <header class="letterhead">
    <span class="logo-frame">
      <img class="letterhead-logo" src="https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/DFOHD_Logo_bw8leh.jpg" alt="DKollah Foundation logo">
      <span class="logo-fallback" aria-hidden="true">DK</span>
    </span>
    <div>
      <p class="organization-name">DKollah Foundation for Hope &amp; Development</p>
      <p class="organization-tagline">Building sustainable solutions for communities in need.</p>
      <div class="organization-contact">
        <a href="mailto:info@dkollah.org">info@dkollah.org</a>
        <span>dkollah.org</span>
        <span>Liberia</span>
      </div>
    </div>
    <span class="letterhead-label">Official content record</span>
  </header>
  <main>
    <section class="report-heading">
      <p class="report-kicker">Website content reference</p>
      <h1>${escapeHtml(reportTitle)}</h1>
      <p class="report-description">${escapeHtml(reportDescription)}</p>
      <p class="notice"><span class="notice-mark" aria-hidden="true">i</span><span>Image fields and image galleries are intentionally omitted. Text and other content fields are included for reference when editing or adding entries in Content &amp; Images.</span></p>
    </section>
    ${content}
  </main>
  <footer class="report-footer">
    <span><strong>DKollah Foundation for Hope &amp; Development</strong> · dkollah.org · info@dkollah.org</span>
    <span>Website content reference</span>
    <span class="footer-accent" aria-hidden="true"></span>
  </footer>
</body>
</html>`
}

export function openContentPdfWindow() {
  const printWindow = window.open('', '_blank')
  if (!printWindow) return null

  printWindow.document.write('<!doctype html><title>Preparing content PDF</title><p style="font:16px Arial;padding:24px">Preparing your content PDF…</p>')
  return printWindow
}

export async function printContentPdf(printWindow, groups) {
  printWindow.document.open()
  printWindow.document.write(buildContentPdfHtml(groups))
  printWindow.document.close()
  const logo = printWindow.document.querySelector('.letterhead-logo')
  if (logo && !logo.complete) {
    await Promise.race([
      new Promise((resolve) => {
        logo.addEventListener('load', resolve, { once: true })
        logo.addEventListener('error', resolve, { once: true })
      }),
      new Promise((resolve) => window.setTimeout(resolve, 3000)),
    ])
  }
  if (logo && !logo.naturalWidth) {
    logo.hidden = true
    const fallback = printWindow.document.querySelector('.logo-fallback')
    if (fallback) fallback.style.display = 'grid'
  }
  printWindow.focus()
  printWindow.print()
}

