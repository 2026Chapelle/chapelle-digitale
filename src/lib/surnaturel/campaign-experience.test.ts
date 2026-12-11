import {describe,it,expect} from 'vitest'
import {evenings,drafts,initialPlan,readPlan,youtubeLink} from './campaign-experience'
describe('Surnaturel R5',()=>{
 it('keeps three evenings',()=>expect(evenings.map(x=>x.date)).toEqual(['2026-12-28','2026-12-29','2026-12-30']))
 it('prepares six messages',()=>expect(drafts).toHaveLength(6))
 it('does not invent live links',()=>expect(initialPlan().links.every(x=>!x.live&&!x.replay)).toBe(true))
 it('normalizes YouTube',()=>expect(youtubeLink('https://youtu.be/abcdefghijk?si=example')).toBe('https://www.youtube.com/watch?v=abcdefghijk'))
 it('normalizes live links',()=>expect(youtubeLink('https://www.youtube.com/live/abcdefghijk')).toBe('https://www.youtube.com/watch?v=abcdefghijk'))
 it('refuses unsafe links',()=>['http://youtube.com/watch?v=abcdefghijk','https://youtube.com.evil.test/watch?v=abcdefghijk','javascript:alert(1)','https://a@youtube.com/watch?v=abcdefghijk','https://youtube.com/watch?v=short','https://youtube.com:9999/watch?v=abcdefghijk'].forEach(v=>expect(youtubeLink(v)).toBeNull()))
 it('recovers malformed drafts',()=>expect(readPlan('bad')).toEqual(initialPlan()))
 it('restores known fields only',()=>{const p=readPlan(JSON.stringify({messages:{confirmation:'Test',unknown:'ignored'},links:[{live:'https://youtu.be/abcdefghijk'}],secret:'ignored'}));expect(p.messages.confirmation).toBe('Test');expect(p.messages.unknown).toBeUndefined();expect(p.links[0].live).toBe('https://youtu.be/abcdefghijk');expect(p.links[1].live).toBe('')})
})
