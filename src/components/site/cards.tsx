import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { PortfolioItem, Post, Recommendation, Resource } from "@/lib/types";
import { Lotus, Tulip } from "./icons";
import { TiltCard } from "./motion";
import { Tag } from "./ui";

const tints = ["bg-blush", "bg-butter", "bg-sage", "bg-[#F6E3EA]"];

function tintFor(text: string | null) {
  const s = text ?? "";
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return tints[h % tints.length];
}

/** Gambar sampul; kalau kosong, tampil pola bunga sederhana */
function Cover({ src, alt, tintKey, aspect = "aspect-[4/3]" }: { src: string | null; alt: string; tintKey: string | null; aspect?: string }) {
  if (src) {
    return (
      <div className={`relative ${aspect} overflow-hidden`}>
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
    );
  }
  return (
    <div aria-hidden className={`relative ${aspect} overflow-hidden ${tintFor(tintKey)}`}>
      <Lotus className="absolute -right-6 bottom-[8%] w-[62%] transition-transform duration-[1200ms] group-hover:-translate-y-2 group-hover:scale-105" color="#E3A3B1" fill="#ffffff" />
      <Tulip className="absolute bottom-[10%] left-[12%] h-16 w-auto origin-bottom transition-transform duration-700 group-hover:-rotate-6" />
      <Tulip className="absolute bottom-[10%] left-[24%] h-11 w-auto origin-bottom transition-transform duration-700 group-hover:rotate-6" fill="#FDE7EC" />
    </div>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <TiltCard className="h-full">
      <Link
        href={`/catatan/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] border-[1.5px] border-ink bg-white text-ink no-underline"
      >
        <Cover src={post.cover_url} alt="" tintKey={post.category} aspect="aspect-[16/9]" />
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div><Tag>{post.category}</Tag></div>
          <h3 className="font-serif text-[22px] font-medium leading-snug">{post.title}</h3>
          {post.excerpt && <p className="line-clamp-2 text-[15px] text-ink-soft">{post.excerpt}</p>}
          <span className="mt-auto font-mono text-xs text-muted">{formatDate(post.published_at)}</span>
        </div>
      </Link>
    </TiltCard>
  );
}

export function ResourceCard({ item }: { item: Resource }) {
  const external = item.url?.startsWith("http");
  return (
    <TiltCard className="h-full">
      <a
        href={item.url ?? "#"}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="group flex h-full flex-col gap-3 rounded-[18px] border-[1.5px] border-ink bg-white p-6 text-ink no-underline"
      >
        <div><Tag>{item.category}</Tag></div>
        <span className="text-lg font-bold">{item.title}</span>
        {item.description && <span className="text-[15px] text-ink-soft">{item.description}</span>}
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-rose">
          {item.cta || "Buka"} <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </a>
    </TiltCard>
  );
}

export function RecommendationCard({ item }: { item: Recommendation }) {
  const external = item.affiliate_url?.startsWith("http");
  return (
    <TiltCard className="h-full">
      <a
        href={item.affiliate_url ?? "#"}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer sponsored" : undefined}
        className="group flex h-full flex-col overflow-hidden rounded-[18px] border-[1.5px] border-ink bg-white text-ink no-underline"
      >
        <Cover src={item.image_url} alt={item.name} tintKey={item.category} aspect="aspect-square" />
        <div className="flex flex-1 flex-col gap-1.5 p-5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{item.category}</span>
          <span className="font-bold leading-snug">{item.name}</span>
          {item.description && <span className="text-sm text-ink-soft">{item.description}</span>}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 text-sm">
            <span className="text-muted">{item.price_label}</span>
            <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-cream transition-colors group-hover:bg-rose">
              {item.platform ? `Lihat di ${item.platform}` : "Lihat"}
            </span>
          </div>
        </div>
      </a>
    </TiltCard>
  );
}

export function PortfolioCard({ item, dark = false }: { item: PortfolioItem; dark?: boolean }) {
  return (
    <Link
      href={`/portofolio/${item.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[20px] no-underline ${
        dark ? "border border-plum-line text-[#FFF3F5]" : "border-[1.5px] border-ink bg-white text-ink"
      }`}
    >
      <Cover src={item.cover_url} alt="" tintKey={item.title} aspect="aspect-[16/10]" />
      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className={`font-mono text-xs uppercase tracking-wider ${dark ? "text-[#E0BFC8]" : "text-muted"}`}>
          {item.category} · {item.year}
        </span>
        <h3 className="font-serif text-[23px] font-medium leading-snug">{item.title}</h3>
        {item.summary && <p className={`text-[15px] ${dark ? "text-[#E8D3D9]" : "text-ink-soft"}`}>{item.summary}</p>}
        <span className={`mt-auto pt-2 text-sm font-semibold ${dark ? "text-rose-light" : "text-rose"}`}>
          Lihat detail <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
