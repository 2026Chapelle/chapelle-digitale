import { describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({ set: vi.fn(), getAll: vi.fn(() => []), create: vi.fn() }))
vi.mock('next/headers', () => ({ cookies: async () => ({ set: mocks.set, getAll: mocks.getAll }) }))
vi.mock('@supabase/ssr', () => ({ createServerClient: mocks.create }))

import { createRouteClient, createServerClient } from '@/lib/supabase-server'

describe('Supabase cookie writes', () => {
  it('propagates write failures in route handlers so logout or refresh cannot silently succeed', async () => {
    mocks.set.mockImplementation(() => { throw new Error('cookie write failed') })
    mocks.create.mockImplementation((_url, _key, options) => options.cookies.setAll([{ name: 'sb-token', value: '', options: { maxAge: 0 } }]))
    await expect(createRouteClient()).rejects.toThrow('cookie write failed')
  })

  it('allows read-only server components to continue when the cookie store is immutable', async () => {
    mocks.set.mockImplementation(() => { throw new Error('read-only cookie store') })
    await expect(createServerClient()).resolves.toBeUndefined()
  })
})
