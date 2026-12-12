'use client'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import styles from './surnaturel.module.css'
import { ConfirmationActions, CampaignShareActions } from './ConversionActions'

function internationalPhone(raw: string, country: string): string | null {
  let phone = raw.trim().replace(/[\s().-]/g, '')
  const normalizedCountry = country.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/\s+/g, ' ').trim()
  if (phone.startsWith('00')) phone = '+' + phone.slice(2)
  if (['cote d ivoire', 'cote divoire', 'ci', 'ivory coast'].includes(normalizedCountry) && /^0[157]\d{8}$/.test(phone)) phone = '+225' + phone
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) return null
  if (phone.startsWith('+225') && !/^\+225\d{10}$/.test(phone)) return null
  return phone
}

// A session receipt is not a public lookup of another person's registration.
// Never store a raw phone or a participant name in browser storage.
async function rememberConfirmation(phone: string): Promise<boolean> {
  try {
    const key = 'citadelle:surnaturel:2026:receipt:v1'
    const saved = JSON.parse(sessionStorage.getItem(key) || 'null') as {salt:string;digests:string[]}|null
    const salt = saved && /^[a-f0-9]{32}$/.test(saved.salt) ? saved.salt : Array.from(crypto.getRandomValues(new Uint8Array(16)), b=>b.toString(16).padStart(2,'0')).join('')
    const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt+':'+phone))
    const digest = Array.from(new Uint8Array(raw),b=>b.toString(16).padStart(2,'0')).join('')
    const digests = Array.isArray(saved?.digests) ? saved.digests.filter(v=>typeof v==='string' && /^[a-f0-9]{64}$/.test(v)).slice(-7) : []
    const repeat = digests.includes(digest)
    sessionStorage.setItem(key,JSON.stringify({salt,digests:[...digests.filter(v=>v!==digest),digest]}))
    return repeat
  } catch { return false }
}

