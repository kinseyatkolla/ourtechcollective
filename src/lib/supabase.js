import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const SUPABASE_KEY_ERROR =
  'Use the anon public key in .env — not the secret/service role key. In Supabase: Project Settings → API → anon public.'

function isSecretKey(key) {
  if (!key || key.includes('your-anon')) return false
  return (
    key.startsWith('sb_secret_') ||
    key.includes('service_role') ||
    key.includes('secret')
  )
}

export const supabaseKeyInvalid = isSecretKey(anonKey)
export const supabaseConfigured =
  Boolean(url && anonKey) && !supabaseKeyInvalid

export const supabase = supabaseConfigured
  ? createClient(url, anonKey)
  : null
