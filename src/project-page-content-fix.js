const projectCardContent = {
  oldTitle: 'School Support Program',
  title: 'Unity Sport Tournament',
  oldDescription:
    'We help children stay in school with supplies, mentoring, and practical learning support.',
  description:
    'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sport Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens. The tournament was designed to foster unity among youth and community members, using sports as a platform for peace, cooperation, and social cohesion.',
}

let projectCardObserver
let projectCardTimer

function isProjectPage() {
  const routeText = `${window.location.pathname} ${window.location.hash}`.toLowerCase()
  const headingText = Array.from(document.querySelectorAll('h1, h2'))
    .map((heading) => heading.textContent || '')
    .join(' ')
    .toLowerCase()

  return routeText.includes('project') || headingText.includes('project')
}

function replaceTextContent(root, from, to) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const textNodes = []

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode)
  }

  textNodes.forEach((node) => {
    if (node.nodeValue?.includes(from)) {
      node.nodeValue = node.nodeValue.replace(from, to)
    }
  })
}

function updateProjectCardContent() {
  if (!isProjectPage()) return

  replaceTextContent(document.body, projectCardContent.oldTitle, projectCardContent.title)
  replaceTextContent(document.body, projectCardContent.oldDescription, projectCardContent.description)
}

function scheduleProjectCardUpdate() {
  window.clearTimeout(projectCardTimer)
  projectCardTimer = window.setTimeout(updateProjectCardContent, 80)
}

function startProjectCardUpdate() {
  scheduleProjectCardUpdate()

  projectCardObserver = new MutationObserver(scheduleProjectCardUpdate)
  projectCardObserver.observe(document.body, { childList: true, subtree: true })

  window.addEventListener('popstate', scheduleProjectCardUpdate)
  window.addEventListener('hashchange', scheduleProjectCardUpdate)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startProjectCardUpdate, { once: true })
} else {
  startProjectCardUpdate()
}

export function stopProjectCardUpdate() {
  projectCardObserver?.disconnect()
  window.removeEventListener('popstate', scheduleProjectCardUpdate)
  window.removeEventListener('hashchange', scheduleProjectCardUpdate)
}
