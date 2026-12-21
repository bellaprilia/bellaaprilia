import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { hasSupabase } from "./supabase/env";
import { serverClient } from "./supabase/server";

export type AdminStatus = "no-supabase" | "not-admin" | "ok";

/**
 * Memastikan yang membuka dashboard adalah admin.
 * - getClaims() memeriksa token login langsung di server (tanpa bolak-balik ke server Auth),
 * - cache() membuat pemeriksaan ini hanya dijalankan sekali per permintaan,
 *   walaupun dipanggil dari layout dan halaman sekaligus.
 */
export const getAdmin = cache(async () => {
  if (!hasSupabase) return { status: "no-supabase" as AdminStatus, supabase: null, email: null };
  const supabase = await serverClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) redirect("/admin/login");
  const { data: isAdmin } = await supabase.rpc("is_admin");
  return {
    status: (isAdmin ? "ok" : "not-admin") as AdminStatus,
    supabase,
    email: (claims.email as string | undefined) ?? null,
  };
});

/** Untuk server action: lempar error bila bukan admin. */
export async function assertAdmin() {
  const admin = await getAdmin();
  if (admin.status !== "ok" || !admin.supabase) throw new Error("Akses ditolak.");
  return admin.supabase;
}
