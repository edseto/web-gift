import { between, createRandom, pick, repeat, rimLight, svg } from './lib.js'

export const sky = () => svg(1600, 1200, `
  <defs>
    <linearGradient id="night" x2="0" y2="1">
      <stop offset="0" stop-color="#080919"/><stop offset=".3" stop-color="#131238"/>
      <stop offset=".58" stop-color="#2a1f5c"/><stop offset=".78" stop-color="#54337f"/>
      <stop offset=".92" stop-color="#8d4a8e"/><stop offset="1" stop-color="#b9618f"/>
    </linearGradient>
    <linearGradient id="fade" x2="0" y2="1">
      <stop offset=".12" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".7"/>
      <stop offset="1" stop-color="#fff"/>
    </linearGradient>
    <mask id="low"><rect width="1600" height="1200" fill="url(#fade)"/></mask>
    <filter id="clouds" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".0022 .0062" numOctaves="6" seed="11"/>
      <feColorMatrix values="0 0 0 0 .93  0 0 0 0 .47  0 0 0 0 .72  3.4 0 0 0 -1.62"/>
    </filter>
    <filter id="shade" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".0028 .0075" numOctaves="6" seed="29"/>
      <feColorMatrix values="0 0 0 0 .07  0 0 0 0 .05  0 0 0 0 .2  0 3.8 0 0 -1.7"/>
    </filter>
    <filter id="veil" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".0016 .003" numOctaves="4" seed="5"/>
      <feColorMatrix values="0 0 0 0 .42  0 0 0 0 .34  0 0 0 0 .95  0 0 2.6 0 -1.15"/>
    </filter>
  </defs>
  <rect width="1600" height="1200" fill="url(#night)"/>
  <rect width="1600" height="1200" filter="url(#veil)" opacity=".34"/>
  <g mask="url(#low)">
    <rect width="1600" height="1200" filter="url(#clouds)" opacity=".5"/>
    <rect width="1600" height="1200" filter="url(#shade)" opacity=".75"/>
  </g>`)

const building = (random, x, width, height, base, colors) => {
  const top = base - height
  const { wall, side, light } = colors
  const lit = random() < 0.75
  const step = width > 60 ? 15 : 12
  let shape = `<rect x="${x}" y="${top}" width="${width}" height="${height + 10}" fill="${wall}"/>
    <rect x="${x}" y="${top}" width="${width * 0.22}" height="${height + 10}" fill="${side}" opacity=".6"/>
    <rect x="${x}" y="${top}" width="${width}" height="2" fill="#d58bc8" opacity="${light}"/>`

  if (random() < 0.45) {
    const boxWidth = width * between(random, 0.25, 0.55)
    shape += `<rect x="${x + width * 0.2}" y="${top - 14}" width="${boxWidth}" height="16" fill="${wall}"/>`
  }

  if (random() < 0.3) {
    const mast = between(random, 24, 62)
    shape += `<path d="M${x + width * 0.6} ${top}v${-mast}m-6 ${mast * 0.45}h12" stroke="${wall}" stroke-width="3"/>
      <circle cx="${x + width * 0.6}" cy="${top - mast}" r="2.6" fill="#ff7aa8"/>`
  }

  if (!lit) {
    return shape
  }

  for (let y = top + 14; y < base - 12; y += 17) {
    for (let column = x + 8; column < x + width - 10; column += step) {
      if (random() > 0.3) {
        continue
      }
      const color = pick(random, ['#ffd9a0', '#ffc48c', '#ff9fc6', '#c3b2ff', '#ffe9c9'])
      shape += `<rect x="${column.toFixed(1)}" y="${y.toFixed(1)}" width="6" height="8" fill="${color}" opacity="${between(random, 0.35, 1).toFixed(2)}"/>`
    }
  }

  return shape
}

const row = (seed, width, base, sizes, colors) => {
  const random = createRandom(seed)
  let content = ''

  for (let x = -20; x < width;) {
    const buildingWidth = between(random, ...sizes.width)
    const tall = random() < 0.16 ? 1.55 : 1
    content += building(random, x, buildingWidth, between(random, ...sizes.height) * tall, base, colors)
    x += buildingWidth + between(random, -4, 8)
  }

  return content
}

