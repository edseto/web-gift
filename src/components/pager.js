export const createPager = (root) => {
  const track = root.querySelector('.pager')
  const counter = root.querySelector('[data-counter]')
  const previous = root.querySelector('[data-previous]')
  const next = root.querySelector('[data-next]')
  const current = () => Math.round(track.scrollLeft / (track.clientWidth || 1))

  const update = () => {
    const page = current()
    const label = `${page + 1} / ${track.children.length}`

    if (counter.textContent !== label) {
      counter.textContent = label
    }

    previous.disabled = page === 0
    next.disabled = page === track.children.length - 1
  }

  const go = (page, behavior = 'smooth') => track.scrollTo({ left: page * track.clientWidth, behavior })

  previous.addEventListener('click', () => go(current() - 1))
  next.addEventListener('click', () => go(current() + 1))
  track.addEventListener('scroll', update, { passive: true })

  return { go, update }
}
