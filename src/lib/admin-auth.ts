import "server-only";
import { redirect } from "next/navigation";
import { hasSupabase } from "./supabase/env";
import { serverClient } from "./supabase/server";

export type AdminStatus = "no-supabase" | "not-admin" | "ok";

/** Memastikan yang membuka dashboard adalah admin. */
export async function getAdmin() {
  if (!hasSupabase) return { status: "no-supabase" as const, supabase: null, email: null };
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: isAdmin } = await supabase.rpc("is_admin");
  return { status: (isAdmin ? "ok" : "not-admin") as AdminStatus, supabase, email: user.email ?? null };
}

/** Untuk server action: lempar error bila bukan admin. */
export async function assertAdmin() {
  const admin = await getAdmin();
  if (admin.status !== "ok" || !admin.supabase) throw new Error("Akses ditolak.");
  return admin.supabase;
}
