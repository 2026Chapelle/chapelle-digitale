export const CAMPAIGN_UTM = 'surnaturel-2026'
export const CAMPAIGN_PATH = '/3-jours-du-surnaturel'
export const CHANNELS = [
  { id: 'facebook', label: 'Facebook', medium: 'social' },
  { id: 'whatsapp', label: 'WhatsApp', medium: 'social' },
  { id: 'youtube', label: 'YouTube', medium: 'social' },
  { id: 'instagram', label: 'Instagram', medium: 'social' },
  { id: 'email', label: 'E-mail', medium: 'email' },
  { id: 'qr', label: 'QR / affiche', medium: 'referral' },
] as const
export const CONTENTS = ['annonce', 'invitation', 'rappel', 'jour-1', 'jour-2', 'jour-3'] as const
export type ChannelId = typeof CHANNELS[number]['id']
export type ContentId = typeof CONTENTS[number]
export type GrowthSnapshot = { total: number; channels: {id: string; count: number}[]; capturedAt: string; conversion?: {entrySessions:number|null; registrations:number|null; ctaClicks:number|null; activationClicks:number|null; homeClicks?:number|null} }
export function campaignLink(scope: 'local'|'public', channel: string, content: string): string {
  if (scope !== 'local' && scope !== 'public') throw new Error('Invalid scope')
  const c = CHANNELS.find(x => x.id === channel)
  if (!c || !(CONTENTS as readonly string[]).includes(content)) throw new Error('Invalid campaign link')
  const u = new URL(CAMPAIGN_PATH, scope === 'local' ? 'http://127.0.0.1:3037' : 'https://citadelle.chapelleduroyaume.org')
  u.searchParams.set('utm_source', c.id)
  u.searchParams.set('utm_medium', c.medium)
  u.searchParams.set('utm_campaign', CAMPAIGN_UTM)
  u.searchParams.set('utm_content', content)
  return u.toString()
}
export function validCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}
