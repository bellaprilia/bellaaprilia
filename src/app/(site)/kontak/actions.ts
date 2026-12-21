"use server";
import { publicClient } from "@/lib/supabase/public";

export type ContactState = { ok: boolean; message: string } | null;

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Kolom jebakan untuk bot: manusia tidak akan mengisinya
  if (String(formData.get("website") ?? "").trim()) return { ok: true, message: "Terima kasih!" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) return { ok: false, message: "Mohon lengkapi nama, email, dan pesan." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, message: "Format email belum benar." };
  if (message.length > 5000) return { ok: false, message: "Pesannya terlalu panjang, maksimal 5.000 karakter." };

  const sb = publicClient();
  if (!sb) {
    return { ok: false, message: "Formulir belum terhubung ke database. Hubungkan Supabase dulu (lihat README)." };
  }
  const { error } = await sb.from("messages").insert({ name: name.slice(0, 120), email: email.slice(0, 200), message });
  if (error) return { ok: false, message: "Maaf, pesan gagal terkirim. Coba lagi sebentar lagi, ya." };
  return { ok: true, message: "Pesanmu sudah terkirim. Terima kasih sudah menyapa!" };
}