export function RegistrationForm({ enabled, localRecipe = false, hasGuide = false }: {enabled:boolean; localRecipe?:boolean; hasGuide?:boolean}) {
  const [hydrated,setHydrated] = useState(false)
  const [pending,setPending] = useState(false)
  const [result,setResult] = useState<{ok:boolean;message:string}|null>(null)
  const [participant,setParticipant] = useState('')
  const [open,setOpen] = useState(false)
  const [repeat,setRepeat] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const reopen = useRef<HTMLButtonElement>(null)
  const submitting = useRef(false)
  useEffect(() => { setHydrated(true) }, [])
  useEffect(() => {
    const node = dialog.current
    if (open && node && !node.open) node.showModal()
  }, [open])
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!hydrated || !enabled || submitting.current || result?.ok) return
    const values = new FormData(e.currentTarget)
    const name = String(values.get('name') ?? '').trim()
    const country = String(values.get('country') ?? '').trim()
    const phone = internationalPhone(String(values.get('phone') ?? ''), country)
    if (!phone) {
      setResult({ok:false,message:'Vérifie ton numéro WhatsApp. En Côte d’Ivoire, saisis tes 10 chiffres (ex. 07 XX XX XX XX) ; pour un autre pays, ajoute son indicatif international (+…).'})
      e.currentTarget.querySelector<HTMLInputElement>('#campaign-phone')?.focus()
      return
    }
    submitting.current = true
    setPending(true); setResult(null)
    try {
      const r = await fetch('/api/campaigns/surnaturel/registration',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,phone,country,consent:values.get('consent')==='on'}),cache:'no-store'})
      const data = await r.json()
      const ok = r.ok && data.ok === true
      if (ok) {setRepeat(await rememberConfirmation(phone));setParticipant(name);setOpen(true)}
      setResult({ok,message:typeof data.message==='string'?data.message:'Impossible de confirmer ton inscription.'})
    } catch {setResult({ok:false,message:'Connexion indisponible. Réessaie dans quelques instants.'})}
    finally {submitting.current=false;setPending(false)}
  }
  return <div className={styles.regForm} data-registration-r3="true" data-registration-r45="true" data-registration-ready={hydrated ? "true" : "false"}>
    <h3>Je confirme ma participation.</h3>
    {result?.ok ? <>
      <div role="status" className={styles.status}><strong>{repeat?'Ta participation est déjà confirmée !':'Ton inscription est confirmée !'}</strong><p>Rendez-vous les 28, 29 et 30 décembre à 19h30 GMT.</p></div>
      <button ref={reopen} type="button" onClick={()=>setOpen(true)}>Retrouver ma confirmation</button>
      <ConfirmationActions hasGuide={hasGuide} localRecipe={localRecipe}/>
      <dialog ref={dialog} className={styles.confirmationDialog} aria-labelledby="campaign-confirmation-title" aria-describedby="campaign-confirmation-copy" onClose={()=>{setOpen(false);reopen.current?.focus()}}>
        <button type="button" className={styles.confirmationClose} aria-label="Fermer la confirmation" onClick={()=>dialog.current?.close()}>×</button>
        <div className={styles.confirmationLayout}>
          <div className={styles.confirmationPoster}>
            <img src="/images/surnaturel/affiche-officielle-2026-r45.jpg" alt="Affiche officielle des 3 Jours du Surnaturel, Révérend Doxa Salomon, 28 au 30 décembre 2026" width="1024" height="1536"/>
          </div>
          <div className={styles.confirmationPanel}>
            <p className={styles.confirmationEyebrow}>LES 3 JOURS DU SURNATUREL</p>
            <h3 id="campaign-confirmation-title">{repeat?'Heureux de te retrouver !':`Merci, ${participant} !`}<br/><span>{repeat?'Tu as déjà confirmé ta participation.':'Ton inscription est confirmée.'}</span></h3>
            <div className={styles.confirmationSuccess}>
              <div className={styles.confirmationSeal} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.4"/><path d="m14 24 7 7 14-15" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
              <p id="campaign-confirmation-copy">{repeat?'Ta confirmation précédente reste valable. Il est inutile de recommencer ton inscription.':'Ta participation est prise en compte. Nous nous réjouissons de vivre ces trois jours avec toi. Si tu étais déjà inscrit, ta première inscription reste valable. Une seule inscription est conservée par numéro WhatsApp.'}</p>
            </div>
            <div className={styles.confirmationDate}><strong>28, 29 et 30 décembre · 19h30 GMT</strong><span>Prépare ton cœur pour ces trois soirées. · 100 % en ligne</span></div>
            <div className={styles.confirmationLinks}>
              <a className={styles.confirmationPrimary} href="/" data-track="surnaturel_activation" data-track-label="citadelle">Découvrir Citadelle <span aria-hidden="true">↗</span></a>
              {hasGuide && <a className={styles.confirmationGuide} href="/images/surnaturel/guide-consecration.pdf" download data-track="surnaturel_activation" data-track-label="guide">Télécharger mon guide de consécration ↓</a>}
              <a className={styles.confirmationGuide} href="/images/surnaturel/surnaturel-2026.ics" download data-track="surnaturel_activation" data-track-label="calendar">Ajouter les 3 soirées à mon calendrier ↗</a>
              <CampaignShareActions localRecipe={localRecipe}/>
            </div>
            <p className={styles.confirmationHint}>Les informations du direct seront communiquées par l’équipe. Aucun message automatique n’a été envoyé.</p>
            {localRecipe && <p className={styles.confirmationHint}>Aperçu local · partage externe désactivé.</p>}
          </div>
        </div>
      </dialog>
    </> : <form method="post" onSubmit={submit}>
      <ul className={styles.registrationTrust}><li>Participation entièrement gratuite.</li><li>Aucun compte à créer.</li><li>Ton numéro sert à organiser ta participation et à transmettre les informations du programme.</li></ul>
      <fieldset disabled={!enabled || !hydrated || pending} aria-label="Inscription au programme">
        <label htmlFor="campaign-name">Nom et prénom</label><input id="campaign-name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Ton nom complet"/>
        <label htmlFor="campaign-phone">Numéro WhatsApp</label><input id="campaign-phone" name="phone" type="tel" autoComplete="tel" required maxLength={32} placeholder="+225 … ou 07 XX XX XX XX" aria-describedby="campaign-phone-help"/>
        <p id="campaign-phone-help" className={styles.phoneHelp}>Côte d’Ivoire : numéros mobiles à 10 chiffres acceptés. Autres pays : saisis le numéro avec son indicatif (+…).</p>
        <label htmlFor="campaign-country">Pays de résidence</label><input id="campaign-country" name="country" autoComplete="country-name" required minLength={2} maxLength={80} placeholder="Ton pays"/>
        <label className={styles.consent}><input name="consent" type="checkbox" required/>J’accepte que La Chapelle utilise ces coordonnées pour gérer ma participation et m’adresser les informations de ce programme par WhatsApp. Aucun abonnement automatique à une newsletter.</label>
        <button type="submit">{!enabled?'Inscriptions bientôt ouvertes':!hydrated?'Chargement…':pending?'Enregistrement…':'Je participe gratuitement'}</button>
      </fieldset>
      {!enabled && <p className={styles.status}>Inscriptions fermées. Aucune donnée n’est collectée ici.</p>}
      {enabled && <p className={styles.status}>{localRecipe ? 'Recette locale uniquement : utilise des coordonnées fictives. Aucun message externe ne sera envoyé.' : 'Ton inscription sera enregistrée après validation. Aucun message automatique ne sera envoyé à ce stade.'}</p>}
      {result && <p className={styles.status} role="alert">{result.message}</p>}
    </form>}
  </div>
}