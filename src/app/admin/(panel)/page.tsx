import Link from "next/link";
import { collections } from "@/lib/admin-config";
import { getAdmin } from "@/lib/admin-auth";

export default async function AdminHome() {
  const admin = await getAdmin();
  const counts: Record<string, number> = {};
  let unread = 0;
  if (admin.supabase) {
    await Promise.all(
      collections.map(async (c) => {
        const { count } = await admin.supabase!.from(c.table).select("id", { count: "exact", head: true });
        counts[c.key] = count ?? 0;
      }),
    );
    const { count } = await admin.supabase.from("messages").select("id", { count: "exact", head: true }).eq("is_read", false);
    unread = count ?? 0;
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <span className="font-hand text-3xl text-rose">Halo, Bella!</span>
        <h1 className="font-serif text-4xl md:text-5xl">Mau mengisi apa hari ini?</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {collections.map((c) => (
          <div key={c.key} className="flex flex-col gap-3 rounded-3xl border-[1.5px] border-ink bg-white p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-muted">{c.label}</span>
            <span className="font-serif text-5xl">{counts[c.key] ?? "–"}</span>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              <Link href={`/admin/${c.key}/baru`} className="rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white no-underline">+ Tambah {c.singular}</Link>
              <Link href={`/admin/${c.key}`} className="rounded-full border border-ink/30 px-4 py-2 text-sm text-ink no-underline">Kelola</Link>
            </div>
          </div>
        ))}
        <div className="flex flex-col gap-3 rounded-3xl border-[1.5px] border-ink bg-blush p-6">
          <span className="font-mono text-xs uppercase tracking-wider text-muted">Pesan belum dibaca</span>
          <span className="font-serif text-5xl">{admin.supabase ? unread : "–"}</span>
          <Link href="/admin/pesan" className="mt-auto w-fit rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream no-underline">Buka pesan</Link>
        </div>
      </div>
    </div>
  );
}
