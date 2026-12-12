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

export const CAMPAIGN_SHARE_IMAGE = '/images/surnaturel/partage-officiel-2026-r46.jpg'
export const CAMPAIGN_SHARE_TEXT = 'AVANT DE FRANCHIR 2027, RENCONTRE DIEU !\n\nJe t’invite aux 3 Jours du Surnaturel, un temps de jeûne, de prière et de visitation divine.\n\n28, 29 et 30 décembre 2026 · 19h30 GMT\n100 % en ligne · Participation gratuite\n\nInscris-toi :\nhttps://citadelle.chapelleduroyaume.org/3-jours-du-surnaturel?utm_source=whatsapp&utm_medium=social&utm_campaign=surnaturel-2026&utm_content=invitation&v=46\n\nInvite aussi une personne à vivre ce rendez-vous avec Dieu.'

export function CampaignShareActions({localRecipe}:{localRecipe:boolean}) {
  const [file,setFile] = useState<File|null>(null)
  const [note,setNote] = useState('')
  const [manual,setManual] = useState(false)
  const [ready,setReady] = useState(false)
  useEffect(()=>{setReady(true)},[])
  useEffect(()=>{
    if(localRecipe || typeof navigator.share!=='function' || typeof navigator.canShare!=='function') return
    const controller=new AbortController()
    fetch(CAMPAIGN_SHARE_IMAGE,{signal:controller.signal}).then(r=>{
      if(!r.ok)throw Error('Image indisponible')
      return r.blob()
    }).then(blob=>{
      if(blob.type!=='image/jpeg'||blob.size===0||blob.size>300000)return
      const f=new File([blob],'Les-3-Jours-du-Surnaturel.jpg',{type:'image/jpeg'})
      if(!controller.signal.aborted && navigator.canShare({files:[f],text:CAMPAIGN_SHARE_TEXT}))setFile(f)
    }).catch(()=>{})
    return ()=>controller.abort()
  },[localRecipe])
  async function share() {
    if(!file || localRecipe)return
    try {
      await navigator.share({files:[file],text:CAMPAIGN_SHARE_TEXT})
      setNote('Partage ouvert. Vérifie que le message accompagne bien l’affiche avant l’envoi.')
    } catch(e) {
      if(!(e instanceof DOMException && e.name==='AbortError'))setNote('Partage direct indisponible. Télécharge l’affiche et copie le message ci-dessous.')
    }
  }
  async function copy() {
    try {await navigator.clipboard.writeText(CAMPAIGN_SHARE_TEXT);setNote('Message copié. Ajoute l’affiche dans WhatsApp et colle ce texte en légende.');setManual(false)}
    catch {setManual(true);setNote('Sélectionne et copie le message manuellement.')}
  }
  return <div className={styles.r46Share} data-r46-share="true" data-r46-share-ready={ready?"true":"false"}>
    <p>Invite une personne à vivre ces trois jours.</p>
    {!localRecipe && file && <button type="button" className={styles.confirmationShare} onClick={share} data-track="surnaturel_activation" data-track-label="share_poster">Partager l’affiche et le message ↗</button>}
    <a className={styles.confirmationGuide} href={CAMPAIGN_SHARE_IMAGE} download="Les-3-Jours-du-Surnaturel.jpg" data-track="surnaturel_activation" data-track-label="poster_download">Télécharger l’affiche horizontale ↓</a>
    <button type="button" className={styles.confirmationShare} onClick={copy}>Copier le message et le lien</button>
    {!localRecipe && <><small>Pour joindre l’image sur ordinateur, télécharge-la, puis ajoute-la à ton message WhatsApp. L’envoi du lien seul dépend de l’aperçu WhatsApp.</small><a className={styles.confirmationGuide} href={'https://wa.me/?text='+encodeURIComponent(CAMPAIGN_SHARE_TEXT)} target="_blank" rel="noopener noreferrer" data-track="surnaturel_activation" data-track-label="share_whatsapp">Ouvrir WhatsApp avec le texte ↗</a></>}
    {note && <small role="status">{note}</small>}
    {manual && <textarea aria-label="Message à copier" readOnly rows={5} value={CAMPAIGN_SHARE_TEXT} onFocus={e=>e.target.select()}/>}
  </div>
}

export function ConfirmationActions({ hasGuide, localRecipe }: { hasGuide: boolean; localRecipe: boolean }) {
  return <div className={styles.confirmationActions} data-r8-confirmation="true">
    <p><strong>28, 29 et 30 décembre · 19h30 GMT</strong><br/>Prépare ton cœur pour ces trois soirées.</p>
    {hasGuide && <a href="/images/surnaturel/guide-consecration.pdf" download data-track="surnaturel_activation" data-track-label="guide">Télécharger mon guide de consécration ↓</a>}
    <a href="/images/surnaturel/surnaturel-2026.ics" download data-track="surnaturel_activation" data-track-label="calendar">Ajouter les 3 soirées à mon calendrier ↗</a>
    <CampaignShareActions localRecipe={localRecipe}/>
    <small>Les informations du direct seront communiquées par l’équipe. Aucun message automatique n’a été envoyé.</small>
  </div>
}
