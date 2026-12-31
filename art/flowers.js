import { between, createRandom, pick, repeat, rimLight, smooth, svg } from './lib.js'

const petal = (length, width) =>
  `M0 0C${-width} ${-length * 0.25} ${-width * 1.05} ${-length * 0.88} ${-width * 0.3} ${-length}Q0 ${-length * 0.9} ${width * 0.3} ${-length}C${width * 1.05} ${-length * 0.88} ${width} ${-length * 0.25} 0 0Z`

const leaf = (x, y, angle, length, color) => `<g transform="translate(${x} ${y}) rotate(${angle})">
  <path d="M0 0C${-length * 0.2} ${-length * 0.3} ${-length * 0.17} ${-length * 0.75} 0 ${-length}C${length * 0.13} ${-length * 0.7} ${length * 0.21} ${-length * 0.35} 0 0Z" fill="${color}" stroke="#152030" stroke-width="2"/>
  <path d="M0 0V${-length * 0.85}" stroke="#a7c39c" stroke-width="1.5" opacity=".5"/></g>`

const at = (x, y, turn, squash, content) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(1 ${squash})">${content}</g>`

const daisyPetal = (length, width) =>
  `M0 0C${-width * 0.5} ${-length * 0.3} ${-width} ${-length * 0.7} ${-width * 0.62} ${-length * 0.94}Q${-width * 0.3} ${-length * 1.03} 0 ${-length * 0.96}Q${width * 0.35} ${-length * 1.02} ${width * 0.62} ${-length * 0.92}C${width} ${-length * 0.7} ${width * 0.5} ${-length * 0.3} 0 0Z`

const daisy = (random, [x, y, r, turn, squash, count]) => {
  const ring = (reach, offset, fill) => repeat(count, (i) => {
    const length = r * reach * between(random, 0.9, 1.04)
    return `<g transform="rotate(${((i + offset) * 360) / count + between(random, -4, 4)})">
      <path d="${daisyPetal(length, (r * 2.7) / count)}" fill="${fill}" stroke="#7f78a3" stroke-width="2"/>
      <path d="M0 ${-length * 0.42}V${-length * 0.8}" stroke="#a9a2c8" stroke-width="1.6" opacity=".6"/></g>`
  })

  return at(x, y, turn, squash, `<circle cy="${r * 0.12}" r="${r * 0.9}" fill="#152320" opacity=".4"/>
    ${ring(1, 0.5, '#d5cfe8')}${ring(0.95, 0, '#ffffff')}
    <circle r="${r * 0.27}" fill="#e9b93c" stroke="#a5792a" stroke-width="2"/>
    ${repeat(20, (i) => `<circle cx="${Math.cos(i * 0.314) * r * 0.22}" cy="${Math.sin(i * 0.314) * r * 0.22}" r="${r * 0.035}" fill="#fff0a0"/>`)}
    <circle r="${r * 0.15}" fill="#a9b64a"/><circle r="${r * 0.07}" fill="#7e9438"/>`)
}

const lily = (random, [x, y, r, turn, squash]) => {
  const petals = (length, width, offset, fill) => repeat(3, (i) => `<g transform="rotate(${i * 120 + offset + between(random, -8, 8)})">
    <path d="M0 0C${-width} ${-length * 0.3} ${-width * 1.15} ${-length * 0.82} ${-width * 0.2} ${-length * 0.98}L0 ${-length * 1.06}L${width * 0.2} ${-length * 0.98}C${width * 1.15} ${-length * 0.82} ${width} ${-length * 0.3} 0 0Z" fill="${fill}" stroke="#a83a66" stroke-width="2.2"/>
    <path d="M0 ${-length * 0.2}V${-length * 0.85}" stroke="#d25a83" stroke-width="2" opacity=".7"/>
    <path d="M${-width * 0.26} ${-length * 0.42}v${-length * 0.16}M${width * 0.26} ${-length * 0.46}v${-length * 0.16}M${-width * 0.12} ${-length * 0.62}v${-length * 0.1}" stroke="#9c2e5b" stroke-width="2.4"/></g>`)

  return at(x, y, turn, squash, `<circle cy="${r * 0.14}" r="${r * 0.8}" fill="#152320" opacity=".35"/>
    ${petals(r, r * 0.4, 60, '#f07f9f')}${petals(r * 0.96, r * 0.54, 0, '#ffa3ba')}
    <circle r="${r * 0.13}" fill="#c04871"/>
    ${repeat(5, (i) => `<path d="M0 0Q${(i - 2) * r * 0.1} ${-r * 0.3} ${(i - 2) * r * 0.2} ${-r * 0.5}" stroke="#ffe3c9" stroke-width="3" fill="none"/>
      <circle cx="${(i - 2) * r * 0.2}" cy="${-r * 0.5}" r="${r * 0.05}" fill="#ffe08d"/>`)}`)
}

