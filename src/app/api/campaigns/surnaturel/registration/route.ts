import { NextRequest, NextResponse } from 'next/server'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { register } from '@/lib/surnaturel/registration-core'
import { campaignRegistrationEnabled, campaignRegistrationOriginAllowed } from '@/lib/surnaturel/campaign-release'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
const reply = (body: {ok:boolean; message:string}, status: number, extra: Record<string,string> = {}) => NextResponse.json(body, {status, headers:{'Cache-Control':'no-store',...extra}})
export async function POST(req: NextRequest) {
  if (!campaignRegistrationEnabled(process.env)) return reply({ok:false,message:'Les inscriptions ne sont pas encore ouvertes.'},503)
  const origin = req.headers.get('origin')
  if (!campaignRegistrationOriginAllowed(process.env, req.headers.get('host'), origin)) return reply({ok:false,message:'Requête non autorisée.'},403)
  const limit = rateLimit('surnaturel-registration:'+clientIp(req),{limit:8,windowMs:10*60*1000})
  if (!limit.ok) return reply({ok:false,message:'Trop de tentatives. Réessaie plus tard.'},429,{'Retry-After':String(limit.retryAfterSec)})
  if (!req.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return reply({ok:false,message:'Format invalide.'},415)
  let body: unknown
  try {
    const raw = await req.text()
    if (raw.length > 4096) return reply({ok:false,message:'Requête trop volumineuse.'},413)
    body = JSON.parse(raw)
  } catch { return reply({ok:false,message:'Requête invalide.'},400) }
  const result = await register(body, async r => {
    const { supabaseAdmin } = await import('@/lib/supabase-admin')
    const { data,error } = await supabaseAdmin.schema('chapelle').rpc('register_surnaturel_2026',{p_name:r.name,p_phone:r.phone,p_country:r.country,p_consent:r.consent})
    return !error && data === true
  })
  return reply({ok:result.ok,message:result.message},result.status)
}
