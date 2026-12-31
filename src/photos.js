const files = import.meta.glob('./assets/photos/*', { eager: true, query: '?url', import: 'default' })

const photos = [
  { file: '01.webp', caption: 'Nuestras noches', alt: 'Edgar y Valentina riéndose bajo las luces de Navidad' },
  { file: '02.webp', caption: 'Un ratito más', alt: 'Edgar y Valentina junto al mar al atardecer; ella saca la lengua' },
  { file: '03.webp', caption: 'Team nosotros', alt: 'Edgar y Valentina de espaldas con sudaderas a juego de Cars' },
  { file: '04.webp', caption: 'Frikis en misión', alt: 'Edgar sonriendo con un póster de One Piece' },
  { file: '05.webp', caption: 'Nuestro evento canónico', alt: 'Collage de Edgar y Valentina, cada uno tapándose la cara con un manga de Chainsaw Man' },
  { file: '06.webp', caption: 'Mi parte favorita', alt: 'Edgar dándole un beso en la mejilla a Valentina' },
]

export default photos.map((photo) => ({ ...photo, src: files[`./assets/photos/${photo.file}`] }))
