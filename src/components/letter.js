import { initEnvelope } from './envelope.js'
import { createPager } from './pager.js'

export const initLetter = () => {
  const letter = document.querySelector('[data-letter]')
  const card = letter.querySelector('.letter__card')

  const pager = createPager(card)
  const { seal } = initEnvelope(letter, card, pager.update)

  return {
    seal: () => {
      pager.go(0, 'instant')
      seal()
    },
  }
}
