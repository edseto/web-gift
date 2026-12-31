const offsetAt = (instant, timeZone) => {
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
  })
  const { year, month, day, hour, minute, second } = Object.fromEntries(
    format.formatToParts(instant).map(({ type, value }) => [type, Number(value)]),
  )

  return Date.UTC(year, month - 1, day, hour, minute, second) - instant
}

export const zonedTime = (localTime, timeZone) => {
  const utc = Date.parse(`${localTime}Z`)
  const guess = utc - offsetAt(utc, timeZone)

  return utc - offsetAt(guess, timeZone)
}

export const MIDNIGHT = zonedTime('2027-01-01T00:00:00', 'Europe/Madrid')

export const remaining = (now, target = MIDNIGHT) => {
  const seconds = Math.max(0, Math.ceil((target - now) / 1000))

  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
    finished: seconds === 0,
  }
}
