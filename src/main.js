import { initCountdown } from './components/countdown.js'
import { createFinale } from './components/finale.js'
import { createFireworks } from './components/fireworks.js'
import { initGallery } from './components/gallery.js'
import { initLetter } from './components/letter.js'
import { initPlayer } from './components/player.js'
import { initSecret } from './components/secret.js'
import { createTimeMachine } from './components/time-machine.js'

document.documentElement.classList.add('has-js')

initPlayer()
initGallery()
const letter = initLetter()
initSecret()

createFireworks(document.querySelector('[data-fireworks="hero"]'), {
  interval: [1.4, 3], size: 0.27, area: [0.5, 0.92, 0.13, 0.48],
})
createFireworks(document.querySelector('[data-fireworks="countdown"]'), {
  interval: [2.4, 4.6], size: 0.2, area: [0.5, 0.92, 0.1, 0.54],
})

const observer = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
    entry.target.classList.add('is-visible')
    observer.unobserve(entry.target)
  })
}, { rootMargin: '0px 0px -8% 0px' })
const observeReveals = () => document.querySelectorAll('[data-reveal]').forEach((element) => {
  element.classList.remove('is-visible')
  observer.observe(element)
})
observeReveals()

const finale = createFinale()
const timeMachine = createTimeMachine({
  finale,
  onPast: () => {
    letter.seal()
    observeReveals()
  },
})

initCountdown({
  onUnlock: ({ live }) => {
    finale.unlock({ live })

    if (!live) {
      timeMachine.restore()
    }
  },
})
