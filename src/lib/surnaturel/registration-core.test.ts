import { describe, expect, it, vi } from 'vitest'
import { localRegistrationEnabled, register, validateRegistration } from './registration-core'
const valid={name:'Test Local',phone:'+225 01 00 00 00 00',country:'CI',consent:true}
const env={NODE_ENV:'development',CITADELLE_SURNATUREL_LOCAL_REGISTRATION:'1',NEXT_PUBLIC_SUPABASE_URL:'http://127.0.0.1:54321',NEXT_PUBLIC_SUPABASE_ANON_KEY:'test',SUPABASE_SERVICE_ROLE_KEY:'test'}
describe('Surnaturel R3',()=>{
 it('normalizes international phone',()=>expect(validateRegistration(valid)?.phone).toBe('+2250100000000'))
 it('rejects no consent',()=>expect(validateRegistration({...valid,consent:false})).toBeNull())
 it('rejects non-international phone',()=>expect(validateRegistration({...valid,phone:'0100000000'})).toBeNull())
 it('rejects malformed body and oversized name',()=>{expect(validateRegistration(null)).toBeNull();expect(validateRegistration({...valid,name:'x'.repeat(101)})).toBeNull()})
 it('does not persist invalid input',async()=>{const p=vi.fn(async()=>true);expect((await register({...valid,consent:false},p)).status).toBe(422);expect(p).not.toHaveBeenCalled()})
 it('confirms only true persistence result',async()=>expect((await register(valid,async()=>true)).ok).toBe(true))
 it('refuses storage false',async()=>expect((await register(valid,async()=>false)).status).toBe(503))
 it('refuses storage exception',async()=>expect((await register(valid,async()=>{throw Error('private error')})).ok).toBe(false))
 it('opens only explicit local dev',()=>expect(localRegistrationEnabled(env)).toBe(true))
 it('rejects remote and production even with flag',()=>{expect(localRegistrationEnabled({...env,NEXT_PUBLIC_SUPABASE_URL:'https://example.supabase.co'})).toBe(false);expect(localRegistrationEnabled({...env,NODE_ENV:'production'})).toBe(false)})
 it('rejects missing flag, key and demo',()=>{expect(localRegistrationEnabled({...env,CITADELLE_SURNATUREL_LOCAL_REGISTRATION:'0'})).toBe(false);expect(localRegistrationEnabled({...env,SUPABASE_SERVICE_ROLE_KEY:''})).toBe(false);expect(localRegistrationEnabled({...env,NEXT_PUBLIC_CITADELLE_DEMO_MODE:'1'})).toBe(false)})
})