const tower = (x, base, height) => {
  const top = base - height
  const at = (t) => 58 * (1 - t) ** 1.9 + 4
  const left = Array.from({ length: 13 }, (_, i) => [x - at(i / 12), base - (height * i) / 12])
  const right = left.map(([px, py]) => [2 * x - px, py])

  return `<g stroke="#4c2b66" stroke-width="5" fill="none" stroke-linejoin="round">
    <path d="M${left.join('L')}"/><path d="M${right.join('L')}"/>
    <g stroke-width="3">${repeat(11, (i) => `<path d="M${left[i]}L${right[i + 1]}M${right[i]}L${left[i + 1]}M${left[i]}L${right[i]}"/>`)}</g>
    <path d="M${x} ${top}v-70" stroke-width="4"/></g>
    <rect x="${x - 26}" y="${base - height * 0.46}" width="52" height="15" rx="3" fill="#4c2b66"/>
    <rect x="${x - 22}" y="${base - height * 0.46 + 5}" width="44" height="4" fill="#ffd0a8"/>
    <rect x="${x - 15}" y="${base - height * 0.74}" width="30" height="11" rx="3" fill="#4c2b66"/>
    <rect x="${x - 12}" y="${base - height * 0.74 + 4}" width="24" height="3" fill="#ffb1cd"/>
    <circle cx="${x}" cy="${top - 70}" r="5" fill="#ff6f9f"/>`
}

export const city = () => {
  const random = createRandom(8)
  const glow = repeat(26, () => {
    const x = between(random, 0, 2400)
    const r = between(random, 60, 170)
    return `<ellipse cx="${x}" cy="${between(random, 520, 610)}" rx="${r}" ry="${r * 0.55}" fill="${pick(random, ['#ff9a7e', '#ff7fae', '#c56ad0'])}" opacity=".32"/>`
  })

  return svg(2400, 640, `
    <defs><filter id="blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="34"/></filter>
    <filter id="haze"><feGaussianBlur stdDeviation="1"/></filter></defs>
    <g opacity=".62" filter="url(#haze)">${row(3, 2400, 630, { width: [34, 90], height: [130, 270] }, { wall: '#4d3579', side: '#3f2b69', light: 0.35 })}</g>
    <g filter="url(#blur)">${glow}</g>
    ${tower(1790, 620, 430)}
    ${row(17, 2400, 635, { width: [48, 120], height: [90, 205] }, { wall: '#2b1f55', side: '#211846', light: 0.45 })}
    <g filter="url(#blur)" opacity=".75">${glow}</g>
    ${row(42, 2400, 640, { width: [70, 170], height: [40, 118] }, { wall: '#140f30', side: '#0e0a24', light: 0.6 })}`)
}

export const stars = () => {
  const random = createRandom(77)
  return svg(700, 700, repeat(120, () => {
    const big = random() < 0.12
    return `<circle cx="${between(random, 4, 696).toFixed(1)}" cy="${between(random, 4, 696).toFixed(1)}" r="${(big ? between(random, 1.1, 1.6) : between(random, 0.4, 0.9)).toFixed(2)}" fill="${pick(random, ['#fff', '#e6dcff', '#ffd9ea'])}" opacity="${between(random, 0.3, 0.95).toFixed(2)}"/>`
  }))
}

export const lamp = () => svg(500, 1100, `<defs>
    ${rimLight('rim', -3, 3, '#c9b8ff', 0.7)}
    <linearGradient id="metal" x2="1"><stop stop-color="#1a1438"/><stop offset=".6" stop-color="#372b61"/><stop offset="1" stop-color="#16102f"/></linearGradient></defs>
  <g filter="url(#rim)">
    <path d="M424 1100V236C424 118 330 74 210 84L172 88" fill="none" stroke="#241b48" stroke-width="13" stroke-linecap="round"/>
    <path d="M424 330C372 316 342 270 356 222C364 196 394 198 392 222C390 240 370 240 370 226" fill="none" stroke="#241b48" stroke-width="7" stroke-linecap="round"/>
    <rect x="411" y="560" width="26" height="540" rx="6" fill="url(#metal)"/>
    <path d="M400 1100l8-96h32l8 96Z" fill="url(#metal)"/>
    <rect x="404" y="548" width="40" height="18" rx="8" fill="#2f2554"/>
    <rect x="404" y="308" width="40" height="14" rx="7" fill="#2f2554"/>
    <path d="M120 70v24" stroke="#241b48" stroke-width="9"/>
    <path d="M172 88H120" stroke="#241b48" stroke-width="11"/>
    <path d="M72 142C76 108 98 92 130 92S184 108 188 142Z" fill="url(#metal)"/>
  </g>
  <ellipse cx="130" cy="143" rx="54" ry="9" fill="#fff0cf"/>
  <ellipse cx="130" cy="147" rx="34" ry="10" fill="#fffaf0"/>`)
