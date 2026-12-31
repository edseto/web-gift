export const createRandom = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

export const between = (random, min, max) => min + random() * (max - min)

export const pick = (random, list) => list[Math.floor(random() * list.length)]

export const repeat = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('')

export const smooth = (points) => {
  let path = `M${points[0].map((n) => n.toFixed(1))}`

  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i]
    const [nextX, nextY] = points[i + 1]
    path += `Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nextX) / 2).toFixed(1)} ${((y + nextY) / 2).toFixed(1)}`
  }

  return `${path}L${points.at(-1).map((n) => n.toFixed(1))}`
}

export const svg = (width, height, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${content}</svg>`

export const rimLight = (id, dx, dy, color, opacity = 0.9) => `
  <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%">
    <feOffset in="SourceAlpha" dx="${dx}" dy="${dy}" result="moved"/>
    <feGaussianBlur in="moved" stdDeviation="1.5" result="soft"/>
    <feComposite in="SourceAlpha" in2="soft" operator="out" result="edge"/>
    <feFlood flood-color="${color}" flood-opacity="${opacity}"/>
    <feComposite in2="edge" operator="in" result="light"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="light"/></feMerge>
  </filter>`
