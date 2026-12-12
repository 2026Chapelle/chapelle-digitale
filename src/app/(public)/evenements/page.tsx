'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { eventTime } from './eventTime'
import Link from 'next/link'
import {
  MapPin, ChevronRight, ChevronLeft, LayoutGrid, CalendarDays,
  ArrowRight, Globe, Video, X, MessageCircle, Loader2, Sparkles,
} from 'lucide-react'
import { IS_DEMO_MODE } from '@/lib/supabase'
import { getBrowserClient } from '@/lib/supabase-browser'
import ShareButtons from '@/components/ui/ShareButtons'
import { EventRegisterButton } from '@/components/conversion/EventRegisterButton'

/**
 * Agenda public — 100 % données réelles (table cms_events, lignes publiées).
 * Aucune donnée fictive : sans événement, on affiche un état vide explicite.
 */

interface PublicEvent {
  id: string
  slug: string | null
  titre: string
  description: string
  startsAt: Date | null
  date: string // YYYY-MM-DD
  heure: string
  heureFin: string
  lieu: string
  enLigne: boolean
  image: string
  whatsapp: string
  ctaHref: string
  ctaLabel: string
  plateforme: string
  endsAt: Date | null
}

const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
const FILTERS = ['Tout', 'En ligne', 'Présentiel'] as const
type Filter = typeof FILTERS[number]

const hhmm = (d: Date | null) => (d ? d.toISOString().slice(11, 16) : '')

function mapEvent(ev: any): PublicEvent {
  const start = ev.starts_at && Number.isFinite(Date.parse(ev.starts_at)) ? new Date(ev.starts_at) : null
  const end = start && Date.parse(ev.ends_at) > +start ? new Date(ev.ends_at) : null
  return {
    id: ev.id,
    slug: ev.slug ?? null,
    titre: ev.title || 'Événement',
    description: ev.description || '',
    startsAt: start,
    date: start?.toISOString().slice(0, 10) ?? '',
    heure: hhmm(start),
    heureFin: end ? hhmm(end) : '',
    lieu: ev.location || (ev.is_online ? 'En ligne' : '—'),
    enLigne: !!ev.is_online,
    image: ev.cover_url || '',
    whatsapp: ev.whatsapp || '',
    ctaHref: ev.cta_href || '',
    ctaLabel: ev.cta_label || "S'inscrire",
    plateforme: ev.platform || '',
    endsAt: end,
  }
}

