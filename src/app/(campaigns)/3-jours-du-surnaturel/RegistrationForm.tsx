'use client'
import { useState, type FormEvent } from 'react'
import styles from './surnaturel.module.css'
import { ConfirmationActions } from './ConversionActions'
export function RegistrationForm({ enabled, localRecipe = false, hasGuide = false }: {enabled:boolean; localRecipe?:boolean; hasGuide?:boolean}) {
  const [pending,setPending] = useState(false)
  const [result,setResult] = useState<{ok:boolean;message:string}|null>(null)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!enabled || pending || result?.ok) return
    const values = new FormData(e.currentTarget)
    setPending(true); setResult(null)
    try {
      const r = await fetch('/api/campaigns/surnaturel/registration',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:values.get('name'),phone:values.get('phone'),country:values.get('country'),consent:values.get('consent')==='on'}),cache:'no-store'})
      const data = await r.json()
      setResult({ok:r.ok && data.ok === true,message:typeof data.message==='string'?data.message:'Impossible de confirmer ton inscription.'})
    } catch {setResult({ok:false,message:'Connexion indisponible. Réessaie dans quelques instants.'})}
    finally {setPending(false)}
  }
  return <div className={styles.regForm} data-registration-r3="true">
    <h3>Je confirme ma participation.</h3>
    {result?.ok ? <div><div role="status" className={styles.status}><strong>Ton inscription est confirmée !</strong><p>{result.message}</p></div><ConfirmationActions hasGuide={hasGuide} localRecipe={localRecipe}/></div> : <form onSubmit={submit}>
      <ul className={styles.registrationTrust}><li>Participation entièrement gratuite.</li><li>Aucun compte à créer.</li><li>Ton numéro sert à organiser ta participation et à transmettre les informations du programme.</li></ul>
      <fieldset disabled={!enabled || pending} aria-label="Inscription au programme">
        <label htmlFor="campaign-name">Nom et prénom</label><input id="campaign-name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Ton nom complet"/>
        <label htmlFor="campaign-phone">Numéro WhatsApp (indicatif international)</label><input id="campaign-phone" name="phone" type="tel" autoComplete="tel" required maxLength={32} placeholder="+225 …"/>
        <label htmlFor="campaign-country">Pays de résidence</label><input id="campaign-country" name="country" autoComplete="country-name" required minLength={2} maxLength={80} placeholder="Ton pays"/>
        <label className={styles.consent}><input name="consent" type="checkbox" required/>J’accepte que La Chapelle utilise ces coordonnées pour gérer ma participation et m’adresser les informations de ce programme par WhatsApp. Aucun abonnement automatique à une newsletter.</label>
        <button type="submit">{!enabled?'Inscriptions bientôt ouvertes':pending?'Enregistrement…':'Je participe gratuitement'}</button>
      </fieldset>
      {!enabled && <p className={styles.status}>Inscriptions fermées. Aucune donnée n’est collectée ici.</p>}
      {enabled && <p className={styles.status}>{localRecipe ? "Recette locale uniquement : utilise des coordonnées fictives. Aucun message externe ne sera envoyé." : "Ton inscription sera enregistrée après validation. Aucun message automatique ne sera envoyé à ce stade."}</p>}
      {result && <p className={styles.status} role="alert">{result.message}</p>}
    </form>}
  </div>
}
