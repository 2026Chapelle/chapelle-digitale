export const PAGE_SIZE = 50
export const CAMPAIGN = { slug: 'campaign:surnaturel-2026', title: 'Les 3 Jours du Surnaturel', start: '2026-12-28', end: '2026-12-30', href: '/3-jours-du-surnaturel' } as const
export type Participant = { id: string; name: string; phone: string; country: string; createdAt: string; consent: boolean }
export type Snapshot = { total: number; today: number; page: number; pageSize: number; rows: Participant[]; capturedAt: string }
export function parsePage(value: string | null): number | null {
  if (value === null) return 1
  if (!/^[1-9]\d{0,4}$/.test(value)) return null
  const n = Number(value)
  return n <= 10000 ? n : null
}
export function todayUtc(now: Date): string { return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())).toISOString() }
function asText(v: unknown): string { return typeof v === 'string' ? v : '' }
export function participant(raw: {id: unknown; telephone: unknown; payload: unknown; created_at: unknown}): Participant {
  const p = raw.payload && typeof raw.payload === 'object' && !Array.isArray(raw.payload) ? raw.payload as Record<string, unknown> : {}
  return { id: asText(raw.id), name: asText(p.nom_complet) || asText(p.prenom), phone: asText(raw.telephone), country: asText(p.pays), createdAt: asText(raw.created_at), consent: p.consent_programme === true }
}
export function countrySummary(rows: Participant[]) {
  const map = new Map<string, {name: string; count: number}>()
  for (const row of rows) { const name = row.country.trim() || 'Non renseigné'; const key = name.toLocaleLowerCase('fr'); const item = map.get(key); if (item) item.count++; else map.set(key, {name, count: 1}) }
  return Array.from(map.values()).sort((a,b) => b.count-a.count || a.name.localeCompare(b.name,'fr'))
}
export function csvCell(value: string): string {
  const clean = value.replace(/[\r\n\t]/g, ' ')
  const safe = /^[\s]*[=+\-@]/.test(clean) ? "'" + clean : clean
  return '"' + safe.replace(/"/g, '""') + '"'
}
export function participantsCsv(rows: Participant[]): string {
  return '\uFEFF' + [['Nom complet','WhatsApp','Pays','Date UTC','Consentement'], ...rows.map(r => [r.name,r.phone,r.country,r.createdAt,r.consent?'Oui':'Non'])].map(row=>row.map(csvCell).join(';')).join('\r\n')
}
