import photos from '../photos.js'
import { createPager } from './pager.js'

const createImage = ({ src, alt }) => {
  const image = new Image()
  image.loading = 'lazy'
  image.decoding = 'async'
  image.alt = alt
  image.src = src
  return image
}

export const initGallery = () => {
  const list = document.querySelector('[data-gallery]')
  const lightbox = document.querySelector('[data-lightbox]')
  const track = lightbox.querySelector('.pager')
  const pager = createPager(lightbox)

  photos.forEach((photo, index) => {
    const item = document.createElement('li')
    item.className = 'polaroid'
    item.dataset.reveal = ''

    const button = document.createElement('button')
    button.className = 'polaroid__button'
    button.type = 'button'
    button.setAttribute('aria-label', `Ampliar: ${photo.caption}`)

    const caption = document.createElement('span')
    caption.className = 'polaroid__caption script'
    caption.textContent = `${photo.caption} ♡`
    button.append(createImage(photo), caption)
    button.addEventListener('click', () => {
      lightbox.showModal()
      pager.go(index, 'instant')
      pager.update()
    })
    item.append(button)
    list.append(item)

    const figure = document.createElement('figure')
    figure.className = 'lightbox__photo'
    const text = document.createElement('figcaption')
    text.className = 'script'
    text.textContent = photo.caption
    figure.append(createImage(photo), text)
    track.append(figure)
  })
}
