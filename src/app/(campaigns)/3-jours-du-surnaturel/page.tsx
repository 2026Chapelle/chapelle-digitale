import { RegistrationForm } from './RegistrationForm'
import { MobileRegistration } from './ConversionActions'
import { campaignMode, campaignRegistrationEnabled } from '@/lib/surnaturel/campaign-release'
import type { Metadata } from 'next'
import Image from 'next/image'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import styles from './surnaturel.module.css'
import { Countdown, Commitments, ScrollMotion, BackToTop } from './CampaignInteractions'

export const metadata: Metadata = {
  title: 'Les 3 Jours du Surnaturel — À la rencontre du Dieu des prodiges',
  description: 'À la rencontre du Dieu des prodiges (Psaume 77:15). Du 28 au 30 décembre 2026, trois jours de jeûne, de prière et de consécration. En ligne, à 19h30 GMT, avec le Révérend Doxa Salomon.',
  alternates: { canonical: '/3-jours-du-surnaturel' },
  openGraph: {
    title: 'Les 3 Jours du Surnaturel — À la rencontre du Dieu des prodiges',
    description: '28, 29 et 30 décembre 2026 · 19h30 GMT · 100 % en ligne · Participation gratuite. Inscris-toi !',
    url: 'https://citadelle.chapelleduroyaume.org/3-jours-du-surnaturel',
    siteName: 'Citadelle', locale: 'fr_FR', type: 'website',
    images: [{ url: 'https://citadelle.chapelleduroyaume.org/images/surnaturel/partage-officiel-2026-r45.jpg', width: 1920, height: 1080, type: 'image/jpeg', alt: 'Affiche officielle des 3 Jours du Surnaturel' }],
  },
  twitter: {
    card: 'summary_large_image', title: 'Les 3 Jours du Surnaturel',
    description: 'À la rencontre du Dieu des prodiges · 28–30 décembre 2026 · 19h30 GMT · Gratuit',
    images: ['https://citadelle.chapelleduroyaume.org/images/surnaturel/partage-officiel-2026-r45.jpg'],
  },
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'

const days = [
  { date: '28 décembre', day: '01', title: 'Se préparer à rencontrer le Dieu des prodiges', theme: 'Consécration et purification', scripture: 'Ésaïe 43:18-19 · Josué 3:5', description: 'Faire son bilan devant Dieu, pardonner et déposer les poids du passé.' },
  { date: '29 décembre', day: '02', title: 'Quand le Dieu des prodiges renverse les impossibilités', theme: 'Combat spirituel et foi', scripture: 'Zacharie 4:6-7 · 2 Corinthiens 10:4-5', description: 'Renouveler sa foi et prier face à ce qui entrave notre marche avec Dieu.' },
  { date: '30 décembre', day: '03', title: 'Une visitation divine pour une nouvelle saison', theme: 'Visitation et déclarations prophétiques', scripture: 'Apocalypse 3:8 · Josué 1:9', description: 'Consacrer 2027 à Dieu, lui présenter ses projets et renouveler son engagement.' },
]
const faqs = [
  ['La participation est-elle payante ?', 'Non, la participation est entièrement gratuite.'],
  ['Puis-je participer depuis un autre pays ?', 'Oui. Les trois rencontres sont exclusivement en ligne, à 19h30 GMT.'],
  ['Le jeûne est-il obligatoire ?', 'Non. Tu peux participer aux rencontres sans jeûner.'],
  ['Comment accéder aux directs ?', 'Les informations d’accès seront communiquées après ouverture des inscriptions.'],
]
const portraits = [
  '/images/surnaturel/conferencier.webp',
  '/images/surnaturel/conferencier.png',
  '/images/surnaturel/conferencier.jpg',
  '/images/surnaturel/conferencier.jpeg',
  '/images/vision/reverend-doxa-portrait.png',
]

function Portrait({ src, priority = false }: { src?: string; priority?: boolean }) {
  return src ? <Image src={src} alt="Révérend Doxa Salomon" fill priority={priority} unoptimized sizes="(max-width: 850px) 90vw, 430px" className={styles.portrait} /> :
    <div className={styles.portraitMissing}><div><strong>Révérend<br/>Doxa Salomon</strong><p>Portrait officiel à ajouter pour la recette</p></div></div>
}

export default function SurnaturelPage() {
  const portrait = portraits.find(src => existsSync(join(process.cwd(), 'public', src.slice(1))))
  const guide = '/images/surnaturel/guide-consecration.pdf'
  const video = '/images/surnaturel/invitation.mp4'
  const hasGuide = existsSync(join(process.cwd(), 'public', guide.slice(1)))
  const hasVideo = existsSync(join(process.cwd(), 'public', video.slice(1)))
  return (
    <main id="main-content" tabIndex={-1} className={styles.page} data-surnaturel-motion="r2.1">
      <ScrollMotion/>
      <BackToTop/>
      <MobileRegistration enabled={campaignRegistrationEnabled(process.env)}/>
      <header className={styles.hero}>
        <div className={styles.aurora} aria-hidden="true" />
          <div className={styles.campaignTicker} data-surnaturel-ticker="r7f2" role="group" aria-label="Informations sur le programme">
            <input type="checkbox" id="surnaturel-ticker-pause" className={styles.tickerPause} aria-label="Mettre en pause le défilement"/>
            <label htmlFor="surnaturel-ticker-pause" className={styles.tickerControl} title="Pause / reprise du défilement"><span aria-hidden="true">Ⅱ</span><span aria-hidden="true">▶</span></label>
            <div className={styles.tickerViewport}>
              <div className={styles.tickerTrack}>
                {[0, 1].map(copy => <div key={copy} className={styles.tickerGroup} aria-hidden={copy === 1 ? true : undefined}>
                  {['3 SOIRÉES', '100 % EN LIGNE', 'GRATUIT', 'GRANDE RETRAITE SPIRITUELLE DE FIN D’ANNÉE'].map(item => <span key={item}><b aria-hidden="true">◆</b>{item}</span>)}
                </div>)}
              </div>
            </div>
          </div>
        <div className={styles.wrap}>
          <div className={styles.grid}>
            <div className={styles.enter}>
              <p className={styles.kicker}><span className={styles.dot} aria-hidden="true"/>28 · 29 · 30 décembre 2026</p>
              <h1 className={styles.campaignTheme}><span className={styles.themeLine}>À la rencontre</span>{" "}<span className={styles.themeLine}>du Dieu des</span>{" "}<span className={styles.themeProdiges}>prodiges</span></h1>
              <p className={styles.themeScripture}>« Tu es le Dieu qui fait des prodiges. » <cite>Psaume 77:15</cite></p>


              <div className={styles.actions}><a href="#inscription" className={styles.button} data-track="surnaturel_cta" data-track-label="hero">Participer gratuitement <span aria-hidden="true">↗</span></a><a href="#programme" className={styles.secondary}>Découvrir les 3 jours</a></div>
            </div>
            <figure className={styles.portalVisual}>
              <svg viewBox="0 0 500 530" className={styles.portalScene} aria-hidden="true" focusable="false">
                <defs>
                  <radialGradient id="surnHalo"><stop stopColor="#fff1c2" stopOpacity=".8"/><stop offset=".35" stopColor="#e2ad64" stopOpacity=".32"/><stop offset="1" stopColor="#bc8e49" stopOpacity="0"/></radialGradient>
                  <radialGradient id="surnBlue"><stop stopColor="#9de6e0" stopOpacity=".32"/><stop offset="1" stopColor="#9de6e0" stopOpacity="0"/></radialGradient>
                  <linearGradient id="surnGate" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff8db"/><stop offset=".42" stopColor="#f4d28d"/><stop offset="1" stopColor="#b78b46"/></linearGradient>
                  <linearGradient id="surnEdge"><stop stopColor="#9de6e0" stopOpacity=".12"/><stop offset=".48" stopColor="#f4d28d" stopOpacity=".95"/><stop offset="1" stopColor="#9de6e0" stopOpacity=".16"/></linearGradient>
                  <linearGradient id="surnFloor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f4d28d" stopOpacity=".62"/><stop offset="1" stopColor="#f4d28d" stopOpacity="0"/></linearGradient>
                </defs>
                <ellipse cx="250" cy="250" rx="245" ry="250" fill="url(#surnHalo)" className={styles.portalHalo}/>
                <ellipse cx="250" cy="446" rx="248" ry="90" fill="url(#surnBlue)" opacity=".65"/>
                <path d="M213 398 L88 35 H410 L287 398 Z" fill="url(#surnHalo)" className={styles.portalRay}/>
                <path d="M212 399 L27 525 H473 L288 399 Z" fill="url(#surnFloor)" className={styles.portalFloor}/>
                {[0,1,2,3,4,5].map(i => {
                  const left=52+i*26, right=448-i*26, top=112+i*28, rx=(right-left)/2, ry=rx*.84
                  return <path key={i} pathLength={1} d={`M${left} 400 V${top+ry} A${rx} ${ry} 0 0 1 ${right} ${top+ry} V400`} fill="none" stroke="url(#surnEdge)" strokeWidth={i===5?2.2:1.1} className={styles.portalArch} style={{animationDelay:(i*.16)+'s'}}/>
                })}
                <path d="M212 400 V302 A38 48 0 0 1 288 302 V400 Z" fill="url(#surnGate)" stroke="#fff1c2" strokeWidth="1.5"/>
                {[0,1,2,3,4,5].map(i=><path key={i} d={`M${208-i*27} ${405+i*19} H${292+i*27}`} stroke="#f4d28d" strokeOpacity={.36-i*.04} strokeWidth="1"/>)}
                {[{x:78,y:180},{x:116,y:84},{x:378,y:144},{x:418,y:263},{x:156,y:252},{x:342,y:87},{x:62,y:332},{x:432,y:370},{x:195,y:148},{x:304,y:182},{x:137,y:426},{x:365,y:443}].map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={i%3===0?2:1.1} fill={i%2===0?'#f4d28d':'#9de6e0'} className={styles.portalParticle} style={{animationDelay:(i*.37)+'s'}}/>)}
                <text x="250" y="70" textAnchor="middle" fill="#f4d28d" opacity=".85" fontSize="16" letterSpacing="10" fontFamily="var(--font-dm), sans-serif">2027</text>
              </svg>
            </figure>
          </div>
        </div>
      </header>

      <section className={styles.cinematicTransition} data-surnaturel-transition="r7f4" aria-labelledby="cinematic-heading">
        <div className={styles.wrap}>
          <div className={styles.cinematicInner}>
            <p className={styles.cinematicEyebrow}><span aria-hidden="true">◆</span> UNE NOUVELLE SAISON <span aria-hidden="true">◆</span></p>
            <h2 id="cinematic-heading" className={styles.cinematicTitle}>Avant de franchir 2027,<br/><span>rencontre Dieu.</span></h2>
            <div className={styles.cinematicRule} aria-hidden="true"/>
            <p className={styles.cinematicConcept}>Les 3 Jours du Surnaturel <span>· Édition 2026</span></p>
            <p className={styles.cinematicCopy}>Trois jours de jeûne, de consécration, de prière et de visitation divine.</p>
          </div>
        </div>
      </section>
      <section id="compte-a-rebours" className={styles.countSection} aria-labelledby="countdown-heading">
        <div className={styles.wrap}>
          <div className={styles.countIntro}>
            <div>
              <p className={styles.kicker}><span className={styles.dot} aria-hidden="true"/>Le rendez-vous approche</p>
              <h2 id="countdown-heading">Le seuil d’une nouvelle saison.</h2>
              <p className={styles.copy}>Début du jeûne · 28 décembre 2026 à 06h GMT</p>
              <div id="horaires-surnaturel-inline" className={styles.countSchedule} aria-label="Horaires quotidiens, heure d’Abidjan">
                <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg><span>Jeûne quotidien <strong>06h – 18h</strong></span></span>
                <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg><span>Direct chaque soir <strong>19h30 GMT</strong></span></span>
              </div>
            </div>
            <Countdown/>
          </div>
          <div className={styles.strip}>
            <span><b>01</b> · CONSÉCRATION</span>
            <span><b>02</b> · COMBAT SPIRITUEL</span>
            <span><b>03</b> · NOUVELLE SAISON</span>
          </div>
        </div>
      </section>
      <section className={styles.wrap+' '+styles.section}>
        <div className={styles.narrative+' '+styles.reveal}>
          <p className={styles.kicker}>Avant de franchir 2027</p>
          <h2>Dans quelques jours, 2026 sera derrière toi.</h2>
          <p className={styles.copy}>Tu as connu des victoires, des combats, des moments de joie et peut-être des saisons d’attente. Mais qu’en est-il de ce que tu portes encore ?</p>
          <ul className={styles.repeated}>
            <li>Les <strong>combats</strong> qui se répètent.</li>
            <li>Les <strong>décisions</strong> toujours reportées.</li>
            <li>Les <strong>blessures</strong> que tu n’as pas déposées.</li>
            <li>Les <strong>engagements</strong> spirituels que tu veux renouveler.</li>
          </ul>
          <p className={styles.emphasis}>Changer d’année ne suffit pas toujours à changer de saison.</p>
          <p className={styles.copy}>Avant de demander à Dieu de transformer les circonstances, prends le temps de lui ouvrir ton cœur.</p>
        </div>
      </section>
      <section className={styles.paper+' '+styles.section}>
        <div className={styles.wrap+' '+styles.split+' '+styles.reveal}>
          <div><p className={styles.kicker}>La révélation biblique</p><h2>À la rencontre du Dieu qui fait des prodiges.</h2><p className={styles.copy}>Avant la traversée du Jourdain, Josué demande au peuple de se sanctifier. Le franchissement s’accompagne d’une préparation spirituelle.</p><p className={styles.copy}>Ces trois jours sont une invitation à chercher Dieu, à lui confier tes projets et à renouveler ton engagement à sa suite.</p></div>
          <blockquote className={styles.glass+' '+styles.quote}>« Tu es le Dieu qui fait des prodiges; tu as manifesté parmi les peuples ta puissance. »<cite>Psaume 77:15</cite></blockquote>
        </div>
      </section>
      <section className={styles.bilan+' '+styles.section}>
        <div className={styles.wrap+' '+styles.split+' '+styles.reveal}>
          <div><p className={styles.kicker}>Ton bilan spirituel</p><h2>Avant d’entrer en 2027, fais le bilan de 2026.</h2><p className={styles.copy}>Prends un instant pour considérer ta marche avec Dieu, sans te comparer aux autres.</p><p className={styles.emphasis}>Qu’as-tu besoin de laisser derrière toi ?</p></div>
          <div className={styles.glass+' '+styles.checklist}><p><strong>01 · Ce qui a grandi.</strong><br/>Pour quoi puis-je rendre grâce à Dieu ?</p><p><strong>02 · Ce qui a besoin de changer.</strong><br/>Quelles habitudes dois-je revoir ?</p><p><strong>03 · Ce que je veux consacrer.</strong><br/>Quels projets et engagements vais-je confier à Dieu ?</p><p className={styles.note}>Garde tes réponses dans ton carnet personnel.</p></div>
        </div>
      </section>
      <section id="programme" className={styles.section + ' ' + styles.program}>
        <div className={styles.wrap}>
          <div className={styles.reveal}><p className={styles.kicker}>Le programme · 28 – 30 décembre</p><h2>Trois jours.<br/>Trois étapes spirituelles.</h2><p className={styles.copy}>Se consacrer. Croire. Accueillir une visitation divine. Trois soirées à la rencontre du Dieu des prodiges.</p></div>
          <div className={styles.cards}>
            {days.map(d => <article key={d.day} className={styles.glass+' '+styles.day+' '+styles.reveal}><span className={styles.dayNumber}>{d.day}</span><div><p className={styles.date}>{d.date} · 19h30 GMT</p><h3>{d.title}</h3><p className={styles.theme}>{d.theme}</p><p className={styles.dayCopy}>{d.description}</p><p className={styles.scripture}>{d.scripture}</p></div></article>)}
          </div>
        <div className={styles.programConversion} data-r8-program="true"><p>Prends ce rendez-vous avec Dieu.</p><a href="#inscription" className={styles.button} data-track="surnaturel_cta" data-track-label="programme">Je participe gratuitement ↗</a><small>100 % en ligne · Aucun compte à créer</small></div>
        </div>
      </section>
      <section className={styles.paper+' '+styles.section}>
        <div className={styles.wrap+' '+styles.split+' '+styles.reveal}>
          <div><p className={styles.kicker}>Ta décision</p><h2>Ne viens pas seulement écouter. Prends un engagement.</h2><p className={styles.copy}>Tu peux dès maintenant choisir les dispositions avec lesquelles tu souhaites vivre ces trois jours. Ce bilan est libre et personnel, il n’est pas une condition de participation.</p><a href="#inscription" className={styles.button} style={{marginTop:24}} data-track="surnaturel_cta" data-track-label="commitment">Je réserve ce temps avec Dieu ↗</a></div>
          <Commitments/>
        </div>
      </section>
      <section className={styles.wrap+' '+styles.section}>
        <div className={styles.inviteGrid}>
          <article className={styles.glass+' '+styles.inviteCard+' '+styles.reveal}>
            <div className={styles.invitePhoto}><Portrait src={portrait}/></div>
            <p className={styles.kicker}>Votre conférencier</p><h3>Révérend Doxa Salomon</h3><p className={styles.note}>Pasteur fondateur de La Chapelle Internationale des Élus du Royaume</p>
          </article>
          <div className={styles.reveal}>
            <p className={styles.kicker}>Invitation pastorale</p><h2>Je t’invite personnellement.</h2><p className={styles.copy}>Où que tu sois dans le monde, prends ce rendez-vous avec Dieu. Avant de franchir les portes de 2027, renouvelons ensemble notre consécration.</p>
            <div className={styles.mediaBox}>{hasVideo ? <video controls preload="none" playsInline src={video} aria-label="Invitation pastorale du Révérend Doxa Salomon"/> : <p>Invitation vidéo du Révérend Doxa Salomon — à venir.</p>}</div>
            <div className={styles.glass+' '+styles.prepare} style={{marginTop: 28}}><h3>Comment vivre ces trois jours ?</h3><ul><li>Prépare ta Bible et un carnet de prière.</li><li>Réserve un moment quotidien de méditation et de prière.</li><li>Retrouve-nous en ligne à 19h30 GMT chaque soir.</li></ul><p className={styles.note}>Adapte le jeûne à ton état de santé, reste hydraté et ne modifie pas un traitement médical sans avis professionnel. Tu peux participer aux rencontres sans jeûner.</p>{hasGuide ? <a className={styles.guideLink} href={guide} download>Télécharger le guide gratuit de consécration ↓</a> : <p className={styles.note}>Guide gratuit de consécration — à venir.</p>}</div>
          </div>
        </div>
      </section>
      <section className={styles.participationBand} data-surnaturel-participation="r7f3" aria-labelledby="participation-heading">
        <div className={styles.wrap}>
          <div className={styles.participationInner+' '+styles.reveal}>
            <h2 id="participation-heading" className={styles.participationHeading}>Un rendez-vous accessible à tous</h2>
            <dl className={styles.participationFacts}>
              <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z"/></svg><dt>Participation</dt><dd>Gratuit</dd></div>
              <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg><dt>100 % en ligne</dt><dd>3 soirées</dd></div>
              <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/></svg><dt>Objectif de participation</dt><dd>500 places</dd></div>
            </dl>
            <div className={styles.participationAccess}>
              <div className={styles.participationDevices} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 19h4"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="4" width="16" height="12" rx="1"/><path d="m4 16-2 4h20l-2-4"/></svg></div>
              <p>Tu suis depuis n’importe où, avec ton téléphone ou ton ordinateur.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="inscription" className={styles.section+' '+styles.reg}>
        <div className={styles.wrap+' '+styles.split}>
          <div><p className={styles.kicker}>Participation gratuite · 100 % en ligne</p><h2 className={styles.regHeadline}>Trois jours.<br/>Une consécration.<br/>Une nouvelle saison.</h2><p className={styles.copy}>28, 29 et 30 décembre 2026 · 19h30 GMT. Où que tu sois, prends ce rendez-vous avec Dieu.</p></div>
          <RegistrationForm enabled={campaignRegistrationEnabled(process.env)} localRecipe={campaignMode(process.env) === 'local'} hasGuide={hasGuide}/>
        </div>
      </section>
      <section className={styles.wrap+' '+styles.section}><div className={styles.faq}>
        <p className={styles.kicker}>Questions fréquentes</p><h2>Tout ce que tu dois savoir.</h2>
        {faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        <div className={styles.glass+' '+styles.next+' '+styles.reveal}><p className={styles.kicker}>Et après ?</p><h2>Et si ce n’était que le commencement ?</h2><p className={styles.copy}>Continue à grandir dans ta foi avec les parcours, la prière et la communauté de Citadelle.</p><div className={styles.actions}><a href="/" className={styles.button}>Découvrir Citadelle ↗</a></div></div>
      </div></section>
      <footer className={styles.footer}>La Chapelle Internationale des Élus du Royaume · Citadelle</footer>
    </main>
  )
}
