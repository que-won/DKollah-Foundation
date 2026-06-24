import { ref, onMounted } from 'vue'

export function useIntersectionObserver(threshold = 0.1) {
  const elements = ref([])
  const isVisible = ref({})

  onMounted(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible.value[entry.target.id] = true
            entry.target.classList.add('aos-animate')
          }
        })
      },
      { threshold },
    )

    document.querySelectorAll('[data-aos]').forEach((element) => {
      observer.observe(element)
    })
  })

  return { isVisible }
}

export function useScrollReveal() {
  const revealElements = (selector = '.reveal') => {
    const elements = document.querySelectorAll(selector)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )

    elements.forEach((element) => observer.observe(element))
  }

  return { revealElements }
}
