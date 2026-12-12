'use client'
/**
 * Client Supabase navigateur basé sur les cookies (@supabase/ssr).
 *
 * Contrairement au client localStorage de lib/supabase.ts, celui-ci écrit la
 * session dans des cookies lisibles côté serveur (Server Components / middleware).
 * C'est lui qu'il faut utiliser pour TOUTE opération d'authentification réelle.
 *
 * Renvoie `null` en mode démo (aucune variable Supabase) pour éviter de lancer
 * une erreur au montage.
 */
import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'
import { IS_DEMO_MODE } from '@/lib/supabase'

type BrowserClient = SupabaseClient

let _client: BrowserClient | null = null

/** Singleton du client navigateur cookie-based, ou null en mode démo. */
export function getBrowserClient(): BrowserClient | null {
  if (IS_DEMO_MODE) return null
  if (!_client) _client = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  return _client
}

/** Auth membre et requêtes RLS partagent exactement le singleton cookie navigateur. */
export function getMemberClient(): BrowserClient {
  return getBrowserClient() as BrowserClient
}
