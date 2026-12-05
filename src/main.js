const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue

      entry.target.classList.add('is-revealed')
      observer.unobserve(entry.target)
    }
  }, { threshold: 0.15 })

  document.querySelectorAll('.activity-card').forEach((card) => observer.observe(card))
}
