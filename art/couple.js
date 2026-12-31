import { between, createRandom, pick, repeat, rimLight, smooth, svg } from './lib.js'

const INK = '#130d2b'

const shirt = (id) => `<linearGradient id="${id}" x1="1" x2="0" y2="1">
  <stop offset="0" stop-color="#a38cc4"/><stop offset=".28" stop-color="#64588f"/><stop offset=".75" stop-color="#2b2350"/><stop offset="1" stop-color="#1d173a"/></linearGradient>`

const him = () => {
  const random = createRandom(21)
  const locks = repeat(95, () => {
    const angle = between(random, -2.2, -0.8)
    const reach = between(random, 0.62, 1)
    const x = 380 + Math.cos(angle) * 78 * reach
    const y = 226 + Math.sin(angle) * 82 * reach
    const lean = Math.cos(angle) * 12 + between(random, -9, 9)
    const length = between(random, 6, 14)
    return `<path d="M${x - 9} ${y + 11}Q${x + lean * 0.3} ${y - length * 0.5} ${x + lean} ${y - length * 0.72}Q${x + lean * 0.5 + 7} ${y} ${x + 9} ${y + 12}Z"
      fill="${pick(random, ['#1d1431', '#251a3d', '#150e27', '#2f2149'])}"/>`
  })
  const texture = repeat(70, () => {
    const x = between(random, 334, 438)
    const y = between(random, 170, 262)
    return `<path d="M${x} ${y}q${between(random, -6, 6)} 9 ${(x - 380) * 0.08} 19" stroke="${pick(random, ['#3a2a58', '#0f0920', '#4a3569'])}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
  })

  return `<g filter="url(#rim)">
    <path d="M334 318L330 392Q380 420 432 392L428 318Z" fill="#8a5a78" stroke="${INK}" stroke-width="3"/>
    <path d="M334 330Q380 372 428 326L430 366Q380 392 332 366Z" fill="#4b2c55" opacity=".7"/>
    <path d="M326 372C268 392 212 402 186 440C152 490 138 640 134 920H632C628 640 612 488 578 440C552 402 494 392 436 372C410 398 352 398 326 372Z" fill="url(#shirtHim)" stroke="${INK}" stroke-width="4"/>
    <path d="M324 366C352 392 410 392 438 366L452 392C420 422 342 422 310 392Z" fill="#a596cb" stroke="${INK}" stroke-width="3.5"/>
    <path d="M222 520C246 590 250 660 244 740L262 740C268 650 256 570 222 520ZM542 520C518 590 514 660 520 740L502 740C496 650 508 570 542 520Z" fill="#1a1436" opacity=".6"/>
    <path d="M300 436C330 478 430 478 464 436C440 500 326 500 300 436Z" fill="#1f183f" opacity=".45"/>
    <path d="M330 500C350 560 352 620 336 700C376 630 372 550 330 500ZM440 510C420 570 424 640 446 700C414 640 400 560 440 510Z" fill="#1f183f" opacity=".38"/>
    <g fill="none" stroke="#17112f" stroke-linecap="round" stroke-width="3" opacity=".8">
      <path d="M212 484C222 500 228 516 232 536M554 484C544 500 538 516 534 536M196 600C212 612 226 616 242 612M572 600C556 612 540 616 524 612M186 660C206 676 224 680 240 674M580 660C560 676 544 680 528 674"/>
    </g>
    <path d="M462 470C520 520 560 640 566 900H632C628 640 612 488 578 440Z" fill="#e2c4ec" opacity=".2"/>
    <path d="M308 254C301 246 294 256 299 274C302 286 308 292 314 288Z" fill="#8a5a78" stroke="${INK}" stroke-width="3"/>
    <path d="M312 236C306 300 326 340 344 346Q382 358 424 346C446 334 456 296 450 236Z" fill="#8a5a78" stroke="${INK}" stroke-width="3"/>
    <path d="M454 254C461 246 468 256 463 274C460 286 454 292 448 288Z" fill="#c98aa2" stroke="${INK}" stroke-width="3"/>
    <path d="M310 262C306 180 336 146 382 146C430 146 458 182 452 262C450 290 442 312 430 326Q382 342 336 326C320 312 312 290 310 262Z" fill="url(#fade)"/>
    ${locks}${texture}
  </g>`
}

const ribbon = (points, width) => {
  const edge = (side) => points.map(([x, y], i) => {
    const [fromX, fromY] = points[Math.max(0, i - 1)]
    const [toX, toY] = points[Math.min(points.length - 1, i + 1)]
    const length = Math.hypot(toX - fromX, toY - fromY) || 1
    const s = i / (points.length - 1)
    const half = (width / 2) * Math.min(1, 0.45 + s * 2) * Math.min(1, (1 - s) * 3.2) * side
    return [x - ((toY - fromY) / length) * half, y + ((toX - fromX) / length) * half]
  })
  return `${smooth(edge(1))}${smooth(edge(-1).reverse()).replace('M', 'L')}Z`
}

const curls = (cx, crown, lean) => {
  const random = createRandom(64)
  const halfWidth = (s) => (s < 0.2 ? Math.sqrt(s / 0.2) * 80 : 80 + Math.sin(((s - 0.2) / 0.8) * 2.4) * 44)
  const lock = (index, count) => {
    const side = ((index * 0.618) % 1) * 2 - 1
    const length = between(random, 250, 385) - side ** 2 * 55
    const phase = between(random, 0, 6.28)
    const turns = between(random, 2.6, 4.6)
    const amplitude = between(random, 7, 13)
    const drift = between(random, -14, 14)
    const points = Array.from({ length: 60 }, (_, i) => {
      const s = i / 59
      const wave = s ** 1.25 * turns * 6.28 + phase
      const swing = amplitude * Math.min(1, s * s * 6)
      return [
        cx + side * halfWidth(s) + Math.sin(wave) * swing + drift * s + lean * (1 - s) ** 1.6,
        crown + s * length + Math.cos(wave) * swing * 0.25,
      ]
    })
    const depth = index / count
    const lit = side > 0.3 && depth > 0.4
    const tone = lit ? pick(random, ['#a8264c', '#b83054', '#97203f']) : pick(random, ['#5e1230', '#721a39', '#841f40', '#4e0f2a'])
    const width = between(random, 13, 23)
    const strand = (shift, color, thickness, opacity) => `<path d="${smooth(points.slice(2, -5).map(([x, y]) => [x + shift * width, y]))}"
      stroke="${color}" stroke-width="${thickness}" opacity="${opacity}" fill="none" stroke-linecap="round"/>`

    return `<path d="${ribbon(points, width)}" fill="${tone}" stroke="#2c0819" stroke-width="1.3"/>
      ${strand(-0.24, '#38091f', 1.8, 0.6)}${strand(-0.04, '#d24a6c', 1.2, lit ? 0.7 : 0.35)}${strand(0.12, '#38091f', 1.3, 0.45)}${strand(0.27, '#ff91ad', 1.5, lit ? 0.75 : 0.22)}`
  }

  return repeat(150, (i) => lock(i, 150))
}

const blossom = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(12)">
  ${repeat(5, (i) => `<ellipse cy="${-r * 0.62}" rx="${r * 0.44}" ry="${r * 0.62}" transform="rotate(${i * 72})" fill="#fff4fa" stroke="#b58bb4" stroke-width="1.5"/>`)}
  <circle r="${r * 0.24}" fill="#ffd27a"/></g>`

const her = (offset, lean) => `<g filter="url(#rim)" transform="translate(${offset} 0)">
  <path d="M600 470C556 486 524 500 508 540C488 600 482 720 480 920H842C840 720 834 600 812 540C796 500 764 486 720 470C690 490 630 490 600 470Z" fill="url(#shirtHer)" stroke="${INK}" stroke-width="4"/>
  <g fill="none" stroke="#241b48" stroke-width="3.5" stroke-linecap="round" opacity=".7">
    <path d="M530 590C540 610 546 640 546 690M790 590C780 610 774 640 774 690M516 650C530 662 542 664 552 658M806 650C792 662 780 664 770 658"/></g>
  <path d="M742 520C790 580 800 720 802 920H842C840 720 834 600 812 540C800 512 780 500 758 490Z" fill="#e2c4ec" opacity=".22"/>
  ${curls(660, 262, lean)}
  ${blossom(728 + lean * 0.62, 338, 25)}
</g>`

const defs = `<defs>${shirt('shirtHim')}${shirt('shirtHer')}${rimLight('rim', -4, 5, '#ffa6cf')}
  <linearGradient id="fade" x2="0" y2="1"><stop offset="0" stop-color="#1d1431"/><stop offset=".5" stop-color="#1d1431"/>
  <stop offset=".8" stop-color="#2a1a3a"/><stop offset="1" stop-color="#6d4565"/></linearGradient></defs>`

export const coupleTogether = () => svg(960, 740, `${defs}${him()}${her(46, 0)}`)

export const coupleLeaning = () => svg(960, 740, `${defs}${him()}${her(-62, -84)}`)
