import { createClient } from '@supabase/supabase-js'

// Wartości PUBLICZNE (bezpieczne w kodzie frontendu):
// - URL projektu jest jawny,
// - klucz "publishable/anon" jest przeznaczony do przeglądarki.
// Hasła są hashowane i przechowywane po stronie Supabase (bcrypt) — nigdy tutaj.
// NIGDY nie wstawiaj klucza "service_role".
const SUPABASE_URL = 'https://ejtimrbcuvqokxxkqsjw.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_05XUFePu8cTXboJzSb86rw_WIvYbcEw'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true, // sesja trzymana w localStorage i automatycznie odświeżana
    autoRefreshToken: true,
  },
})