/** Normalise un numéro/lien WhatsApp en URL cliquable. */
function waLink(v?: string): string | null {
  if (!v) return null
  const s = v.trim()
  if (/^https?:\/\//i.test(s)) return s
  const digits = s.replace(/[^\d]/g, '')
  return digits ? `https://wa.me/${digits}` : null
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return {
    day: d.toLocaleDateString('fr-FR', { timeZone: 'UTC', day: '2-digit' }),
    month: d.toLocaleDateString('fr-FR', { timeZone: 'UTC', month: 'short' }).replace('.', ''),
    full: d.toLocaleDateString('fr-FR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  }
}

function schedule(event: PublicEvent) {
  if (!event.date) return 'Date à confirmer'
  const first = formatDate(event.date).full + ' à ' + event.heure
  const last = event.endsAt?.toISOString().slice(0, 10)
  if (!last) return first + ' GMT'
  return first + ' – ' + (last === event.date ? '' : formatDate(last).full + ' à ') + event.heureFin + ' GMT'
}

function ScheduleDetails({ event }: { event: PublicEvent }) {
  const last = event.endsAt?.toISOString().slice(0, 10)
  if (!last || !event.date || event.date === last) return <span>{schedule(event)}</span>
  const sameMonth = event.date.slice(0, 7) === last.slice(0, 7)
  const first = sameMonth ? Number(event.date.slice(-2)) : formatDate(event.date).full
  const end = sameMonth
    ? new Date(last).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    : formatDate(last).full
  const isSurnaturel = event.date === '2026-12-28' && last === '2026-12-30'
    && event.titre.trim().toLowerCase() === 'les 3 jours du surnaturel'
  return (
    <span>
      <span className="block">Du {first} au {end}</span>
      {isSurnaturel && <span className="block text-white">Chaque soir à 19h30 GMT</span>}
      <span className="block text-xs font-normal leading-5 text-violet-100">
        Début le {formatDate(event.date).day} {formatDate(event.date).month} à {event.heure} · Fin le {formatDate(last).day} {formatDate(last).month} à {event.heureFin} GMT
      </span>
    </span>
  )
}

function Registration({ event }: { event: PublicEvent }) {
  return event.ctaHref ? (
    <a href={event.ctaHref} target="_blank" rel="noreferrer" className="btn-gold-cinematic">
      {event.ctaLabel} <ArrowRight className="w-4 h-4" />
    </a>
  ) : (
    <EventRegisterButton eventId={event.id} eventTitre={event.titre}
      eventDate={schedule(event)} label={event.ctaLabel} />
  )
}

export default function EvenementsPage() {
  const [now, setNow] = useState(Date.now)

  const [activeFilter, setActiveFilter] = useState<Filter>('Tout')
  const [calendarView, setCalendarView] = useState(false)
  const [events, setEvents] = useState<PublicEvent[]>([])
  useEffect(() => {
    const refresh = () => setNow(Date.now())
    const current = Date.now()
    const next = events.flatMap(e => [e.startsAt?.getTime() ?? NaN, eventTime(e.startsAt, e.endsAt, current).until])
      .filter(time => time > now).reduce((min, time) => Math.min(min, time), current + 60000)
    const timer = window.setTimeout(refresh, Math.max(1, next - current))
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [now, events])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<PublicEvent | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!selected || !dialog) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = previous
    }
  }, [selected])
  const [monthCursor, setMonthCursor] = useState(() => { const d = new Date(); d.setDate(1); d.setHours(0, 0, 0, 0); return d })

  useEffect(() => {
    if (IS_DEMO_MODE) { setLoading(false); return }
    const supabase = getBrowserClient()
    if (!supabase) { setLoading(false); return }
    let cancelled = false
    ;(async () => {
      try {
        const { data } = await supabase.from('cms_events')
          .select('id, title, slug, description, starts_at, ends_at, location, is_online, cover_url, whatsapp, cta_href, cta_label, platform, status')
          .eq('status', 'published')
          .order('starts_at', { ascending: true })
        if (cancelled) return
        setEvents((data || []).map(mapEvent))
      } catch { /* liste vide */ }
      finally { if (!cancelled) setLoading(false) }
    })()
    return () => { cancelled = true }
  }, [])

  const { upcoming, past } = useMemo(() => {
    const upcoming: PublicEvent[] = []
    const past: PublicEvent[] = []
    for (const event of events) {
      if (activeFilter !== 'Tout' && (activeFilter === 'En ligne') !== event.enLigne) continue
      const finished = eventTime(event.startsAt, event.endsAt, now).status === 'Terminé'
      const group = finished ? past : upcoming
      group.push(event)
    }
    return { upcoming, past: past.reverse() }
  }, [events, activeFilter, now])

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  const calendar = useMemo(() => {
    const year = monthCursor.getFullYear()
    const month = monthCursor.getMonth()
    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7 // lundi = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    return { year, month, firstDay, daysInMonth }
  }, [monthCursor])

  return (
    <div className="min-h-screen bg-charbon pt-24 pb-20">

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 mb-8 relative">
        <div className="halo-gold w-[700px] h-[360px] -top-10 right-0" />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="relative">
          <div className="section-label-dark">
            <Sparkles className="w-3 h-3" />
            Agenda &amp; Événements
          </div>
          <h1 className="font-[family-name:var(--font-poppins)] text-4xl sm:text-5xl lg:text-6xl tracking-tight font-bold leading-tight text-white mb-4">
            Prochains{' '}
            <span className="block md:inline text-cinematic-gold">Événements</span>
          </h1>
          <p className="font-inter text-base md:text-lg max-w-3xl mb-5 leading-relaxed" style={{ color: 'rgba(245,230,216,0.55)' }}>
            Rejoignez nos rassemblements, cultes, formations et veillées — en ligne et en présentiel, partout dans le monde.
          </p>

          {!loading && events.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-wrap items-center gap-4 sm:gap-8">
              {[
                { value: upcoming.length, label: upcoming.length === 1 ? 'événement en cours ou à venir' : 'événements en cours ou à venir', icon: CalendarDays },
                { value: events.filter((e) => eventTime(e.startsAt, e.endsAt, now).status !== 'Terminé' && e.enLigne).length, label: 'en ligne', icon: Globe },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <stat.icon aria-hidden="true" className="w-5 h-5 text-amber-200" />
                  <div>
                    <div className="font-[family-name:var(--font-poppins)] text-xl font-black text-white">{stat.value}</div>
                    <div className="text-xs font-inter" style={{ color: 'rgba(245,230,216,0.78)' }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* ── Filter + View Toggle ── */}
      {!loading && events.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button key={f} onClick={() => setActiveFilter(f)}
                  className="px-4 py-1.5 rounded-full text-sm font-inter font-medium transition-all"
                  style={activeFilter === f
                    ? { background: 'linear-gradient(135deg, #F5E6A7, #D4AF37)', color: '#1A0F00' }
                    : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(245,230,216,0.6)' }}>
                  {f}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <button onClick={() => setCalendarView(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-inter font-semibold transition-all"
                style={!calendarView ? { background: 'rgba(212,175,55,0.18)', color: '#F5E6A7' } : { color: 'rgba(245,230,216,0.5)' }}>
                <LayoutGrid className="w-3.5 h-3.5" /> Grille
              </button>
              <button onClick={() => setCalendarView(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-inter font-semibold transition-all"
                style={calendarView ? { background: 'rgba(212,175,55,0.18)', color: '#F5E6A7' } : { color: 'rgba(245,230,216,0.5)' }}>
                <CalendarDays className="w-3.5 h-3.5" /> Calendrier
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── Contenu ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 mb-16">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-7 h-7 animate-spin text-gold" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">📅</div>
            <p className="font-[family-name:var(--font-poppins)] text-xl text-white mb-2">Aucun événement disponible</p>
            <p className="font-inter text-sm" style={{ color: 'rgba(245,230,216,0.4)' }}>Les prochains rassemblements seront publiés ici très bientôt.</p>
          </div>
        ) : calendarView ? (
          <CalendarGrid calendar={calendar} monthCursor={monthCursor} setMonthCursor={setMonthCursor} events={upcoming.concat(past)} onOpen={setSelected} />
        ) : upcoming.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📅</div>
            <p className="font-[family-name:var(--font-poppins)] text-lg" style={{ color: 'rgba(245,230,216,0.45)' }}>Aucun événement en cours ou à venir dans cette catégorie</p>
          </div>
        ) : (
          <div className="space-y-8">
            {upcoming.map(event => (
              <motion.article key={event.id} initial={{ y: 16 }} whileInView={{ y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="grid items-center gap-5 rounded-3xl border border-violet-300/30 bg-gradient-to-br from-[#422668] via-[#281b48] to-[#110e21] p-3 text-white shadow-xl motion-safe:transition motion-safe:hover:-translate-y-1 hover:border-amber-200/60 sm:p-6 lg:gap-8">
                  <div className={event.image ? 'grid items-center gap-6 lg:grid-cols-[1.15fr_1fr]' : ''}>
                    {event.image && (
                      <button onClick={() => setSelected(event)} className="min-w-0 w-full rounded-2xl bg-black/25 shadow-[0_0_32px_rgba(239,193,94,0.16)] focus-visible:ring-2 focus-visible:ring-amber-200">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={event.image} alt={'Affiche officielle — ' + event.titre} decoding="async"
                          className="aspect-video w-full rounded-2xl object-contain" />
                      </button>
                    )}
                    <div className="min-w-0 space-y-4 p-2 break-words">
                      <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-violet-950">{eventTime(event.startsAt, event.endsAt, now).status}</span>
                        {event.enLigne ? 'En ligne' : event.lieu}
                        {event.plateforme && <span className="text-violet-200">{event.plateforme}</span>}
                      </div>
                      <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-bold leading-tight sm:text-3xl">{event.titre}</h3>
                      {event.description && <p className="line-clamp-3 leading-relaxed text-violet-100">{event.description}</p>}
                      <p className="flex items-start gap-2 text-sm font-semibold leading-6 text-amber-100">
                        <CalendarDays className="mt-1 h-4 w-4 shrink-0" /><ScheduleDetails event={event} />
                      </p>
                      <div className="flex flex-wrap items-center gap-4 [&_input]:min-w-0 [&_input]:w-full [&_.input-cinematic]:flex-auto sm:[&_.input-cinematic]:basis-32 [&_div.flex]:flex-wrap">
                        <Registration event={event} />
                        <button onClick={() => setSelected(event)} className="py-3 text-sm font-semibold underline underline-offset-4 hover:text-amber-200">Découvrir le programme</button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* ── Événements passés ── */}
      {!loading && past.length > 0 && !calendarView && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 mb-16">
          <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold mb-6 flex items-center gap-3" style={{ color: 'rgba(245,230,216,0.92)' }}>
            <span>Événements passés</span><div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {past.slice(0, 6).map((event) => {
              const dateFmt = formatDate(event.date)
              return (
                <button key={event.id} onClick={() => setSelected(event)} className="text-left card-cinematic p-5 flex items-center gap-4 motion-safe:transition hover:border-amber-200/50">
                  <div className="w-11 h-11 rounded-xl flex flex-col items-center justify-center flex-shrink-0" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <span className="font-[family-name:var(--font-poppins)] text-base font-black leading-none" style={{ color: 'rgba(245,230,216,0.72)' }}>{dateFmt.day}</span>
                    <span className="text-[9px] font-inter font-semibold uppercase" style={{ color: 'rgba(245,230,216,0.72)' }}>{dateFmt.month}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-[family-name:var(--font-poppins)] text-sm font-bold line-clamp-1" style={{ color: 'rgba(245,230,216,0.92)' }}>{event.titre}</p>
                    <p className="text-xs font-inter mt-0.5" style={{ color: 'rgba(245,230,216,0.72)' }}>{event.lieu}</p>
                  </div>
                  <span className="text-xs font-inter flex-shrink-0" style={{ color: 'rgba(245,230,216,0.72)' }}>Terminé</span>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* ── CTA final ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="card-cinematic-gold rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(ellipse at 20% 50%, #D4AF37 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, #4B0082 0%, transparent 60%)' }} />
          <div className="relative px-8 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="section-label-dark">Rejoignez la communauté</div>
              <h2 className="font-[family-name:var(--font-poppins)] text-2xl md:text-3xl font-black text-white mb-2">Ne manquez aucun événement</h2>
              <p className="font-inter text-sm max-w-md" style={{ color: 'rgba(245,230,216,0.55)' }}>Créez votre compte gratuitement et recevez des notifications pour chaque rassemblement.</p>
            </div>
            <Link href="/rejoindre" className="btn-gold-cinematic flex-shrink-0" style={{ padding: '16px 32px' }}>
              S&apos;inscrire gratuitement <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Modale détail premium ── */}
      <dialog ref={dialogRef} aria-labelledby="event-title"
        onCancel={() => setSelected(null)}
        onClick={e => { if (e.target === e.currentTarget) setSelected(null) }}
        className="m-auto w-[calc(100%-1.5rem)] max-w-3xl rounded-3xl bg-transparent p-0 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm">
        {selected && (
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }} onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] flex-col overflow-hidden rounded-3xl"
              style={{ background: '#0c0a16', border: '1px solid rgba(212,175,55,0.28)', boxShadow: '0 28px 90px rgba(0,0,0,0.8)' }}>
              <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
                <span className="text-sm font-semibold text-amber-200">{eventTime(selected.startsAt, selected.endsAt, now).status}</span>
                <button type="button" onClick={() => setSelected(null)} aria-label="Fermer"
                  className="flex h-11 items-center gap-2 rounded-full border border-amber-200/40 bg-white/10 px-4 text-sm font-semibold hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-amber-200">
                  Fermer <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </header>
              <div className="min-h-0 overflow-y-auto overscroll-contain break-words">
                {selected.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={selected.image} alt={selected.titre} className="aspect-video w-full bg-black/30 object-contain md:max-h-[34vh]" />
                )}
                <div className="space-y-4 p-4 sm:p-6">
                  <h2 id="event-title" className="text-xl font-bold text-white sm:text-2xl font-[family-name:var(--font-poppins)]">{selected.titre}</h2>
                  <div className="flex items-center gap-2 flex-wrap">
                    {selected.plateforme && <span className="text-[10px] font-inter font-bold px-2.5 py-0.5 rounded-full" style={{ background: 'rgba(212,175,55,0.12)', color: '#D4AF37' }}>{selected.plateforme}</span>}
                    <span className="text-[10px] font-inter font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"
                      style={selected.enLigne ? { background: 'rgba(14,165,233,0.15)', color: '#7DD3FC' } : { background: 'rgba(34,197,94,0.15)', color: '#86EFAC' }}>
                      {selected.enLigne ? <><Video className="w-3 h-3" /> En ligne</> : <><Globe className="w-3 h-3" /> Présentiel</>}
                    </span>
                  </div>

                  <div className="grid gap-3 rounded-2xl bg-violet-400/10 p-4">
                    {selected.date && (
                      <div className="flex items-center gap-2 text-sm text-amber-100">
                        <CalendarDays className="h-4 w-4 shrink-0" /> <ScheduleDetails event={selected} />
                      </div>
                    )}
                    {selected.lieu && selected.lieu !== '—' && !(selected.enLigne && selected.lieu.trim().toLowerCase() === 'en ligne') && (
                      <div className="flex items-center gap-2 text-sm text-violet-100">
                        <MapPin className="w-4 h-4 text-gold flex-shrink-0" /> {selected.lieu}
                      </div>
                    )}
                  </div>

                  {selected.description && (
                    <p className="text-sm font-inter leading-relaxed whitespace-pre-line pt-4" style={{ color: 'rgba(245,230,216,0.6)', borderTop: '1px solid rgba(255,255,255,0.07)' }}>{selected.description}</p>
                  )}

                  {eventTime(selected.startsAt, selected.endsAt, now).status !== 'Terminé' && (
                    <div className="space-y-3 pt-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <Registration event={selected} />
                        {waLink(selected.whatsapp) && (
                          <a href={waLink(selected.whatsapp)!} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm px-4 py-3 rounded-full font-inter font-semibold"
                            style={{ background: 'rgba(34,197,94,0.12)', color: '#86EFAC', border: '1px solid rgba(34,197,94,0.3)' }}>
                            <MessageCircle className="w-4 h-4" /> WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                    <p className="mb-2 text-sm font-semibold text-violet-100">Partager cet événement</p>
                    <ShareButtons compact url={shareUrl} title={selected.titre} text={selected.description?.slice(0, 120)} />
                  </div>
                </div>
              </div>
            </motion.div>
        )}
      </dialog>
    </div>
  )
}

/** Vue calendrier — mois dynamique, événements réels positionnés par date. */
function CalendarGrid({
  calendar, monthCursor, setMonthCursor, events, onOpen,
}: {
  calendar: { year: number; month: number; firstDay: number; daysInMonth: number }
  monthCursor: Date
  setMonthCursor: (d: Date) => void
  events: PublicEvent[]
  onOpen: (e: PublicEvent) => void
}) {
  const { year, month, firstDay, daysInMonth } = calendar
  const eventsByDay = useMemo(() => {
    const map = new Map<number, PublicEvent[]>()
    for (const e of events) {
      if (!e.startsAt) continue
      const { until } = eventTime(e.startsAt, e.endsAt, 0)
      for (let d = 1; d <= daysInMonth; d++) {
        const day = Date.UTC(year, month, d)
        if (+e.startsAt >= day + 86400000 || until <= day) continue
        if (!map.has(d)) map.set(d, [])
        map.get(d)!.push(e)
      }
    }
    return map
  }, [events, year, month, daysInMonth])

  const monthEvents = useMemo(
    () => Array.from(new Set(Array.from(eventsByDay.values()).flat()))
      .sort((a, b) => (a.startsAt!.getTime()) - (b.startsAt!.getTime())),
    [eventsByDay],
  )

  const shift = (delta: number) => { const d = new Date(monthCursor); d.setMonth(d.getMonth() + delta); setMonthCursor(d) }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card-cinematic p-6">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => shift(-1)} className="p-2 rounded-xl transition-colors" style={{ color: 'rgba(245,230,216,0.5)' }}><ChevronLeft className="w-5 h-5" /></button>
        <h2 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-white">{MONTHS[month]} {year}</h2>
        <button onClick={() => shift(1)} className="p-2 rounded-xl transition-colors" style={{ color: 'rgba(245,230,216,0.5)' }}><ChevronRight className="w-5 h-5" /></button>
      </div>

      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => <div key={d} className="text-center text-xs font-inter font-semibold py-2" style={{ color: 'rgba(245,230,216,0.4)' }}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const dayEvents = eventsByDay.get(day) || []
          const has = dayEvents.length > 0
          return (
            <button key={day} disabled={!has} onClick={() => has && onOpen(dayEvents[0])}
              className="relative aspect-square flex flex-col items-center justify-center rounded-xl text-xs font-inter transition-all"
              style={has ? { background: 'rgba(212,175,55,0.10)', border: '1px solid rgba(212,175,55,0.25)', cursor: 'pointer', color: '#FFFFFF', fontWeight: 700 } : { color: 'rgba(245,230,216,0.3)' }}>
              <span>{day}</span>
              {has && (
                <div className="flex gap-0.5 mt-0.5">
                  {dayEvents.slice(0, 3).map((e) => <div key={e.id} className="w-1.5 h-1.5 rounded-full" style={{ background: e.enLigne ? '#0EA5E9' : '#D4AF37' }} />)}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {monthEvents.length > 0 ? (
        <div className="mt-6 pt-4 space-y-2" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-xs font-inter font-semibold uppercase tracking-wider mb-3" style={{ color: 'rgba(245,230,216,0.4)' }}>Événements ce mois</p>
          {monthEvents.map((e) => (
            <button key={e.id} onClick={() => onOpen(e)} className="w-full flex items-center gap-3 text-left rounded-lg px-2 py-1.5 transition-colors hover:bg-white/5">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: e.enLigne ? '#0EA5E9' : '#D4AF37' }} />
              <span className="text-xs font-inter font-medium truncate" style={{ color: 'rgba(245,230,216,0.7)' }}>{e.titre}</span>
              <span className="text-xs ml-auto flex-shrink-0" style={{ color: 'rgba(245,230,216,0.4)' }}>{formatDate(e.date).day} {formatDate(e.date).month}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-6 pt-4 text-center text-xs font-inter" style={{ borderTop: '1px solid rgba(255,255,255,0.07)', color: 'rgba(245,230,216,0.4)' }}>Aucun événement ce mois-ci.</p>
      )}
    </motion.div>
  )
}