const carnation = (random, [x, y, r]) => at(x, y, 0, 0.92, [1, 0.74, 0.48, 0.25].map((size, layer) => {
  const point = (angle, reach) => `${(Math.cos(angle) * reach).toFixed(1)} ${(Math.sin(angle) * reach).toFixed(1)}`
  const ruffles = repeat(9, (i) => {
    const start = i * 0.698 + layer * 0.4
    return `C${point(start + 0.05, r * size * between(random, 1.15, 1.35))} ${point(start + 0.65, r * size * between(random, 1.15, 1.35))} ${point(start + 0.698, r * size * 0.84)}`
  })
  return `<path d="M${point(layer * 0.4, r * size * 0.84)}${ruffles}Z" fill="${['#f3bfe0', '#e09fce', '#f6cce7', '#c77bb4'][layer]}" stroke="#9a4f8c" stroke-width="2" stroke-linejoin="round"/>`
}).join(''))

const florets = (random, [x, y, spread, count, colors, center]) => repeat(count, () => {
  const angle = random() * 6.28
  const reach = Math.sqrt(random()) * spread
  const r = between(random, 15, 22)
  return at(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach * 0.8, random() * 72, between(random, 0.75, 1),
    `${repeat(5, (i) => `<ellipse cy="${-r * 0.62}" rx="${r * 0.42}" ry="${r * 0.55}" transform="rotate(${i * 72})" fill="${pick(random, colors)}" stroke="#7d86ad" stroke-width="1.4"/>`)}<circle r="${r * 0.2}" fill="${center}"/>`)
})

const fern = (x, y, turn, length, color) => at(x, y, turn, 1, `<path d="M0 0V${-length}" stroke="${color}" stroke-width="5"/>
  ${repeat(9, (i) => {
    const reach = length * 0.36 * (1 - i * 0.085)
    return [-1, 1].map((side) => `<path d="M0 ${-length * (0.14 + i * 0.095)}q${side * reach * 0.45} ${-reach * 0.08} ${side * reach} ${-reach * 0.62}q${-side * reach * 0.2} ${reach * 0.62} ${-side * reach} ${reach * 0.82}Z" fill="${color}" stroke="#1c3a2c" stroke-width="1.5"/>`).join('')
  })}`)

