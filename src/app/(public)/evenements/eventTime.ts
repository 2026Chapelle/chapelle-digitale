export function eventTime(start: Date | null, end: Date | null, now: number) {
  const from = start?.getTime() ?? NaN
  if (!Number.isFinite(from)) return { status: 'À venir', until: NaN }
  // Without a valid end, keep the event visible through its UTC calendar day.
  const until = end && end.getTime() > from
    ? end.getTime()
    : (Math.floor(from / 86400000) + 1) * 86400000
  return { status: now < from ? 'À venir' : now < until ? 'En cours' : 'Terminé', until }
}
