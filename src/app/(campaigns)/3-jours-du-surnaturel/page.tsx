import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Les 3 Jours du Surnaturel',
  description: 'Du 28 au 30 décembre 2026, trois jours de jeûne, de prière et de consécration. En ligne, à 19h30 GMT, avec le Révérend Doxa Salomon.',
  alternates: { canonical: '/3-jours-du-surnaturel' },
  robots: { index: false, follow: false },
}

const days = [
  { date: '28 décembre', day: '01', title: 'Fermer les portes de l’ancienne saison', theme: 'Consécration et purification', scripture: 'Ésaïe 43:18-19 · Josué 3:5', description: 'Faire son bilan devant Dieu, pardonner et déposer les poids du passé.' },
  { date: '29 décembre', day: '02', title: 'Renverse les obstacles devant toi', theme: 'Combat spirituel et foi', scripture: 'Zacharie 4:6-7 · 2 Corinthiens 10:4-5', description: 'Renouveler sa foi et prier face à ce qui entrave notre marche avec Dieu.' },
  { date: '30 décembre', day: '03', title: 'Entre dans ta nouvelle saison', theme: 'Visitation et déclarations prophétiques', scripture: 'Apocalypse 3:8 · Josué 1:9', description: 'Consacrer 2027 à Dieu, lui présenter ses projets et renouveler son engagement.' },
]

const cta = 'inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#e5c58b] px-7 py-3 text-sm font-semibold text-[#15110b] transition-colors hover:bg-[#f4dfb2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c58b]'
const eyebrow = 'text-xs font-semibold uppercase tracking-[0.22em] text-[#e5c58b]'

