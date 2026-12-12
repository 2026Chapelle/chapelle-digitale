'use client'

import { useEffect, useState } from 'react'
import styles from './surnaturel.module.css'

const commitments = [
  'Je prends un temps de consécration.',
  'Je choisis de pardonner et de déposer les poids du passé.',
  'Je réserve mes trois soirées pour la prière.',
  'Je consacre mes projets de 2027 à Dieu.',
]

const start = Date.UTC(2026, 11, 28, 6)
const end = Date.UTC(2026, 11, 30, 21)

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  if (now !== null && now >= start) return <p className={styles.countStatus}>{now < end ? 'Le programme a commencé.' : 'Les trois jours sont terminés.'}</p>
  const seconds = now === null ? null : Math.max(0, Math.floor((start - now) / 1000))
  const values = seconds === null ? ['—', '—', '—', '—'] : [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60].map(n => String(n).padStart(2, '0'))
  return <div className={styles.countdown} aria-label="Compte à rebours jusqu’au début du programme">
    {['Jours','Heures','Minutes','Secondes'].map((label,i) => <div key={label}><strong>{values[i]}</strong><small>{label}</small></div>)}
  </div>
}

export function Commitments() {
  const [selected, setSelected] = useState<boolean[]>(() => commitments.map(() => false))
  const count = selected.filter(Boolean).length
  return <div className={styles.commitments}>
    <fieldset>
      <legend>Mon engagement personnel</legend>
      {commitments.map((item,i) => <label className={styles.commitment} key={item}>
        <input type="checkbox" checked={selected[i]} onChange={e => setSelected(old => old.map((v,j) => j === i ? e.target.checked : v))}/>
        <span>{item}</span>
      </label>)}
    </fieldset>
    <div className={styles.progressTrack} aria-hidden="true"><span style={{width: (count / commitments.length * 100) + '%'}}/></div>
    <p role="status" className={styles.privateNote}>{count} sur {commitments.length} engagements choisis. Tes choix restent dans cette page : ils ne sont ni enregistrés, ni transmis.</p>
    <button type="button" className={styles.reset} onClick={() => setSelected(commitments.map(() => false))} disabled={count === 0}>Réinitialiser mes choix</button>
  </div>
}


// Progressive enhancement: content is readable even without JavaScript.
export function ScrollMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-surnaturel-motion]')
    if (!root || !('IntersectionObserver' in window)) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | undefined
    let targets: HTMLElement[] = []
    const clear = () => {
      observer?.disconnect()
      targets.forEach(el => {
        delete el.dataset.motionPlay
        delete el.dataset.motionKind
        delete el.dataset.motionSection
        el.style.removeProperty('--motion-delay')
      })
      targets = []
    }
    const setup = () => {
      clear()
      if (reduced.matches) return
      const assign = (selector: string, kind: string) => {
        root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
          if (targets.includes(el)) return
          el.dataset.motionKind = kind
          if (kind === 'line' || kind === 'card') el.style.setProperty('--motion-delay', (Math.min(i % 4, 3) * 85) + 'ms')
          targets.push(el)
        })
      }
      assign('section', 'section')
      assign('section h2', 'title')
      assign('.' + styles.repeated + ' li', 'line')
      assign('.' + styles.emphasis, 'title')
      assign('.' + styles.day, 'card')
      assign('.' + styles.heroQuickCard, 'card')
      assign('.' + styles.quote, 'right')
      assign('.' + styles.checklist, 'right')
      assign('.' + styles.commitments, 'right')
      assign('.' + styles.inviteCard, 'left')
      assign('.' + styles.prepare, 'card')
      assign('.' + styles.regForm, 'right')
      assign('section details', 'line')
      // Animate each element on entry, not its entire (often very tall) parent.
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          if (el.dataset.motionKind === 'section') el.dataset.motionSection = 'entered'
          else if (!el.contains(document.activeElement)) el.dataset.motionPlay = 'true'
          observer?.unobserve(el)
        }
      }, { rootMargin: '0px 0px -9% 0px', threshold: 0.03 })
      targets.forEach(el => observer?.observe(el))
    }
    const onFocus = (event: FocusEvent) => {
      const el = event.target
      if (el instanceof HTMLElement) {
        const animating = el.closest<HTMLElement>('[data-motion-play]')
        if (animating) delete animating.dataset.motionPlay
      }
    }
    setup()
    reduced.addEventListener('change', setup)
    root.addEventListener('focusin', onFocus)
    return () => {
      clear()
      reduced.removeEventListener('change', setup)
      root.removeEventListener('focusin', onFocus)
    }
  }, [])
  return null
}

// R44: campaign-only navigation, independent of registration availability.
export function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setVisible(window.scrollY > Math.min(window.innerHeight * 0.65, 520))
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
  if (!visible) return null
  return <button type="button" className={styles.backToTop} aria-label="Retour en haut de la page" title="Retour en haut" data-r44-back-to-top="true" onClick={() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('main-content')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>
  </button>
}