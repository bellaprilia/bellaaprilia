import { Logo } from "@/components/site/icons";
import { hasSupabase } from "@/lib/supabase/env";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Masuk dashboard", robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-blush px-5 py-16">
      <div className="w-full max-w-md rounded-[28px] border-[1.5px] border-ink bg-cream p-8 shadow-[0_30px_60px_-30px_rgba(90,40,55,.5)]">
        <div className="mb-6 flex items-center gap-2.5">
          <Logo />
          <span className="font-serif text-xl">bella<em className="text-rose">aprilia</em></span>
        </div>
        <h1 className="font-serif text-4xl">Masuk dashboard</h1>
        <p className="mt-2 text-ink-soft">Khusus untuk mengelola isi website.</p>
        {!hasSupabase && (
          <p className="mt-4 rounded-2xl bg-butter p-4 text-sm">
            Supabase belum dihubungkan. Isi <code>.env.local</code> sesuai README, lalu jalankan ulang <code>npm run dev</code>.
          </p>
        )}
        <LoginForm />
      </div>
    </main>
  );
}
