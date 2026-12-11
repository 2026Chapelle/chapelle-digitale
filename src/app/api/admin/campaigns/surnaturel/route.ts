import { NextRequest, NextResponse } from 'next/server'
import { isAdminRequest } from '@/lib/admin-auth'
import { campaignAdminScope } from '@/lib/surnaturel/campaign-release'
import { getVerifiedRouteProfile } from '@/lib/member-auth'
import { isAdminCapable } from '@/lib/admin/admin-access'
import { CAMPAIGN, PAGE_SIZE, parsePage, participant, todayUtc } from '@/lib/surnaturel/campaign-control'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
const reply = (body: unknown, status=200) => NextResponse.json(body, {status, headers:{'Cache-Control':'private, no-store','Vary':'Cookie'}})
export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) return reply({ok:false,message:'Non autorisé.'},401)
  const scope = campaignAdminScope(process.env, req.headers.get('host'))
  if (!scope) return reply({ok:false,message:'Campagne non activée sur cet environnement.'},503)
  if (scope === 'production') {
    const profile = await getVerifiedRouteProfile()
    if (!profile) return reply({ok:false,message:'Connexion administrateur nominative requise.'},401)
    if (!isAdminCapable(profile.role)) return reply({ok:false,message:'Accès administrateur refusé.'},403)
  }
  const page = parsePage(req.nextUrl.searchParams.get('page'))
  if (page === null) return reply({ok:false,message:'Page invalide.'},400)
  try {
    const {supabaseAdmin} = await import('@/lib/supabase-admin')
    const db = supabaseAdmin.schema('chapelle')
    const now = new Date()
    const from = (page-1)*PAGE_SIZE
    const [list,today] = await Promise.all([
      db.from('form_submissions').select('id,telephone,payload,created_at',{count:'exact'}).eq('form_slug',CAMPAIGN.slug).order('created_at',{ascending:false}).order('id',{ascending:false}).range(from,from+PAGE_SIZE-1),
      db.from('form_submissions').select('id',{count:'exact',head:true}).eq('form_slug',CAMPAIGN.slug).gte('created_at',todayUtc(now)).lt('created_at',new Date(Date.parse(todayUtc(now))+86400000).toISOString())
    ])
    if(list.error || today.error || list.count === null || today.count === null || !list.data) return reply({ok:false,message:'Registre indisponible.'},503)
    return reply({ok:true,data:{total:list.count,today:today.count,page,pageSize:PAGE_SIZE,rows:list.data.map(participant),capturedAt:now.toISOString()}})
  } catch { return reply({ok:false,message:'Registre indisponible.'},503) }
}
