import Link from "next/link";
import { site } from "@/lib/site";

export function Footer({ items }: { items: { href: string; label: string }[] }) {
  return (
    <footer className="bg-ink text-[#E8D3D9]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <span className="font-serif text-2xl text-cream">
            bella<em className="text-rose-light">aprilia</em>
          </span>
          <p className="max-w-xs text-sm">
            Catatan, template gratis, dan rekomendasi seputar kuliah, karier, AI, dan produktivitas.
          </p>
        </div>
        <nav aria-label="Menu bawah" className="flex flex-col gap-2 text-sm">
          {items.map((n) => (
            <Link key={n.href} href={n.href} className="w-fit text-[#E8D3D9] no-underline hover:text-cream">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="w-fit text-[#E8D3D9] no-underline hover:text-cream">LinkedIn ↗</a>
          <a href={site.social.instagram} target="_blank" rel="noreferrer" className="w-fit text-[#E8D3D9] no-underline hover:text-cream">Instagram ↗</a>
          <a href={site.social.shopee} target="_blank" rel="noreferrer sponsored" className="w-fit text-[#E8D3D9] no-underline hover:text-cream">Bellanja di Shopee ↗</a>
          <Link href="/kontak" className="w-fit text-[#E8D3D9] no-underline hover:text-cream">Kirim pesan</Link>
          <a href={site.cvUrl} download="CV Bella Aprilia.pdf" className="w-fit text-[#E8D3D9] no-underline hover:text-cream">Unduh CV ↓</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 font-mono text-[12.5px] tracking-wider">
          <span>© {new Date().getFullYear()} BELLA APRILIA · {site.location.toUpperCase()}</span>
          <span>TERIMA KASIH SUDAH MAMPIR ✿</span>
        </div>
      </div>
    </footer>
  );
}
