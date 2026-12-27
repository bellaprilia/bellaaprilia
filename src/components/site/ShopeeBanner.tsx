import { site } from "@/lib/site";
import { Tulip } from "./icons";

/** Ajakan ke halaman Koleksiku Shopee "Bellanja" */
export function ShopeeBanner({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={site.social.shopee}
      target="_blank"
      rel="noreferrer sponsored"
      className={`group relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-[22px] border-[1.5px] border-ink bg-white text-ink no-underline transition-transform hover:-translate-y-1 ${
        compact ? "p-5" : "p-6 md:p-8"
      }`}
    >
      <Tulip className="pointer-events-none absolute -bottom-3 right-[28%] hidden h-24 w-auto opacity-60 transition-transform duration-700 group-hover:-rotate-6 md:block" />
      <div className="relative flex min-w-0 flex-col gap-1">
        <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-rose-dark">Koleksiku di Shopee</span>
        <span className={`font-serif leading-tight ${compact ? "text-2xl" : "text-[clamp(26px,3vw,36px)]"}`}>
          <em className="text-rose">Bellanja</em>, belanja bareng Bella
        </span>
        <span className="text-[15px] text-ink-soft">Semua barang pilihanku dalam satu halaman Shopee.</span>
      </div>
      <span className="relative inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3 font-semibold text-white transition-colors group-hover:bg-rose-dark">
        Buka di Shopee <span aria-hidden>↗</span>
      </span>
    </a>
  );
}
