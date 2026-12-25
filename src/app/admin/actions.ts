"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCollection } from "@/lib/admin-config";
import { assertAdmin } from "@/lib/admin-auth";
import { slugify } from "@/lib/format";
import { hasSupabase } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

export type FormState = { ok: boolean; message: string } | null;

// ---------- Login / logout ----------
export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!hasSupabase) return { ok: false, message: "Supabase belum dihubungkan. Isi file .env.local dulu." };
  const supabase = await serverClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  });
  if (error) return { ok: false, message: "Email atau kata sandi salah." };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await serverClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------- Konten ----------
function refreshSite() {
  revalidatePath("/", "layout");
}

export async function saveItem(collectionKey: string, id: string | null, _prev: FormState, formData: FormData): Promise<FormState> {
  const col = getCollection(collectionKey);
  if (!col) return { ok: false, message: "Jenis konten tidak dikenal." };
  const supabase = await assertAdmin();

  const row: Record<string, unknown> = {};
  for (const f of col.fields) {
    const raw = formData.get(f.name);
    if (f.type === "boolean") {
      row[f.name] = raw === "on";
      continue;
    }
    const value = typeof raw === "string" ? raw.trim() : "";
    if (f.required && !value) return { ok: false, message: `${f.label} wajib diisi.` };
    if (f.type === "number") row[f.name] = value ? Number(value) : 0;
    else if (f.type === "rating") row[f.name] = value ? Math.min(10, Math.max(1, Number(value))) : null;
    else if (f.type === "datetime") row[f.name] = value ? new Date(value).toISOString() : new Date().toISOString();
    else row[f.name] = value || null;
  }
  if (col.fields.some((f) => f.type === "slug")) {
    row.slug = slugify(String(row.slug || row[col.titleField] || "")) || `item-${Date.now()}`;
  }

  const query = id
    ? supabase.from(col.table).update(row).eq("id", id).select("id").single()
    : supabase.from(col.table).insert(row).select("id").single();
  const { data, error } = await query;
  if (error) {
    if (error.code === "23505") return { ok: false, message: "Alamat (slug) sudah dipakai. Ganti dengan yang lain." };
    return { ok: false, message: `Gagal menyimpan: ${error.message}` };
  }
  refreshSite();
  if (!id) redirect(`/admin/${col.key}/${data.id}?tersimpan=1`);
  return { ok: true, message: "Perubahan tersimpan." };
}

export async function deleteItem(collectionKey: string, id: string) {
  const col = getCollection(collectionKey);
  if (!col) return;
  const supabase = await assertAdmin();
  await supabase.from(col.table).delete().eq("id", id);
  refreshSite();
  redirect(`/admin/${col.key}`);
}

export async function togglePublished(collectionKey: string, id: string, value: boolean) {
  const col = getCollection(collectionKey);
  if (!col) return;
  const supabase = await assertAdmin();
  await supabase.from(col.table).update({ published: value }).eq("id", id);
  refreshSite();
  revalidatePath(`/admin/${col.key}`);
}

// ---------- Pesan ----------
export async function setMessageRead(id: string, value: boolean) {
  const supabase = await assertAdmin();
  await supabase.from("messages").update({ is_read: value }).eq("id", id);
  revalidatePath("/admin/pesan");
  revalidatePath("/admin");
}

export async function deleteMessage(id: string) {
  const supabase = await assertAdmin();
  await supabase.from("messages").delete().eq("id", id);
  revalidatePath("/admin/pesan");
  revalidatePath("/admin");
}
