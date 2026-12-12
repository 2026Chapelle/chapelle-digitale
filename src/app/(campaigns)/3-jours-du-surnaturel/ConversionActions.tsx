'use client'

import { useEffect, useState } from 'react'
import styles from './surnaturel.module.css'

export function MobileRegistration({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!enabled) return
    const hero = document.querySelector<HTMLElement>('[data-surnaturel-motion] > header')
    const registration = document.getElementById('inscription')
    if (!hero || !registration) return
    let frame = 0
    const update = () => {
      frame = 0
      setVisible(hero.getBoundingClientRect().bottom <= 0 && registration.getBoundingClientRect().top > window.innerHeight)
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
  }, [enabled])
  if (!enabled || !visible) return null
  return <aside className={styles.mobileRegistration} aria-label="Accès rapide à l’inscription" data-r8-mobile="true">
    <div><strong>28 – 30 décembre</strong><small>Participation gratuite</small></div>
    <a href="#inscription" data-track="surnaturel_cta" data-track-label="mobile">Je m’inscris <span aria-hidden="true">↗</span></a>
  </aside>
}

export const CAMPAIGN_SHARE_TEXT = '🔥 AVANT DE FRANCHIR 2027, RENCONTRE DIEU !\n\nJe t’invite aux 3 Jours du Surnaturel, un temps de jeûne, de prière et de visitation divine.\n\n28, 29 et 30 décembre 2026 · 19h30 GMT\n100 % en ligne · Participation gratuite\n\nInscris-toi :\nhttps://citadelle.chapelleduroyaume.org/3-jours-du-surnaturel?utm_source=whatsapp&utm_medium=social&utm_campaign=surnaturel-2026&utm_content=invitation\n\nInvite aussi une personne à vivre ce rendez-vous avec Dieu.'

export function ConfirmationActions({ hasGuide, localRecipe }: { hasGuide: boolean; localRecipe: boolean }) {
  const shareText = CAMPAIGN_SHARE_TEXT
  return <div className={styles.confirmationActions} data-r8-confirmation="true">
    <p><strong>28, 29 et 30 décembre · 19h30 GMT</strong><br/>Prépare ton cœur pour ces trois soirées.</p>
    {hasGuide && <a href="/images/surnaturel/guide-consecration.pdf" download data-track="surnaturel_activation" data-track-label="guide">Télécharger mon guide de consécration ↓</a>}
    <a href="/images/surnaturel/surnaturel-2026.ics" download data-track="surnaturel_activation" data-track-label="calendar">Ajouter les 3 soirées à mon calendrier ↗</a>
    {!localRecipe ? <a href={'https://wa.me/?text=' + encodeURIComponent(shareText)} target="_blank" rel="noopener noreferrer" data-track="surnaturel_activation" data-track-label="share_whatsapp">Inviter une personne sur WhatsApp ↗</a> : <small>Recette locale : le partage public est désactivé.</small>}
    <small>Les informations du direct seront communiquées par l’équipe. Aucun message automatique n’a été envoyé.</small>
  </div>
}
