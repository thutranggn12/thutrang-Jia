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

const activityDialog = document.querySelector('.activity-dialog')
const dialogTitle = activityDialog.querySelector('h2')
const dialogContent = activityDialog.querySelector('.activity-dialog-content')

document.querySelectorAll('.activity-action[aria-haspopup="dialog"]').forEach((button) => {
  const card = button.closest('.activity-card')

  button.addEventListener('click', () => {
    const image = card.querySelector('img').cloneNode()
    image.removeAttribute('loading')
    dialogTitle.textContent = card.querySelector('h3').textContent
    dialogContent.replaceChildren(image, card.querySelector('template').content.cloneNode(true))
    button.focus({ preventScroll: true })
    activityDialog.showModal()
    dialogContent.scrollTop = 0
  })
})
