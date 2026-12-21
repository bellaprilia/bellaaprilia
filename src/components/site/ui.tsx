import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./motion";

export function Eyebrow({ children, className = "text-rose-dark" }: { children: ReactNode; className?: string }) {
  return <span className={`font-mono text-[13px] uppercase tracking-[0.14em] ${className}`}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  italic,
  after,
  link,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  after?: string;
  link?: { href: string; label: string };
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <Reveal className="flex flex-col gap-2">
        <Eyebrow className={dark ? "text-rose-light" : "text-rose-dark"}>{eyebrow}</Eyebrow>
        <h2 className="font-serif text-[clamp(32px,4.2vw,50px)] font-normal leading-[1.1]">
          {title} {italic && <em className={dark ? "text-rose-light" : "text-rose"}>{italic}</em>}
          {after}
        </h2>
      </Reveal>
      {link && (
        <Reveal delay={0.1}>
          <Link
            href={link.href}
            className={`group inline-flex items-center gap-1.5 py-2 font-semibold no-underline ${dark ? "text-rose-light" : "text-rose"}`}
          >
            {link.label}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      )}
    </div>
  );
}

const tagColors: Record<string, string> = {
  "Kuliah & Karier": "bg-blush",
  "AI & Produktivitas": "bg-sage",
  Riset: "bg-butter",
  "Ramadhan & Doa": "bg-blush",
  AI: "bg-blush",
  Produktivitas: "bg-butter",
  Ibadah: "bg-sage",
};

export function Tag({ children }: { children: string | null }) {
  if (!children) return null;
  return (
    <span className={`inline-block rounded-md px-2.5 py-0.5 font-mono text-[11.5px] uppercase tracking-wide text-ink ${tagColors[children] ?? "bg-sage"}`}>
      {children}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  italic,
  intro,
  note,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  intro?: string;
  note?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 md:pt-20">
      <Reveal className="flex max-w-3xl flex-col gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-serif text-[clamp(42px,6vw,76px)] font-normal leading-[1.04] tracking-tight">
          {title} {italic && <em className="text-rose">{italic}</em>}
        </h1>
        {intro && <p className="max-w-2xl text-lg text-ink-soft">{intro}</p>}
        {note && <span className="font-hand text-[28px] leading-none text-rose">{note}</span>}
      </Reveal>
    </section>
  );
}
