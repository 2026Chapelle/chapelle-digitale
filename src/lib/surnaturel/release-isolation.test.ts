import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
const read = (p: string) => readFileSync(resolve(process.cwd(), p), 'utf8')
describe('Surnaturel release isolation wiring', () => {
  it('rejects the reserved campaign before generic lead persistence', () => {
    const src = read('src/app/api/tunnel/lead/route.ts')
    const guard = src.indexOf("body.source.trim().toLowerCase() === 'campaign:surnaturel-2026'")
    const persist = src.indexOf('const r = await persistLead(')
    expect(guard).toBeGreaterThan(-1)
    expect(persist).toBeGreaterThan(guard)
    expect(src.slice(guard, persist)).toContain("code: 'reserved_campaign'")
  })
  it('excludes campaign contacts from both legacy readers', () => {
    const src = read('src/lib/chapelle/admin-live.ts')
    const filter = ".neq('form_slug', 'campaign:surnaturel-2026')"
    expect(src.split(filter).length - 1).toBe(2)
    for (const selection of [".select('form_slug, payload, email, created_at')", ".select('id, form_slug, payload, email, telephone, source, traite, created_at')"]) {
      expect(src.indexOf(selection)).toBeGreaterThan(-1)
      expect(src.slice(src.indexOf(selection), src.indexOf(selection) + 220)).toContain(filter)
    }
  })
})