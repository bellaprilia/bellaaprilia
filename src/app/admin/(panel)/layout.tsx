export const dynamic = "force-dynamic";

import Link from "next/link";
import { getAdmin } from "@/lib/admin-auth";
import { Logo } from "@/components/site/icons";
import { signOut } from "../actions";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata = { title: "Dashboard", robots: { index: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF7F3] lg:flex-row">
      <aside className="border-b border-ink/10 bg-cream lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col gap-6 p-5">
          <Link href="/admin" className="flex items-center gap-2 text-ink no-underline">
            <Logo />
            <span className="font-serif text-lg">Dashboard <em className="text-rose">Bella</em></span>
          </Link>
          <AdminNav />
          <div className="flex flex-wrap items-center gap-3 text-sm lg:mt-auto lg:flex-col lg:items-start lg:gap-2">
            <Link href="/" target="_blank" className="text-rose no-underline">Lihat website ↗</Link>
            {admin.email && <span className="truncate text-muted">{admin.email}</span>}
            {admin.supabase && (
              <form action={signOut}>
                <button className="rounded-full border border-ink/30 px-4 py-2 text-sm hover:bg-blush">Keluar</button>
              </form>
            )}
          </div>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-10">
        {admin.status === "no-supabase" && (
          <div className="mb-8 rounded-3xl border-[1.5px] border-ink bg-butter p-6">
            <h2 className="font-serif text-2xl">Supabase belum terhubung</h2>
            <p className="mt-2 text-ink-soft">
              Dashboard bisa dilihat, tapi belum bisa menyimpan. Ikuti langkah di README: jalankan
              <code className="mx-1">supabase/schema.sql</code>, isi <code className="mx-1">.env.local</code>, lalu jalankan ulang server.
            </p>
          </div>
        )}
        {admin.status === "not-admin" ? (
          <div className="rounded-3xl border-[1.5px] border-ink bg-blush p-6">
            <h2 className="font-serif text-2xl">Akun belum terdaftar sebagai admin</h2>
            <p className="mt-2 text-ink-soft">
              Tambahkan email <b>{admin.email}</b> ke tabel <code>admins</code> di Supabase (lihat bagian akhir <code>supabase/schema.sql</code>).
            </p>
          </div>
        ) : (
          children
        )}
      </main>
    </div>
  );
}
