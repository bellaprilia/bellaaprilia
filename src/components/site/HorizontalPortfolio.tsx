"use client";
// Bagian portofolio di beranda: saat di-scroll ke bawah, kartu bergeser ke samping.
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { PortfolioItem } from "@/lib/types";
import { PortfolioCard } from "./cards";
import { SectionHeading } from "./ui";

export function HorizontalPortfolio({ items }: { items: PortfolioItem[] }) {
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const measure = () => {
      const isWide = window.innerWidth >= 900;
      setWide(isWide);
      // Lebar total deretan kartu: kartu 380px, jarak 24px, plus ruang kiri-kanan
      const vw = window.innerWidth;
      const leftPad = Math.max(20, (vw - 1152) / 2 + 20);
      const total = items.length * 380 + (items.length - 1) * 24 + leftPad + 48;
      setDistance(Math.max(0, total - vw));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items.length]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const pinned = wide && !reduce && distance > 0;

  return (
    <section
      ref={section}
      className="relative bg-plum text-[#FFF3F5]"
      style={{ height: pinned ? `calc(100vh + ${distance}px)` : "auto" }}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-20"}>
        <div className="mx-auto w-full max-w-6xl px-5 pb-10">
          <SectionHeading
            dark
            eyebrow="Portofolio"
            title="Beberapa yang sudah"
            italic="aku kerjakan"
            link={{ href: "/portofolio", label: "Lihat portofolio lengkap" }}
          />
        </div>
        <motion.div
          style={{ x: pinned ? x : 0 }}
          className={pinned ? "flex w-max gap-6 pl-[max(20px,calc((100vw-1152px)/2+20px))] pr-12" : "mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2"}
        >
          {items.map((item) => (
            <div key={item.id} className={pinned ? "w-[380px] shrink-0" : ""}>
              <PortfolioCard item={item} dark />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
