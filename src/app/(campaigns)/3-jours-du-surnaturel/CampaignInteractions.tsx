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
