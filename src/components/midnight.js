import { createFireworks } from './fireworks.js'

const DARKENING = 3000
const FIREWORKS = 15000
const AFTER_TOUCH = 5000
const FADE = 900
const BOUQUET = 7500

export const createMidnight = ({ onEnd }) => {
  const dialog = document.querySelector('[data-midnight]')
  const main = document.querySelector('main')
  const flash = dialog.querySelector('.midnight__flash')
  const phrase = dialog.querySelector('.midnight__phrase')
  const next = dialog.querySelector('.midnight__next')
  let fireworks
  let opening
  let advance
  let advanceAt = 0
  let lastFlash = 0
  let bouquetSince = 0

  const light = (x, y) => {
    const now = performance.now()

    if (now - lastFlash < 700) {
      return
    }
    lastFlash = now
    flash.style.setProperty('--x', `${x}px`)
    flash.style.setProperty('--y', `${y}px`)
    flash.animate([{ opacity: 0 }, { opacity: 0.5, offset: 0.12 }, { opacity: 0 }], { duration: 1300, easing: 'ease-out' })
  }

  const showBouquet = () => {
    clearTimeout(opening)
    clearTimeout(advance)
    fireworks.rest(Infinity)
    dialog.dataset.scene = 'bouquet'
    bouquetSince = performance.now()
    phrase.hidden = false
  }

  const scheduleBouquet = (delay) => {
    advanceAt = Math.max(advanceAt, performance.now() + delay)
    clearTimeout(advance)
    advance = setTimeout(showBouquet, advanceAt - performance.now())
  }

  const leave = () => {
    dialog.classList.add('is-leaving')
    setTimeout(() => dialog.close(), FADE)
  }

  const play = () => {
    if (dialog.open) {
      return
    }

    document.querySelector('[data-lightbox]').close()
    dialog.dataset.scene = 'fireworks'
    phrase.hidden = true
    main.inert = true
    document.documentElement.classList.add('is-cinema')
    dialog.show()

    fireworks ??= createFireworks(dialog.querySelector('canvas'), {
      interval: [0.45, 1.1], size: 0.34, area: [0.08, 0.92, 0.1, 0.44], onBurst: light,
    })
    fireworks.rest(DARKENING / 1000)
    opening = setTimeout(fireworks.celebrate, DARKENING)
    advanceAt = 0
    scheduleBouquet(FIREWORKS)
  }

  next.addEventListener('click', () => {
    if (dialog.dataset.scene === 'fireworks') {
      showBouquet()
      return
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = still || performance.now() - bouquetSince > BOUQUET

    if (seen && !dialog.classList.contains('is-leaving')) {
      leave()
    }
  })

  dialog.addEventListener('pointerdown', ({ clientX, clientY, target }) => {
    if (target === next || dialog.dataset.scene !== 'fireworks') {
      return
    }
    fireworks.burstAt(clientX, clientY)
    scheduleBouquet(AFTER_TOUCH)
  })

  document.addEventListener('keydown', ({ key }) => {
    if (key === 'Escape' && dialog.open) {
      dialog.close()
    }
  })

  dialog.addEventListener('close', () => {
    clearTimeout(opening)
    clearTimeout(advance)
    dialog.classList.remove('is-leaving')
    document.documentElement.classList.remove('is-cinema')
    main.inert = false
    onEnd()
  })

  return { play }
}
