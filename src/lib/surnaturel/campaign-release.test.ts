import { describe, expect, it } from 'vitest'
import { campaignMode, campaignRegistrationEnabled, campaignRegistrationOriginAllowed, campaignAdminScope } from './campaign-release'
const local = {NODE_ENV:'development', CITADELLE_SURNATUREL_LOCAL_REGISTRATION:'1', NEXT_PUBLIC_SUPABASE_URL:'http://127.0.0.1:55321', NEXT_PUBLIC_SUPABASE_ANON_KEY:'test-anon', SUPABASE_SERVICE_ROLE_KEY:'test-service'}
const prod = {NODE_ENV:'production', NEXT_PUBLIC_APP_URL:'https://citadelle.chapelleduroyaume.org', NEXT_PUBLIC_SUPABASE_URL:'https://example.supabase.co', CITADELLE_SURNATUREL_EXPECTED_DB_ORIGIN:'https://example.supabase.co', NEXT_PUBLIC_SUPABASE_ANON_KEY:'test-anon', SUPABASE_SERVICE_ROLE_KEY:'test-service'}
const host = 'citadelle.chapelleduroyaume.org', origin = 'https://' + host
const opened = {...prod,CITADELLE_SURNATUREL_PRODUCTION_REGISTRATION:'1'}
const admin = {...prod,CITADELLE_SURNATUREL_PRODUCTION_ADMIN:'1'}
describe('Surnaturel release gates',()=>{
 it('preserves local lab',()=>{expect(campaignMode(local)).toBe('local');expect(campaignRegistrationEnabled(local)).toBe(true);expect(campaignAdminScope(local,'127.0.0.1:3037')).toBe('local')})
 it('refuses other local databases',()=>expect(campaignMode({...local,NEXT_PUBLIC_SUPABASE_URL:'http://127.0.0.1:54321'})).toBeNull())
 it('refuses remote development',()=>expect(campaignMode({...local,NEXT_PUBLIC_SUPABASE_URL:'https://example.supabase.co'})).toBeNull())
 it('refuses demo',()=>expect(campaignMode({...opened,NEXT_PUBLIC_CITADELLE_DEMO_MODE:'1'})).toBeNull())
 it('refuses missing and placeholder secrets',()=>{expect(campaignMode({...opened,SUPABASE_SERVICE_ROLE_KEY:''})).toBeNull();expect(campaignMode({...opened,NEXT_PUBLIC_SUPABASE_ANON_KEY:'placeholder'})).toBeNull()})
 it('production is closed by default',()=>{expect(campaignMode(prod)).toBe('production');expect(campaignRegistrationEnabled(prod)).toBe(false);expect(campaignAdminScope(prod,host)).toBeNull()})
 it('opens registration only with explicit flag',()=>{expect(campaignRegistrationEnabled(opened)).toBe(true);expect(campaignAdminScope(opened,host)).toBeNull()})
 it('admin flag alone does not open registration',()=>{expect(campaignAdminScope(admin,host)).toBe('production');expect(campaignRegistrationEnabled(admin)).toBe(false)})
 it('rejects mismatched database origin',()=>expect(campaignMode({...opened,CITADELLE_SURNATUREL_EXPECTED_DB_ORIGIN:'https://other.supabase.co'})).toBeNull())
 it('rejects lookalike domain and noncanonical app',()=>{expect(campaignMode({...opened,NEXT_PUBLIC_SUPABASE_URL:'https://example.supabase.co.evil.test'})).toBeNull();expect(campaignMode({...opened,NEXT_PUBLIC_APP_URL:'https://other.test'})).toBeNull()})
 it('rejects local flag in production',()=>expect(campaignMode({...opened,CITADELLE_SURNATUREL_LOCAL_REGISTRATION:'1'})).toBeNull())
 it('requires canonical production host and origin',()=>{expect(campaignRegistrationOriginAllowed(opened,host,origin)).toBe(true);expect(campaignRegistrationOriginAllowed(opened,host,null)).toBe(false);expect(campaignRegistrationOriginAllowed(opened,host,'https://other.test')).toBe(false);expect(campaignRegistrationOriginAllowed(opened,'other.test',origin)).toBe(false)})
 it('rejects foreign admin host',()=>expect(campaignAdminScope(admin,'other.test')).toBeNull())
 it('preserves local HTTP origin rules',()=>{expect(campaignRegistrationOriginAllowed(local,'127.0.0.1:3037',null)).toBe(true);expect(campaignRegistrationOriginAllowed(local,'127.0.0.1:3037','http://localhost:3037')).toBe(true);expect(campaignRegistrationOriginAllowed(local,'127.0.0.1:3037','https://other.test')).toBe(false)})
})
