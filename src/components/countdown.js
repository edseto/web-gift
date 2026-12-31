import { MIDNIGHT, remaining } from '../clock.js'

const previewSeconds = import.meta.env.DEV ? new URLSearchParams(location.search).get('faltan') : null
const target = previewSeconds === null ? MIDNIGHT : Date.now() + Number(previewSeconds) * 1000

const showTime = (time) => {
  document.querySelectorAll('[data-countdown] [data-unit]').forEach((unit) => {
    unit.textContent = String(time[unit.dataset.unit]).padStart(2, '0')
  })
}

export const createLastMinute = ({ onEnd }) => {
  const countdown = document.querySelector('[data-countdown]')
  let seconds
  let timer

  const tick = () => {
    if (document.hidden) {
      return
    }

    seconds -= 1
    showTime(remaining(0, seconds * 1000))

    if (seconds === 0) {
      stop()
      onEnd()
    }
  }

  const observer = new IntersectionObserver((entries) => {
    clearInterval(timer)

    if (entries.at(-1).isIntersecting) {
      timer = setInterval(tick, 1000)
    }
  }, { threshold: 0.4 })

  const start = () => {
    seconds = 60
    showTime(remaining(0, seconds * 1000))
    observer.observe(countdown)
  }

  const stop = () => {
    clearInterval(timer)
    observer.disconnect()
  }

  return { start, stop }
}

export const initCountdown = ({ onUnlock }) => {
  let timer
  let started = false
  let unlocked = false

  const tick = () => {
    if (unlocked || document.hidden) {
      return
    }

    clearTimeout(timer)
    const time = remaining(Date.now(), target)
    showTime(time)

    if (time.finished) {
      unlocked = true
      onUnlock({ live: started })
      return
    }

    started = true
    timer = setTimeout(tick, (target - Date.now()) % 1000 || 1000)
  }

  document.addEventListener('visibilitychange', () => !document.hidden && tick())
  window.addEventListener('pageshow', tick)
  tick()
}
