import { localRegistrationEnabled } from './registration-core'

type Env = Record<string, string | undefined>
export type CampaignMode = 'local' | 'production'
const PUBLIC_ORIGIN = 'https://citadelle.chapelleduroyaume.org'
const PUBLIC_HOST = 'citadelle.chapelleduroyaume.org'
const LOCAL_HOSTS = ['127.0.0.1:3037', 'localhost:3037']
const LOCAL_ORIGINS = LOCAL_HOSTS.map(h => 'http://' + h)

function configuredSecret(v: string | undefined): boolean {
  return !!v && !!v.trim() && !/^placeholder/i.test(v.trim())
}

export function campaignMode(env: Env): CampaignMode | null {
  if (!configuredSecret(env.NEXT_PUBLIC_SUPABASE_ANON_KEY) || !configuredSecret(env.SUPABASE_SERVICE_ROLE_KEY)) return null
  if (env.NEXT_PUBLIC_CITADELLE_DEMO_MODE === '1' || env.CITADELLE_DEMO_MODE === '1') return null
  try {
    const url = new URL(env.NEXT_PUBLIC_SUPABASE_URL || '')
    if (url.username || url.password || url.search || url.hash || url.pathname !== '/') return null
    if (localRegistrationEnabled(env) && url.protocol === 'http:' && url.port === '55321') return 'local'
    if (env.NODE_ENV !== 'production' || env.CITADELLE_SURNATUREL_LOCAL_REGISTRATION === '1') return null
    if (env.NEXT_PUBLIC_APP_URL !== PUBLIC_ORIGIN) return null
    if (url.protocol !== 'https:' || url.port || !/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname)) return null
    if (url.origin !== env.CITADELLE_SURNATUREL_EXPECTED_DB_ORIGIN) return null
    return 'production'
  } catch { return null }
}

export function campaignRegistrationEnabled(env: Env): boolean {
  const mode = campaignMode(env)
  return mode === 'local' || (mode === 'production' && env.CITADELLE_SURNATUREL_PRODUCTION_REGISTRATION === '1')
}

export function campaignRegistrationOriginAllowed(env: Env, host: string | null, origin: string | null): boolean {
  const mode = campaignMode(env)
  if (!campaignRegistrationEnabled(env)) return false
  if (mode === 'local') return !!host && LOCAL_HOSTS.includes(host) && (!origin || LOCAL_ORIGINS.includes(origin))
  return mode === 'production' && host === PUBLIC_HOST && origin === PUBLIC_ORIGIN
}

// Separate switch for administration, so reads can be qualified before opening registrations.
export function campaignAdminScope(env: Env, host: string | null): CampaignMode | null {
  const mode = campaignMode(env)
  if (mode === 'local' && host && LOCAL_HOSTS.includes(host)) return mode
  if (mode === 'production' && host === PUBLIC_HOST && env.CITADELLE_SURNATUREL_PRODUCTION_ADMIN === '1') return mode
  return null
}
