import { expect, it } from 'vitest'
import { eventTime } from './eventTime'

const start = new Date('2026-12-28T06:00Z')
const end = new Date('2026-12-30T22:00Z')
it.each([
  [+start - 1, 'À venir'],
  [+start, 'En cours'],
  [Date.parse('2026-12-29T19:30Z'), 'En cours'],
  [+end - 1, 'En cours'],
  [+end, 'Terminé'],
  [+end + 1, 'Terminé'],
] as const)('phase at %s', (now, status) => {
  expect(eventTime(start, end, now).status).toBe(status)
})
it.each([null, start, new Date(0), new Date(NaN)])('uses UTC midnight for %s', value => {
  const midnight = Date.parse('2026-12-29T00:00Z')
  expect(eventTime(start, value, midnight - 1).status).toBe('En cours')
  expect(eventTime(start, value, midnight).status).toBe('Terminé')
})
