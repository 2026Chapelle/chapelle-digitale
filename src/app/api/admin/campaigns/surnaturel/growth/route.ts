import { NextRequest, NextResponse } from 'next/server'
import { isAdminRequest } from '@/lib/admin-auth'
import { campaignAdminScope } from '@/lib/surnaturel/campaign-release'
import { getVerifiedRouteProfile } from '@/lib/member-auth'
import { isAdminCapable } from '@/lib/admin/admin-access'
import { CAMPAIGN_PATH, CAMPAIGN_UTM, CHANNELS, validCount } from '@/lib/surnaturel/campaign-growth'
import { CAMPAIGN_SLUG } from '@/lib/surnaturel/registration-core'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const fetchCache = 'force-no-store'
const reply = (body: unknown, status = 200) => NextResponse.json(body, {status, headers:{'Cache-Control':'private, no-store','Vary':'Cookie'}})
export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) return reply({ok:false,message:'Non autorisé.'},401)
  const scope = campaignAdminScope(process.env, req.headers.get('host'))
  if (!scope) return reply({ok:false,message:'Campagne non activée sur cet environnement.'},503)
  if (scope === 'production') {
    const profile = await getVerifiedRouteProfile()
    if (!profile) return reply({ok:false,message:'Connexion administrateur nominative requise.'},401)
    if (!isAdminCapable(profile.role)) return reply({ok:false,message:'Accès administrateur refusé.'},403)
  }
  try {
    const {supabaseCmsRead} = await import('@/lib/supabase-admin')
    const count = (source?: string) => {
      let q = supabaseCmsRead.from('analytics_sessions').select('id',{count:'exact'}).limit(1).eq('landing_path',CAMPAIGN_PATH).eq('utm_campaign',CAMPAIGN_UTM).gt('page_views',0)
      if(source) q=q.eq('source',source)
      return q
    }
    const [total,...results] = await Promise.all([count(),...CHANNELS.map(c=>count(c.id))])
    if(total.error || !validCount(total.count) || results.some(r=>r.error || !validCount(r.count))) return reply({ok:false,message:'Analytics indisponible dans ce laboratoire.'},503)
    const channels=CHANNELS.map((c,i)=>({id:c.id,count:results[i].count!}))
    // Independent counts: do not treat anonymous clicks as registrations or infer attribution.
    const safeCount = async (q: PromiseLike<{count: number | null; error: unknown}>) => {
      try { const r=await q; return !r.error && validCount(r.count) ? r.count : null } catch { return null }
    }
    const [entrySessions, registrations, ctaClicks, activationClicks, homeClicks] = await Promise.all([
      safeCount(supabaseCmsRead.from('analytics_sessions').select('id',{count:'exact'}).limit(1).eq('landing_path',CAMPAIGN_PATH).gt('page_views',0)),
      safeCount(supabaseCmsRead.schema('chapelle').from('form_submissions').select('id',{count:'exact'}).limit(1).eq('form_slug',CAMPAIGN_SLUG)),
      safeCount(supabaseCmsRead.from('analytics_events').select('id',{count:'exact'}).limit(1).eq('path',CAMPAIGN_PATH).eq('type','click').eq('category','surnaturel_cta')),
      safeCount(supabaseCmsRead.from('analytics_events').select('id',{count:'exact'}).limit(1).eq('path',CAMPAIGN_PATH).eq('category','surnaturel_activation').in('type',['click','download'])),
      safeCount(supabaseCmsRead.from('analytics_events').select('id',{count:'exact'}).limit(1).eq('path','/').eq('type','click').eq('category','surnaturel_home')),
    ])
    return reply({ok:true,data:{total:total.count,channels,capturedAt:new Date().toISOString(),reader:'r8-get-no-store',conversion:{entrySessions,registrations,ctaClicks,activationClicks,homeClicks}}})
  } catch {return reply({ok:false,message:'Analytics indisponible dans ce laboratoire.'},503)}
}
