import Link from "next/link";
import { Blossom } from "@/components/site/icons";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-32 text-center">
      <Blossom className="h-16 w-16 animate-spin [animation-duration:12s]" color="#A8495E" />
      <h1 className="font-serif text-5xl">Halaman tidak ditemukan</h1>
      <p className="text-ink-soft">Sepertinya halaman ini belum ada atau sudah dipindahkan.</p>
      <Link href="/" className="rounded-full bg-ink px-6 py-3 font-semibold text-cream no-underline">Kembali ke beranda</Link>
    </section>
  );
}