export const bouquet = () => {
  const random = createRandom(14)
  const greens = ['#2f7a49', '#3c8f55', '#27653f', '#4f9f5f']
  const leaves = (list) => list.map(([x, y, angle, length]) => leaf(x, y, angle, length, pick(random, greens))).join('')
  const crease = (path, opacity = 0.6) => `<path d="${path}" stroke="#8b82b3" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="${opacity}"/>`
  const white = ['#ffffff', '#f3f1fb', '#e4e0f2']
  const blue = ['#a9dcf5', '#c9ecfb', '#8fc7ec']

  return svg(1000, 1500, `<defs>${rimLight('rim', -4, 5, '#d9ceff', 0.8)}
    <linearGradient id="back" x2="1" y2="1"><stop stop-color="#cfc8e6"/><stop offset="1" stop-color="#8f86b8"/></linearGradient>
    <linearGradient id="left" x2="1" y2=".6"><stop stop-color="#fdfcff"/><stop offset=".6" stop-color="#e2dcf1"/><stop offset="1" stop-color="#b3a9d3"/></linearGradient>
    <linearGradient id="right" x1="1" x2=".1" y2=".8"><stop stop-color="#fffdfc"/><stop offset=".6" stop-color="#ebe6f6"/><stop offset="1" stop-color="#bdb3da"/></linearGradient></defs>
    <g filter="url(#rim)" stroke="#4d4672" stroke-width="4" stroke-linejoin="round">
      <path d="M96 470L215 330L800 380L915 520L700 1000H300Z" fill="url(#back)"/>
      <path d="M96 470C190 600 420 700 640 720C640 1000 600 1260 590 1476Q500 1498 410 1474C360 1180 130 850 96 470Z" fill="url(#left)"/>
      <path d="M915 520C800 640 560 690 330 700C420 940 462 1220 470 1488Q540 1496 604 1474C640 1190 890 890 915 520Z" fill="url(#right)"/>
    </g>
    ${crease('M190 730C250 890 350 1060 398 1250')}${crease('M150 560C170 640 200 700 225 760', 0.4)}
    ${crease('M820 770C770 930 640 1120 596 1330')}${crease('M560 880C590 1010 580 1160 545 1330', 0.45)}${crease('M700 860C670 960 640 1020 600 1080', 0.4)}
    ${crease('M430 860C470 990 500 1130 512 1290', 0.35)}
    ${fern(270, 410, -122, 270, '#3c8f55')}${fern(800, 600, 142, 230, '#5fae68')}${fern(200, 390, -96, 170, '#4f9f5f')}
    <g filter="url(#rim)">
      <ellipse cx="500" cy="420" rx="350" ry="215" fill="#1d4030"/>
      ${leaves([[330, 160, -48, 150], [240, 300, -78, 150], [470, 130, -8, 115], [700, 190, 32, 140], [820, 260, 40, 150], [880, 430, 74, 105], [540, 120, 16, 110]])}
      ${leaves([[330, 470, 215, 130], [380, 480, 160, 120], [250, 470, 240, 120], [300, 480, 185, 120], [400, 540, 130, 110], [470, 540, 200, 100]])}
      ${leaves([[390, 560, 196, 235], [500, 560, 188, 300], [565, 560, 176, 270], [455, 570, 206, 190], [320, 560, 212, 170], [262, 560, 190, 150], [225, 540, 232, 140], [650, 610, 166, 215], [745, 660, 150, 170], [610, 570, 168, 240]])}
      ${[[160, 325, 82, 26, white, '#e9d38a'], [310, 370, 80, 26, white, '#e9d38a'], [225, 430, 70, 24, white, '#e9d38a'], [855, 590, 62, 18, white, '#e9d38a'], [345, 440, 62, 19, blue, '#fff3b8'], [255, 535, 62, 17, blue, '#fff3b8'], [405, 575, 24, 4, blue, '#fff3b8'], [672, 715, 26, 4, blue, '#fff3b8']].map((group) => florets(random, group)).join('')}
      ${[[180, 175, 92, -20, 0.92], [285, 255, 88, 28, 0.9], [830, 505, 88, 95, 0.86], [905, 455, 80, 60, 0.9], [700, 300, 100, -22, 0.9], [812, 335, 112, 24, 0.94]].map((flower) => lily(random, flower)).join('')}
      ${[[690, 620, 60], [782, 650, 62]].map((flower) => carnation(random, flower)).join('')}
      ${[[362, 150, 118, -14, 0.8, 19], [612, 165, 132, 22, 0.84, 20], [425, 470, 84, 10, 0.92, 11], [553, 500, 82, -8, 0.94, 11], [676, 490, 122, 14, 0.96, 19], [496, 318, 150, -6, 0.92, 21]].map((flower) => daisy(random, flower)).join('')}
    </g>`)
}

