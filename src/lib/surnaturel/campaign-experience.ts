export const evenings = [
  {day:1,date:'2026-12-28',title:'Fermer les portes de l’ancienne saison'},
  {day:2,date:'2026-12-29',title:'Renverse les obstacles devant toi'},
  {day:3,date:'2026-12-30',title:'Entre dans ta nouvelle saison'},
] as const
export const drafts = [
  {id:'confirmation',when:'Après inscription',title:'Confirmation',body:'Shalom ! Ton inscription aux 3 Jours du Surnaturel est prise en compte. Réserve les 28, 29 et 30 décembre 2026. Jeûne de 06h à 18h et rendez-vous en ligne à 19h30 GMT chaque soir. Que le Seigneur te bénisse !'},
  {id:'eve',when:'27 décembre',title:'Rappel J-1',body:'Shalom ! Demain commencent les 3 Jours du Surnaturel. Prépare ton cœur, ta Bible et ton carnet. Rendez-vous à 19h30 GMT. Avant de franchir 2027, rencontre Dieu.'},
  ...evenings.map(e=>({id:`day${e.day}`,when:`${28+e.day-1} décembre`,title:`Rappel J${e.day}`,body:`Shalom ! Ce soir à 19h30 GMT, retrouvons-nous pour les 3 Jours du Surnaturel : ${e.title}. Prépare ton cœur et invite un proche à vivre ce temps avec nous.`})),
  {id:'thanks',when:'31 décembre',title:'Remerciements',body:'Merci d’avoir vécu ces trois jours avec nous. Ce n’est que le commencement ! Poursuis ta marche avec Dieu, découvre les enseignements et les parcours de Citadelle, et reste en communion fraternelle.'},
]
export type EveningLinks = {live:string; replay:string}
export type Plan = {messages:Record<string,string>; links:EveningLinks[]}
export function initialPlan():Plan {
  const messages:Record<string,string>={}
  drafts.forEach(d=>{messages[d.id]=d.body})
  return {messages,links:evenings.map(()=>({live:'',replay:''}))}
}
// Only explicit YouTube video/watch/live links; no credentials or extra query data.
export function youtubeLink(input:string):string|null {
  try {
    const u=new URL(input.trim()); if(u.protocol!=='https:'||u.username||u.password||u.port)return null
    const host=u.hostname.toLowerCase(); let id=''
    if(host==='youtu.be'){id=u.pathname.slice(1)}
    else if(host==='www.youtube.com'||host==='youtube.com'||host==='m.youtube.com'){
      if(u.pathname==='/watch')id=u.searchParams.get('v')||''
      else {const m=/^\/live\/([\w-]{11})\/?$/.exec(u.pathname);id=m?m[1]:''}
    }
    return /^[\w-]{11}$/.test(id)?`https://www.youtube.com/watch?v=${id}`:null
  }catch{return null}
}
export function readPlan(raw:string|null):Plan {
  const result=initialPlan(); if(!raw)return result
  try{const p=JSON.parse(raw)
    drafts.forEach(d=>{const value=p?.messages?.[d.id];if(typeof value==='string'&&value.length<=3000)result.messages[d.id]=value})
    if(Array.isArray(p?.links)) evenings.forEach((_,i)=>{(['live','replay'] as const).forEach(k=>{const value=p.links[i]?.[k];if(typeof value==='string'&&value.length<=500)result.links[i][k]=value})})
  }catch{/* Invalid local draft: retain default. */}
  return result
}
