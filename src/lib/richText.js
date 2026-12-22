const allowedTags = new Set([
  'A',
  'BLOCKQUOTE',
  'BR',
  'EM',
  'H2',
  'H3',
  'H4',
  'LI',
  'OL',
  'P',
  'STRONG',
  'U',
  'UL',
])

export function safeContentUrl(value) {
  const url = String(value || '').trim()
  if (url.startsWith('/')) {
    if (url.startsWith('//') || url.includes('\\')) return ''
    try {
      const parsed = new URL(url, window.location.origin)
      return parsed.origin === window.location.origin
        ? `${parsed.pathname}${parsed.search}${parsed.hash}`
        : ''
    } catch {
      return ''
    }
  }

  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'https:' && parsed.hostname) return parsed.href
    if (parsed.protocol === 'mailto:' && parsed.pathname.includes('@')) return parsed.href
  } catch {
    return ''
  }
  return ''
}

function copySafeNode(node, documentRef) {
  if (node.nodeType === Node.TEXT_NODE) {
    return documentRef.createTextNode(node.textContent || '')
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return documentRef.createDocumentFragment()

  const source = node
  const tag = source.tagName.toUpperCase()
  const children = Array.from(source.childNodes, (child) => copySafeNode(child, documentRef))

  if (!allowedTags.has(tag)) {
    const fragment = documentRef.createDocumentFragment()
    children.forEach((child) => fragment.append(child))
    return fragment
  }

  const element = documentRef.createElement(tag.toLowerCase())
  if (tag === 'A') {
    const href = safeContentUrl(source.getAttribute('href'))
    if (href) {
      element.setAttribute('href', href)
      if (/^https:\/\//i.test(href)) {
        element.setAttribute('target', '_blank')
        element.setAttribute('rel', 'noopener noreferrer')
      }
    }
  }
  children.forEach((child) => element.append(child))
  return element
}

export function sanitizeRichText(value) {
  const parser = new DOMParser()
  const parsed = parser.parseFromString(String(value || ''), 'text/html')
  const fragment = document.createDocumentFragment()
  Array.from(parsed.body.childNodes)
    .map((node) => copySafeNode(node, document))
    .forEach((node) => fragment.append(node))

  const container = document.createElement('div')
  container.append(fragment)
  return container.innerHTML
}
