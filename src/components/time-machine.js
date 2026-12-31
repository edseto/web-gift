import { createLastMinute } from './countdown.js'

const STORAGE_KEY = 'capitulo'
const JOURNEY = 2800

const isPastRemembered = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'pasado'
  } catch {
    return false
  }
}

const remember = (chapter) => {
  try {
    localStorage.setItem(STORAGE_KEY, chapter)
  } catch {
    return
  }
}

export const createTimeMachine = ({ finale, onPast }) => {
  const hero = document.querySelector('.hero')
  const banner = document.querySelector('[data-past]')
  const veil = document.querySelector('[data-veil]')

  const lastMinute = createLastMinute({
    onEnd: () => {
      leavePast()
      finale.play()
    },
  })

  const enterPast = () => {
    remember('pasado')
    finale.showPast()
    banner.hidden = false
    lastMinute.start()
  }

  const leavePast = () => {
    remember('presente')
    lastMinute.stop()
    banner.hidden = true
  }

  const travel = (destination, arrive) => {
    if (!veil.hidden) {
      return
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      arrive()
      return
    }

    veil.dataset.veil = destination
    veil.hidden = false
    setTimeout(arrive, JOURNEY / 2)
    setTimeout(() => {
      veil.hidden = true
    }, JOURNEY)
  }

  document.querySelector('[data-travel-past]').addEventListener('click', () => travel('past', () => {
    enterPast()
    onPast()
    scrollTo({ top: 0, behavior: 'instant' })
    hero.getAnimations({ subtree: true }).forEach((animation) => {
      animation.currentTime = 0
    })
    banner.querySelector('.past__text').focus({ preventScroll: true })
  }))

  document.querySelector('[data-travel-present]').addEventListener('click', () => {
    lastMinute.stop()
    travel('present', () => {
      leavePast()
      finale.reveal()
    })
  })

  const restore = () => {
    if (isPastRemembered()) {
      enterPast()
    }
  }

  return { restore }
}
