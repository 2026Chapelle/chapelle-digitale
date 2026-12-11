import { describe,it,expect } from 'vitest'
import { parsePage,todayUtc,participant,countrySummary,csvCell,participantsCsv } from './campaign-control'
const sample = participant({id:'id',telephone:'+2250102030405',payload:{nom_complet:'Test',pays:'CI',consent_programme:true,secret:'hidden'},created_at:'2026-12-11T12:00:00Z'})
describe('Campaign Control R4',()=>{
 it('defaults to page one',()=>expect(parsePage(null)).toBe(1))
 it('bounds pagination',()=>{for(const bad of ['0','-1','1.5','10001','abc','1e2',''])expect(parsePage(bad)).toBeNull();expect(parsePage('10000')).toBe(10000)})
 it('uses midnight UTC',()=>expect(todayUtc(new Date('2026-12-11T19:00:00Z'))).toBe('2026-12-11T00:00:00.000Z'))
 it('only maps required fields',()=>{expect(sample).toEqual({id:'id',name:'Test',phone:'+2250102030405',country:'CI',createdAt:'2026-12-11T12:00:00Z',consent:true});expect(sample).not.toHaveProperty('secret')})
 it('does not invent consent',()=>expect(participant({id:'x',telephone:null,payload:null,created_at:null}).consent).toBe(false))
 it('groups countries on loaded page',()=>expect(countrySummary([sample,{...sample,country:'ci'},{...sample,country:'France'}])).toEqual([{name:'CI',count:2},{name:'France',count:1}]))
 it('escapes quotes and formula prefixes',()=>{expect(csvCell('a"b')).toBe('"a""b"');expect(csvCell('=1+1')).toBe('"\'=1+1"');expect(csvCell('+225')).toBe('"\'+225"');expect(csvCell(' @x')).toBe('"\' @x"')})
 it('exports only expected columns',()=>{const csv=participantsCsv([sample]);expect(csv).toContain('WhatsApp');expect(csv).toContain("'+225");expect(csv).not.toContain('hidden')})
})
