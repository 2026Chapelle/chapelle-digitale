import type { Metadata } from 'next'
import Image from 'next/image'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import styles from './surnaturel.module.css'
import { Countdown, Commitments } from './CampaignInteractions'

export const metadata: Metadata = {
  title: 'Les 3 Jours du Surnaturel',
  description: 'Du 28 au 30 décembre 2026, trois jours de jeûne, de prière et de consécration. En ligne, à 19h30 GMT, avec le Révérend Doxa Salomon.',
  alternates: { canonical: '/3-jours-du-surnaturel' },
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'

const days = [
  { date: '28 décembre', day: '01', title: 'Fermer les portes de l’ancienne saison', theme: 'Consécration et purification', scripture: 'Ésaïe 43:18-19 · Josué 3:5', description: 'Faire son bilan devant Dieu, pardonner et déposer les poids du passé.' },
  { date: '29 décembre', day: '02', title: 'Renverse les obstacles devant toi', theme: 'Combat spirituel et foi', scripture: 'Zacharie 4:6-7 · 2 Corinthiens 10:4-5', description: 'Renouveler sa foi et prier face à ce qui entrave notre marche avec Dieu.' },
  { date: '30 décembre', day: '03', title: 'Entre dans ta nouvelle saison', theme: 'Visitation et déclarations prophétiques', scripture: 'Apocalypse 3:8 · Josué 1:9', description: 'Consacrer 2027 à Dieu, lui présenter ses projets et renouveler son engagement.' },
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
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.aurora} aria-hidden="true" />
        <div className={styles.wrap}>
          <nav className={styles.nav} aria-label="Navigation de campagne">
            <a href="/" className={styles.brand}><span className={styles.mark} aria-hidden="true">C</span><span>La Chapelle<br/>Citadelle</span></a>
            <a href="#programme" className={styles.navLink}>Le programme ↓</a>
          </nav>
          <div className={styles.grid}>
            <div className={styles.enter}>
              <p className={styles.kicker}><span className={styles.dot} aria-hidden="true"/>28 · 29 · 30 décembre 2026</p>
              <h1 className={styles.headline}>Les 3 Jours du <span>Surnaturel</span></h1>
              <p className={styles.lead}>Avant de franchir 2027,<br/>rencontre Dieu.</p>
              <p className={styles.description}>Trois jours de jeûne, de consécration, de prière et de visitation divine.</p>
              <p className={styles.speakerLine}>Avec le <strong>Révérend Doxa Salomon</strong></p>
              <div className={styles.glass + ' ' + styles.times}>
                <div><small>Jeûne quotidien</small><strong>06h – 18h</strong></div>
                <div><small>Direct chaque soir</small><strong>19h30 GMT</strong></div>
              </div>
              <div className={styles.actions}><a href="#inscription" className={styles.button}>Participer gratuitement <span aria-hidden="true">↗</span></a><a href="#programme" className={styles.secondary}>Découvrir les 3 jours</a></div>
              <p className={styles.note}>100 % en ligne · Heure d’Abidjan · Participation gratuite</p><p className={styles.countLabel}>Début du jeûne · 28 décembre à 06h GMT</p><Countdown/>
            </div>
            <figure className={styles.visual}>
              <div className={styles.portraitFrame}><div className={styles.rings} aria-hidden="true"/><Portrait src={portrait} priority /></div>
              <figcaption className={styles.glass + ' ' + styles.speakerCard}><p>Votre conférencier</p><h2>Révérend Doxa Salomon</h2><small>Pasteur fondateur · La Chapelle</small></figcaption>
            </figure>
          </div>
          <div className={styles.strip}><span>01 · CONSÉCRATION</span><span>02 · COMBAT SPIRITUEL</span><span>03 · NOUVELLE SAISON</span></div>
        </div>
      </header>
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
          <div><p className={styles.kicker}>La révélation biblique</p><h2>La consécration précède le surnaturel.</h2><p className={styles.copy}>Avant la traversée du Jourdain, Josué demande au peuple de se sanctifier. Le franchissement s’accompagne d’une préparation spirituelle.</p><p className={styles.copy}>Ces trois jours sont une invitation à chercher Dieu, à lui confier tes projets et à renouveler ton engagement à sa suite.</p></div>
          <blockquote className={styles.glass+' '+styles.quote}>« Sanctifiez-vous, car demain l’Éternel fera des prodiges au milieu de vous. »<cite>Josué 3:5</cite></blockquote>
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
          <div className={styles.reveal}><p className={styles.kicker}>Le programme · 28 – 30 décembre</p><h2>Trois jours.<br/>Trois étapes spirituelles.</h2><p className={styles.copy}>Fermer. Renverser. Entrer. Un parcours de prière et de consécration.</p></div>
          <div className={styles.cards}>
            {days.map(d => <article key={d.day} className={styles.glass+' '+styles.day+' '+styles.reveal}><span className={styles.dayNumber}>{d.day}</span><div><p className={styles.date}>{d.date} · 19h30 GMT</p><h3>{d.title}</h3><p className={styles.theme}>{d.theme}</p><p className={styles.dayCopy}>{d.description}</p><p className={styles.scripture}>{d.scripture}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className={styles.paper+' '+styles.section}>
        <div className={styles.wrap+' '+styles.split+' '+styles.reveal}>
          <div><p className={styles.kicker}>Ta décision</p><h2>Ne viens pas seulement écouter. Prends un engagement.</h2><p className={styles.copy}>Tu peux dès maintenant choisir les dispositions avec lesquelles tu souhaites vivre ces trois jours. Ce bilan est libre et personnel, il n’est pas une condition de participation.</p><a href="#inscription" className={styles.button} style={{marginTop:24}}>Je réserve ce temps avec Dieu ↗</a></div>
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
      <section id="inscription" className={styles.section+' '+styles.reg}>
        <div className={styles.wrap+' '+styles.split}>
          <div><p className={styles.kicker}>Participation gratuite · 100 % en ligne</p><h2 className={styles.regHeadline}>Trois jours.<br/>Une consécration.<br/>Une nouvelle saison.</h2><p className={styles.copy}>28, 29 et 30 décembre 2026 · 19h30 GMT. Où que tu sois, prends ce rendez-vous avec Dieu.</p></div>
          <div className={styles.regForm}>
            <h3>Je confirme ma participation.</h3>
            <fieldset disabled aria-label="Aperçu du futur formulaire">
              <label htmlFor="campaign-name">Nom et prénom</label><input id="campaign-name" placeholder="Ton nom complet"/>
              <label htmlFor="campaign-phone">Numéro WhatsApp</label><input id="campaign-phone" type="tel" placeholder="+225 …"/>
              <label htmlFor="campaign-country">Pays de résidence</label><input id="campaign-country" placeholder="Ton pays"/>
              <label className={styles.consent}><input type="checkbox"/>J’accepte de recevoir les informations relatives au programme.</label>
              <button type="button">Inscriptions bientôt ouvertes</button>
            </fieldset>
            <p className={styles.status}>Aperçu du formulaire. Aucune inscription ni donnée personnelle n’est collectée pour le moment.</p>
          </div>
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
