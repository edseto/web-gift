import { initEnvelope } from './envelope.js'

export const initSecret = () => {
  const secret = document.querySelector('[data-secret]')
  const note = secret.querySelector('.note')
  const text = note.querySelector('.note__text')
  const words = text.textContent.split(' ').map((word, index) => {
    const span = document.createElement('span')
    span.textContent = word
    span.style.setProperty('--index', index)
    return span
  })

  text.replaceChildren(...words.flatMap((word) => [word, ' ']))
  secret.querySelector('.envelope').prepend(document.querySelector('[data-letter] .envelope__body').cloneNode(true))
  initEnvelope(secret, note)
}