export const blossoms = () => {
  const random = createRandom(31)
  const branches = []
  const tips = []
  const grow = (x, y, angle, length, width) => {
    const endX = x + Math.cos(angle) * length
    const endY = y + Math.sin(angle) * length
    const bend = between(random, -0.18, 0.18)
    branches.push(`<path d="M${x} ${y}Q${(x + endX) / 2 + Math.sin(angle) * length * bend} ${(y + endY) / 2 - Math.cos(angle) * length * bend} ${endX} ${endY}" stroke="#1d1132" stroke-width="${width}" stroke-linecap="round" fill="none"/>`)
    if (width < 13) {
      tips.push([endX, endY], [(x + endX) / 2, (y + endY) / 2])
    }
    if (length < 58) {
      return
    }
    grow(endX, endY, angle + between(random, 0.15, 0.6), length * between(random, 0.68, 0.82), width * 0.66)
    grow(endX, endY, angle - between(random, 0.15, 0.6), length * between(random, 0.68, 0.82), width * 0.66)
  }
  grow(900, 930, -2.45, 215, 34)
  grow(900, 700, -2.75, 170, 24)
  const bloom = (x, y, r, color, center) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(random() * 72).toFixed()}) scale(1 ${between(random, 0.7, 1).toFixed(2)})">
    ${repeat(5, (i) => `<path d="${petal(r, r * 0.46)}" transform="rotate(${i * 72})" fill="${color}" stroke="#7b356c" stroke-width=".8"/>`)}<circle r="${(r * 0.17).toFixed(1)}" fill="${center}"/></g>`
  const cluster = (count, spread, sizes, colors, center) => tips.map(([x, y]) => repeat(count, () =>
    bloom(x + between(random, -spread, spread), y + between(random, -spread, spread), between(random, ...sizes), pick(random, colors), center))).join('')

  return svg(900, 900, `${cluster(4, 46, [12, 20], ['#6d2f70', '#83397b', '#562560'], '#3a1a48')}${branches.join('')}
    ${cluster(3, 38, [13, 23], ['#c9649a', '#e283ae', '#b2518f'], '#7a2a63')}
    ${cluster(1, 32, [16, 25], ['#ffb3d0', '#ffcfe1', '#f79bc0'], '#c04b83')}`)
}

export const babysBreath = () => {
  const random = createRandom(9)
  const stems = []
  const heads = []
  const grow = (x, y, angle, length, depth) => {
    const endX = x + Math.cos(angle) * length
    const endY = y + Math.sin(angle) * length
    stems.push(`<path d="${smooth([[x, y], [(x + endX) / 2 + between(random, -8, 8), (y + endY) / 2], [endX, endY]])}" stroke="#6b5570" stroke-width="${1 + depth * 0.7}" fill="none"/>`)
    if (!depth) {
      heads.push([endX, endY])
      return
    }
    for (let i = 0; i < 3; i++) {
      grow(endX, endY, angle + between(random, -0.75, 0.75), length * between(random, 0.5, 0.8), depth - 1)
    }
  }
  ;[-2.05, -1.7, -1.4, -1.1].forEach((angle) => grow(330, 980, angle, 250, 4))
  const dots = heads.map(([x, y]) => {
    const r = between(random, 5, 10)
    return repeat(5, (i) => `<circle cx="${(x + Math.cos(i * 1.256) * r * 0.55).toFixed(1)}" cy="${(y + Math.sin(i * 1.256) * r * 0.55).toFixed(1)}" r="${(r * 0.55).toFixed(1)}" fill="${pick(random, ['#f6d9e4', '#e6bccf', '#fff0f5', '#cfa0bd'])}"/>`)
      + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.25).toFixed(1)}" fill="#a86a90"/>`
  }).join('')

  return svg(760, 1000, stems.join('') + dots)
}
