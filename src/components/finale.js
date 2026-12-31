import { createFireworks } from './fireworks.js'
import { createMidnight } from './midnight.js'

export const createFinale = () => {
  const countdown = document.querySelector('[data-countdown]')
  const finale = document.querySelector('[data-finale]')
  const secret = document.querySelector('[data-secret]')
  const replays = document.querySelectorAll('[data-replay]')
  let observer

  const showPresent = () => {
    countdown.hidden = true
    finale.hidden = false
    replays.forEach((replay) => {
      replay.hidden = false
    })
  }

  const showPast = () => {
    countdown.hidden = false
    finale.hidden = true
    secret.hidden = true
    replays.forEach((replay) => {
      replay.hidden = true
    })
  }

  const reveal = () => {
    observer?.disconnect()
    showPresent()
    secret.hidden = false
    finale.classList.remove('is-revealed')
    finale.scrollIntoView({ behavior: 'instant' })
    finale.classList.add('is-revealed')
    finale.querySelector('.finale__title').focus({ preventScroll: true })
  }

  const midnight = createMidnight({ onEnd: reveal })

  const play = () => {
    observer?.disconnect()
    midnight.play()
  }

  const unlock = ({ live }) => {
    const fireworks = createFireworks(finale.querySelector('canvas'), {
      interval: [0.9, 2.2], size: 0.2, area: [0.08, 0.92, 0.06, 0.36],
    })
    finale.querySelector('[data-celebrate]').addEventListener('click', () => {
      fireworks.celebrate()
      finale.classList.add('is-celebrating')
    })
    replays.forEach((replay) => replay.addEventListener('click', play))

    if (live) {
      play()
      return
    }

    showPresent()
    observer = new IntersectionObserver(([entry]) => entry.isIntersecting && play(), { rootMargin: '0px 0px -45% 0px' })
    observer.observe(finale)
  }

  return { unlock, play, reveal, showPast }
}
