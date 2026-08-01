import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

const projectCardCopy = new Map([
  ['Community Health Outreach', 'Children Slippers Donation'],
  [
    'Mobile care and health education bring essential services closer to underserved families.',
    'Children in Gbehyi Guawin, Nimba received slippers as a compassionate gift extending the tournament’s impact beyond the field.'
  ]
])

const syncChildrenSlippersCardCopy = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()

  while (node) {
    projectCardCopy.forEach((replacement, original) => {
      if (node.nodeValue?.includes(original)) {
        node.nodeValue = node.nodeValue.replace(original, replacement)
      }
    })

    node = walker.nextNode()
  }
}

requestAnimationFrame(syncChildrenSlippersCardCopy)

new MutationObserver(syncChildrenSlippersCardCopy).observe(document.body, {
  childList: true,
  subtree: true
})
import './services/formEnhancer';
import './form-overrides.css'
import './project-page-content-fix.js'
