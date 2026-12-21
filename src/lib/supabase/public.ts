import { createClient } from "@supabase/supabase-js";
import { hasSupabase, supabaseKey, supabaseUrl } from "./env";

/** Klien tanpa login, untuk membaca konten publik. */
export function publicClient() {
  if (!hasSupabase) return null;
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