export default function SurnaturelPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#14110e] text-[#faf6ee]">
      <header className="relative isolate overflow-hidden border-b border-[#8c7040]/30">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_30%,#805b2b_0%,#312319_35%,#14110e_72%)] opacity-70" />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5 sm:px-10">
          <a href="/" className="max-w-[240px] text-xs font-semibold uppercase tracking-widest text-[#e5c58b]">La Chapelle · Citadelle</a>
          <span className="text-xs text-[#e4d7c2]">100 % en ligne</span>
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <div>
            <p className={eyebrow}>28 · 29 · 30 décembre 2026</p>
            <h1 className="mt-5 font-serif text-5xl font-normal leading-[0.95] sm:text-7xl lg:text-8xl">Les 3 Jours du <span className="block text-[#e5c58b]">Surnaturel</span></h1>
            <p className="mt-7 text-2xl font-medium sm:text-3xl">Avant de franchir 2027, rencontre Dieu.</p>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#e4d7c2]">Trois jours de jeûne, de consécration, de prière et de visitation divine. Avec le Révérend Doxa Salomon.</p>
            <div className="mt-7 grid max-w-md grid-cols-2 gap-4 border-y border-[#8c7040]/40 py-5">
              <div><p className="text-xs uppercase tracking-wider text-[#e4d7c2]">Jeûne quotidien</p><p className="mt-1 text-2xl text-[#e5c58b]">06h – 18h</p></div>
              <div><p className="text-xs uppercase tracking-wider text-[#e4d7c2]">Direct chaque soir</p><p className="mt-1 text-2xl text-[#e5c58b]">19h30 GMT</p></div>
            </div>
            <a href="#inscription" className={cta + ' mt-8'}>Participer gratuitement</a>
            <p className="mt-3 text-xs text-[#e4d7c2]">Heure d’Abidjan · Sans frais de participation</p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 360 440" className="mx-auto hidden w-full max-w-sm lg:block">
            <defs><radialGradient id="halo"><stop stopColor="#fff2c8"/><stop offset="1" stopColor="#9a7135" stopOpacity="0"/></radialGradient><linearGradient id="door" x2="0" y2="1"><stop stopColor="#fff3d0"/><stop offset="1" stopColor="#bd8841"/></linearGradient></defs>
            <ellipse cx="180" cy="210" rx="175" ry="210" fill="url(#halo)" opacity=".45"/>
            {[0,1,2,3,4].map(n => <path key={n} d={`M${45+n*19} 365 V${155+n*14} A${135-n*19} ${112-n*11} 0 0 1 ${315-n*19} ${155+n*14} V365`} fill="none" stroke="#c5a36c" strokeWidth="1.5" opacity={.35+n*.12}/>)}
            <path d="M140 365 V220 A40 50 0 0 1 220 220 V365 Z" fill="url(#door)"/>
            <path d="M140 365 L42 430 H318 L220 365 Z" fill="#e5c58b" opacity=".2"/>
          </svg>
        </div>
      </header>
      <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-24">
        <p className={eyebrow}>Une invitation à la consécration</p>
        <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">Tu vas changer d’année. Mais qu’en est-il de ta vie spirituelle ?</h2>
        <p className="mt-6 leading-8 text-[#e4d7c2]">Une nouvelle année ne suffit pas toujours à ouvrir une nouvelle saison. Prends le temps de t’arrêter, d’examiner ta marche avec Dieu et de rechercher sa présence.</p>
        <blockquote className="my-8 border-y border-[#8c7040]/40 py-7 font-serif text-2xl italic text-[#e5c58b]">« Sanctifiez-vous, car demain l’Éternel fera des prodiges au milieu de vous. »<cite className="mt-3 block font-sans text-sm not-italic">Josué 3:5</cite></blockquote>
        <h3 className="font-serif text-2xl">Qu’as-tu besoin de laisser derrière toi ?</h3>
        <p className="mt-4 leading-7 text-[#e4d7c2]">Les poids du passé, les peurs, les habitudes qui t’éloignent de Dieu ? Consacre-lui trois jours avant de franchir 2027.</p>
      </section>
      <section id="programme" className="border-y border-[#8c7040]/30 bg-[#1c1712]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-10 sm:py-20">
          <p className={eyebrow}>Le programme</p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Trois jours. Trois orientations spirituelles.</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {days.map(d => <article key={d.day} className="flex flex-col border border-[#8c7040]/40 bg-[#14110e] p-6"><span className="font-serif text-5xl text-[#e5c58b]">{d.day}</span><p className="mt-4 text-xs uppercase tracking-wider text-[#e5c58b]">{d.date} · 19h30 GMT</p><h3 className="mt-3 font-serif text-2xl">{d.title}</h3><p className="mt-3 text-sm text-[#e5c58b]">{d.theme}</p><p className="mt-3 flex-1 leading-7 text-[#e4d7c2]">{d.description}</p><p className="mt-5 text-xs text-[#e4d7c2]">{d.scripture}</p></article>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <p className={eyebrow}>Invitation pastorale</p>
        <h2 className="mt-4 font-serif text-4xl">Je t’invite personnellement.</h2>
        <p className="mt-5 leading-8 text-[#e4d7c2]">Où que tu sois dans le monde, prends ce rendez-vous avec Dieu. Avant de franchir les portes de 2027, renouvelons ensemble notre consécration.</p>
        <p className="mt-4 text-[#e5c58b]">Révérend Doxa Salomon</p>
        <h2 className="mt-12 font-serif text-3xl">Comment vivre ces trois jours ?</h2>
        <ul className="mt-5 space-y-3 text-[#e4d7c2]"><li>Prépare ta Bible et un carnet de prière.</li><li>Réserve un moment quotidien de méditation et de prière.</li><li>Retrouve-nous en ligne à 19h30 GMT chaque soir.</li></ul>
        <p className="mt-5 text-sm leading-6 text-[#e4d7c2]">Adapte le jeûne à ton état de santé, reste hydraté et ne modifie pas un traitement médical sans avis professionnel. Tu peux participer aux rencontres sans jeûner.</p>
      </section>
      <section id="inscription" className="scroll-mt-8 border-y border-[#8c7040]/40 bg-[#211911] px-5 py-16 text-center">
        <div className="mx-auto max-w-xl">
          <p className={eyebrow}>Participation gratuite</p><h2 className="mt-4 font-serif text-4xl">Réserve ce temps avec Dieu.</h2>
          <p className="mt-5 leading-7 text-[#e4d7c2]">Les inscriptions ne sont pas encore ouvertes. Cette page est une prévisualisation de la campagne ; aucune donnée personnelle n’est collectée ici.</p>
          <p className="mt-4 text-sm text-[#e4d7c2]">28, 29 et 30 décembre · 19h30 GMT</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="font-serif text-3xl">Tout ce que tu dois savoir.</h2>
        {[
          ['La participation est-elle payante ?', 'Non, la participation est entièrement gratuite.'],
          ['Puis-je participer depuis un autre pays ?', 'Oui. Les trois rencontres sont exclusivement en ligne.'],
          ['Le jeûne est-il obligatoire ?', 'Non. Tu peux participer aux rencontres sans jeûner.'],
          ['Comment accéder aux directs ?', 'Les informations d’accès seront communiquées après ouverture des inscriptions.'],
        ].map(([q,a]) => <details key={q} className="border-b border-[#8c7040]/40 py-5"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-3 leading-7 text-[#e4d7c2]">{a}</p></details>)}
        <h2 className="mt-12 font-serif text-3xl">Et si ce n’était que le commencement ?</h2><p className="mt-4 leading-7 text-[#e4d7c2]">Continue à grandir dans ta foi avec les parcours, la prière et la communauté de Citadelle.</p><a href="/" className={cta + ' mt-6'}>Découvrir Citadelle</a>
      </section>
      <footer className="border-t border-[#8c7040]/30 px-5 py-8 text-center text-xs text-[#e4d7c2]">La Chapelle Internationale des Élus du Royaume · Citadelle</footer>
    </main>
  )
}
