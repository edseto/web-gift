import assert from 'node:assert/strict'
import test from 'node:test'
import { MIDNIGHT, remaining, zonedTime } from '../src/clock.js'

test('midnight matches Europe/Madrid', () => {
  const format = (date) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'medium' }).format(date)
  assert.equal(format(MIDNIGHT), '2027-01-01 00:00:00')
  assert.equal(format(MIDNIGHT - 1000), '2026-12-31 23:59:59')
})

test('follows winter and summer time in Madrid', () => {
  assert.equal(new Date(MIDNIGHT).toISOString(), '2026-12-31T23:00:00.000Z')
  assert.equal(new Date(zonedTime('2027-07-01T00:00:00', 'Europe/Madrid')).toISOString(), '2027-06-30T22:00:00.000Z')
  assert.equal(new Date(zonedTime('2027-03-28T03:30:00', 'Europe/Madrid')).toISOString(), '2027-03-28T01:30:00.000Z')
})

test('splits the remaining time', () => {
  const now = Date.parse('2026-12-30T20:35:43+01:00')
  assert.deepEqual(remaining(now), { days: 1, hours: 3, minutes: 24, seconds: 17, finished: false })
})

test('does not finish before midnight and stays finished after it', () => {
  assert.equal(remaining(MIDNIGHT - 1).finished, false)
  assert.equal(remaining(MIDNIGHT).finished, true)
  assert.equal(remaining(MIDNIGHT + 9e9).finished, true)
})
