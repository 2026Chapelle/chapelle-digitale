'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CalendarDays, Clock, Video, Gift } from 'lucide-react'
import type { FeaturedHomeEvent } from '@/lib/home/featured-event'
import { surnaturelHomePhase } from '@/lib/home/featured-event'
import styles from './SurnaturelFeaturedEvent.module.css'

const CAMPAIGN = '/3-jours-du-surnaturel'
const POSTER = '/images/surnaturel/partage-officiel-2026-r46.jpg'
export function SurnaturelFeaturedEvent({ event }: { event: FeaturedHomeEvent }) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [])
  const start = Date.parse(event.starts_at ?? '')
  const end = Date.parse(event.ends_at ?? '')
  const phase = surnaturelHomePhase(start, end, now)
  if (phase === 'ended') return null
  const seconds = now === null ? null : Math.max(0, Math.ceil((start - now) / 1000))
  const values = seconds === null ? ['--','--','--','--'] : [Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(v=>String(v).padStart(2,'0'))
  return <section id="surnaturel-a-la-une" aria-labelledby="surnaturel-home-title" className={styles.section} data-r47-featured="true" data-r47r1-layout="balanced">
    <div className={styles.inner}>
      <div className={styles.eyebrow}><span aria-hidden="true">◆</span> ÉVÉNEMENT À LA UNE <span aria-hidden="true">◆</span></div>
      <div className={styles.grid}>
        <div className={styles.leftColumn} data-r47-countdown-column="left">
          <div className={styles.posterFrame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={POSTER} width={1920} height={1080} loading="lazy" alt="Affiche officielle : Les 3 Jours du Surnaturel" className={styles.poster}/>
          </div>
          {phase === 'upcoming' ? <div className={styles.countArea}><p>Début du jeûne · 28 décembre à 06h GMT</p><div className={styles.countdown} role="timer" aria-label="Temps restant avant le début du programme" aria-live="off">{['Jours','Heures','Minutes','Secondes'].map((label,i)=><div key={label}><strong>{values[i]}</strong><small>{label}</small></div>)}</div></div> : <p className={styles.ongoing}>Le programme a commencé. Retrouve toutes les informations sur la page officielle.</p>}
        </div>
        <div className={styles.content} data-r47-text-column="right">
          <p className={styles.kicker}>{event.title}</p>
          <h2 id="surnaturel-home-title">À la rencontre du <span>Dieu des prodiges.</span></h2>
          <p className={styles.signature}>Avant de franchir 2027, rencontre Dieu.</p>
          <p className={styles.description}>{event.description || 'Trois jours de jeûne, de prière, de consécration et de visitation divine avec le Révérend Doxa Salomon.'}</p>
          <div className={styles.facts}>
            <span><CalendarDays aria-hidden="true"/>28 – 30 décembre 2026</span>
            <span><Clock aria-hidden="true"/>19h30 GMT chaque soir</span>
            <span><Video aria-hidden="true"/>100 % en ligne</span>
            <span><Gift aria-hidden="true"/>Participation gratuite</span>
          </div>
          <div className={styles.actions}>
            <Link href={phase === 'ongoing' ? CAMPAIGN : CAMPAIGN+'#inscription'} className={styles.primary} data-track="surnaturel_home" data-track-label={phase === 'ongoing' ? 'home_programme' : 'home_register'}>{phase === 'ongoing' ? 'Accéder au programme' : 'Je participe gratuitement'}<ArrowRight aria-hidden="true"/></Link>
            <Link href={CAMPAIGN} className={styles.secondary} data-track="surnaturel_home" data-track-label="home_discover">Découvrir les 3 jours</Link>
          </div>
        </div>
      </div>
    </div>
  </section>
}
