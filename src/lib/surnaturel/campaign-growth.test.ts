import { describe, it, expect } from 'vitest'
import { campaignLink, CHANNELS, CONTENTS, validCount } from './campaign-growth'
describe('Surnaturel R6 acquisition', () => {
  it('produces all tagged links on the correct public origin', () => {
    for (const c of CHANNELS) for (const content of CONTENTS) {
      const u = new URL(campaignLink('public', c.id, content))
      expect(u.origin).toBe('https://citadelle.chapelleduroyaume.org')
      expect(u.pathname).toBe('/3-jours-du-surnaturel')
      expect(u.searchParams.get('utm_source')).toBe(c.id)
      expect(u.searchParams.get('utm_medium')).toBe(c.medium)
      expect(u.searchParams.get('utm_campaign')).toBe('surnaturel-2026')
      expect(u.searchParams.get('utm_content')).toBe(content)
    }
  })
  it('uses the isolated local origin for tests', () => expect(new URL(campaignLink('local','facebook','annonce')).origin).toBe('http://127.0.0.1:3037'))
  it('rejects arbitrary content and personal data', () => expect(() => campaignLink('public','facebook','test@example.com')).toThrow())
  it('rejects arbitrary channels', () => expect(() => campaignLink('public','https://example.com','annonce')).toThrow())
  it('distinguishes unavailable from actual zero', () => {expect(validCount(0)).toBe(true);expect(validCount(null)).toBe(false);expect(validCount(undefined)).toBe(false);expect(validCount(-1)).toBe(false);expect(validCount(1.5)).toBe(false);expect(validCount(NaN)).toBe(false)})
})
