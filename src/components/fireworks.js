const COLORS = [
  ['#ff91bd', '#ffd3e4'],
  ['#ffdaa0', '#fff3d6'],
  ['#aaa0ff', '#dcd6ff'],
  ['#ff6fa5', '#ffdaa0'],
]

const DRAG = 2.4
const GRAVITY = 13
const TRAIL = 0.11

const random = (min, max) => min + Math.random() * (max - min)

export const createFireworks = (canvas, { interval, size, area, onBurst }) => {
  const context = canvas.getContext('2d')
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let width = 0
  let height = 0
  let sparks = []
  let rockets = []
  let glows = []
  let frame = 0
  let last = 0
  let wait = 0

  const position = () => [random(area[0], area[1]) * width, random(area[2], area[3]) * height]

  const burst = (x, y, scale = 1) => {
    const radius = Math.min(width, 900) * size * random(0.75, 1.2) * scale
    const [outer, inner] = COLORS[Math.floor(Math.random() * COLORS.length)]
    const count = Math.round(64 + radius * 0.32)

    for (let i = 0; i < count; i++) {
      const core = i % 3 === 0
      const angle = (i / count) * Math.PI * 2 + random(-0.05, 0.05)
      const speed = radius * (core ? random(0.25, 0.8) : random(0.92, 1.3)) * 2.5
      sparks.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 0, duration: random(1.3, 2.3), color: core ? inner : outer, width: random(0.9, 2),
      })
    }
    glows.push({ x, y, radius: radius * 1.5, color: outer, life: 0 })
    onBurst?.(x, y)
  }

  const launch = (scale) => {
    const [x, targetY] = position()
    rockets.push({ x: x + random(-30, 30), y: height * 0.95, targetX: x, targetY, scale })
  }

  const drawStill = () => {
    context.clearRect(0, 0, width, height)
    ;[[0.2, 0.3, 1], [0.8, 0.65, 0.7]].forEach(([horizontal, vertical, scale], index) => {
      const x = (area[0] + (area[1] - area[0]) * horizontal) * width
      const y = (area[2] + (area[3] - area[2]) * vertical) * height
      const radius = Math.min(width, 900) * size * scale
      context.strokeStyle = COLORS[index][0]
      context.lineWidth = 1.4
      for (let i = 0; i < 60; i++) {
        const angle = (i / 60) * Math.PI * 2
        const from = radius * (i % 2 ? 0.25 : 0.5)
        const to = radius * (i % 2 ? 0.7 : 1)
        context.beginPath()
        context.moveTo(x + Math.cos(angle) * from, y + Math.sin(angle) * from)
        context.lineTo(x + Math.cos(angle) * to, y + Math.sin(angle) * to)
        context.stroke()
      }
    })
  }

  const resize = () => {
    const ratio = Math.min(devicePixelRatio, 1.75)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = width * ratio
    canvas.height = height * ratio
    context.scale(ratio, ratio)
    context.lineCap = 'round'

    if (still) {
      drawStill()
    }
  }

  const line = (fromX, fromY, toX, toY, color, lineWidth, alpha) => {
    context.globalAlpha = alpha
    context.strokeStyle = color
    context.lineWidth = lineWidth
    context.beginPath()
    context.moveTo(fromX, fromY)
    context.lineTo(toX, toY)
    context.stroke()
  }

  const place = ({ x, y, vx, vy }, time) => {
    const reach = (1 - Math.exp(-DRAG * time)) / DRAG
    return [x + vx * reach, y + vy * reach + GRAVITY * time * time]
  }

  const draw = (now) => {
    const delta = Math.min((now - last) / 1000, 0.04)
    last = now
    wait -= delta

    if (wait <= 0) {
      launch(1)
      wait = random(...interval)
    }

    context.globalAlpha = 1
    context.clearRect(0, 0, width, height)
    context.globalCompositeOperation = 'lighter'

    rockets = rockets.filter((rocket) => {
      const { x, y } = rocket
      rocket.y += (rocket.targetY - y - 40) * delta * 2.6
      rocket.x += (rocket.targetX - x) * delta * 2.6
      line(x, y + (rocket.y - rocket.targetY) * 0.16, rocket.x, rocket.y, '#ffdaa0', 1.6, 0.6)

      if (rocket.y > rocket.targetY) {
        return true
      }
      burst(rocket.x, rocket.y, rocket.scale)
      return false
    })

    glows = glows.filter((glow) => {
      glow.life += delta
      const strength = 1 - glow.life / 1.1

      if (strength <= 0) {
        return false
      }
      const gradient = context.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.radius)
      gradient.addColorStop(0, `${glow.color}66`)
      gradient.addColorStop(1, `${glow.color}00`)
      context.globalAlpha = strength
      context.fillStyle = gradient
      context.fillRect(glow.x - glow.radius, glow.y - glow.radius, glow.radius * 2, glow.radius * 2)
      return true
    })

    sparks = sparks.filter((spark) => {
      spark.life += delta
      const age = spark.life / spark.duration

      if (age >= 1) {
        return false
      }
      const twinkle = age > 0.6 ? random(0.35, 1) : 1
      let from = place(spark, spark.life)

      for (let step = 1; step <= 4; step++) {
        const to = place(spark, Math.max(0, spark.life - step * TRAIL))
        line(from[0], from[1], to[0], to[1], spark.color, spark.width, (1 - age) * twinkle * (1 - (step - 1) / 4) ** 1.6)
        from = to
      }
      return true
    })

    frame = requestAnimationFrame(draw)
  }

  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }

  const start = () => {
    if (frame || still) {
      return
    }
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(canvas)

  return {
    rest: (seconds) => {
      wait = seconds
    },
    burstAt: (x, y) => {
      if (!still && sparks.length < 1400) {
        burst(x, y, 0.75)
      }
    },
    celebrate: () => {
      if (still) {
        return
      }
      for (let i = 0; i < 7; i++) {
        setTimeout(() => launch(random(0.8, 1.25)), i * 260)
      }
    },
  }
}
