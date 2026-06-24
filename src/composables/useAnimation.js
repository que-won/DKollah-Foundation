import { ref, onMounted, watch } from 'vue'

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

export function useCounterAnimation(targetNumber, duration = 2000) {
  const currentValue = ref(0)
  let animationFrameId = null

  const startCount = () => {
    // Parse the number - remove non-numeric characters except decimals
    const cleanNumber = parseInt(targetNumber.toString().replace(/\D/g, ''), 10)
    if (isNaN(cleanNumber)) return

    const startTime = Date.now()
    const increment = cleanNumber / (duration / 16) // 60fps

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      currentValue.value = Math.floor(cleanNumber * progress)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        currentValue.value = cleanNumber
      }
    }

    animate()
  }

  const stopCount = () => {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId)
    }
  }

  return { currentValue, startCount, stopCount }
}
