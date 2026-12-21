"use client";
import { useRef, useState } from "react";
import { browserClient } from "@/lib/supabase/browser";
import { hasSupabase } from "@/lib/supabase/env";

export function ImageField({ name, initial, folder }: { name: string; initial: string; folder: string }) {
  const [url, setUrl] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    setError("");
    if (!hasSupabase) return setError("Hubungkan Supabase dulu untuk mengunggah gambar.");
    if (file.size > 5 * 1024 * 1024) return setError("Ukuran gambar maksimal 5 MB.");
    setBusy(true);
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const sb = browserClient();
    const { error: err } = await sb.storage.from("media").upload(path, file, { cacheControl: "31536000", upsert: false });
    setBusy(false);
    if (err) return setError(`Gagal mengunggah: ${err.message}`);
    setUrl(sb.storage.from("media").getPublicUrl(path).data.publicUrl);
  }

  return (
    <div className="flex flex-wrap items-start gap-4">
      <input type="hidden" name={name} value={url} />
      <div
        className="flex h-36 w-48 items-center justify-center overflow-hidden rounded-2xl border-[1.5px] border-dashed border-ink/30 bg-cream bg-cover bg-center text-xs text-muted"
        style={url ? { backgroundImage: `url(${url})` } : undefined}
      >
        {!url && "Belum ada gambar"}
      </div>
      <div className="flex flex-col gap-2">
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <button type="button" onClick={() => fileRef.current?.click()} disabled={busy} className="rounded-full bg-blush px-4 py-2 text-sm font-semibold text-rose-dark">
          {busy ? "Mengunggah..." : url ? "Ganti gambar" : "Unggah gambar"}
        </button>
        {url && (
          <button type="button" onClick={() => setUrl("")} className="text-left text-sm text-muted hover:text-rose-dark">
            Hapus gambar
          </button>
        )}
        {error && <span className="max-w-xs text-xs text-rose-dark">{error}</span>}
      </div>
    </div>
  );
}
