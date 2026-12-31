const OPENING = 1300

export const initEnvelope = (root, content, onOpen) => {
  const envelope = root.querySelector('.envelope')
  let opening

  envelope.addEventListener('click', () => {
    if (root.classList.contains('is-open')) {
      return
    }

    root.classList.add('is-open')
    envelope.setAttribute('aria-expanded', 'true')
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : OPENING

    opening = setTimeout(() => {
      content.hidden = false
      envelope.disabled = true
      onOpen?.()
      content.focus({ preventScroll: true })
    }, delay)
  })

  const seal = () => {
    clearTimeout(opening)
    root.classList.remove('is-open')
    envelope.setAttribute('aria-expanded', 'false')
    envelope.disabled = false
    content.hidden = true
  }

  return { seal }
}
