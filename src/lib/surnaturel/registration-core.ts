export const CAMPAIGN_SLUG = 'campaign:surnaturel-2026'
export const CONSENT_VERSION = 'surnaturel-2026-v1'
export type Registration = { name: string; phone: string; country: string; consent: true }
export type RegistrationResult = { ok: boolean; status: number; message: string }
const clean = (v: unknown) => typeof v === 'string' ? v.trim().replace(/\s+/g, ' ') : ''
export function validateRegistration(raw: unknown): Registration | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const r = raw as Record<string, unknown>
  const name = clean(r.name), country = clean(r.country)
  const phone = typeof r.phone === 'string' ? r.phone.trim().replace(/[\s().-]/g, '') : ''
  if (name.length < 2 || name.length > 100 || country.length < 2 || country.length > 80 || /[\u0000-\u001f\u007f<>]/.test(name + country) || !/^\+[1-9]\d{7,14}$/.test(phone) || r.consent !== true) return null
  return { name, phone, country, consent: true }
}
export async function register(raw: unknown, persist: (r: Registration) => Promise<boolean>): Promise<RegistrationResult> {
  const data = validateRegistration(raw)
  if (!data) return {ok:false,status:422,message:'Vérifie ton nom, ton pays, ton numéro international (+225…) et ton accord.'}
  try {
    if (await persist(data) === true) return {ok:true,status:200,message:'Ta demande de participation est prise en compte. Une seule inscription est conservée par numéro WhatsApp.'}
  } catch { /* Never confirm an unproven write. */ }
  return {ok:false,status:503,message:'Impossible de confirmer ton inscription pour le moment. Réessaie dans quelques instants.'}
}
export function localRegistrationEnabled(env: Record<string, string | undefined>): boolean {
  if (env.NODE_ENV !== 'development' || env.CITADELLE_SURNATUREL_LOCAL_REGISTRATION !== '1' || env.NEXT_PUBLIC_CITADELLE_DEMO_MODE === '1' || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY || !env.SUPABASE_SERVICE_ROLE_KEY) return false
  try { const u = new URL(env.NEXT_PUBLIC_SUPABASE_URL || ''); return ['127.0.0.1','localhost','[::1]'].includes(u.hostname) && ['http:','https:'].includes(u.protocol) && !u.username && !u.password } catch { return false }
}
