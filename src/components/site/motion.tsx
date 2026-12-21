"use client";
// Kumpulan komponen animasi yang dipakai di seluruh situs.
import Lenis from "lenis";
import {
  MotionConfig,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Scroll halus + menghormati pengaturan "kurangi gerakan" */
export function MotionRoot({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Garis tipis di atas yang terisi saat halaman di-scroll */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-rose"
    />
  );
}

/** Batang bunga di sisi kiri yang tumbuh mengikuti scroll (layar lebar saja) */
export function GrowingStem() {
  const { scrollYProgress } = useScroll();
  const length = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const leaf1 = useTransform(scrollYProgress, [0.15, 0.25], [0, 1]);
  const leaf2 = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);
  const leaf3 = useTransform(scrollYProgress, [0.65, 0.75], [0, 1]);
  const bloom = useTransform(scrollYProgress, [0.88, 1], [0, 1]);
  return (
    <div aria-hidden className="pointer-events-none fixed bottom-0 left-3 top-0 z-30 hidden w-10 xl:block">
      <svg viewBox="0 0 40 800" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <motion.path
          d="M20 800 C 8 680, 32 560, 20 440 S 8 200, 20 60"
          fill="none"
          stroke="#9DB59F"
          strokeWidth="1.6"
          strokeLinecap="round"
          style={{ pathLength: length }}
          vectorEffect="non-scaling-stroke"
        />
        <motion.path d="M22 640c10-4 16-12 16-22-9 2-15 10-16 22z" fill="#E6EFE4" stroke="#9DB59F" strokeWidth="1.2" style={{ scale: leaf1, originX: "22px", originY: "640px" }} />
        <motion.path d="M18 440c-10-4-16-12-16-22 9 2 15 10 16 22z" fill="#E6EFE4" stroke="#9DB59F" strokeWidth="1.2" style={{ scale: leaf2, originX: "18px", originY: "440px" }} />
        <motion.path d="M21 250c10-4 16-12 16-22-9 2-15 10-16 22z" fill="#E6EFE4" stroke="#9DB59F" strokeWidth="1.2" style={{ scale: leaf3, originX: "21px", originY: "250px" }} />
        <motion.g style={{ scale: bloom, originX: "20px", originY: "60px" }}>
          <circle cx="20" cy="48" r="5" fill="#FDE7EC" stroke="#A8495E" strokeWidth="1.2" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="20" cy="36" rx="5" ry="9" fill="#FDE7EC" stroke="#E3A3B1" strokeWidth="1" transform={`rotate(${deg} 20 48)`} />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}

/** Muncul perlahan dari bawah saat terlihat di layar */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Wadah yang memunculkan isinya satu per satu */
export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.97 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Judul yang muncul kata demi kata */
export function WordsReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.07 }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Kelopak bunga yang berjatuhan dan berayun melintasi area */
export function FallingPetals({ count = 14 }: { count?: number }) {
  const reduce = useReducedMotion();
  // Posisi acak tapi tetap sama di server dan browser (memakai angka semu berbasis indeks)
  const petals = useMemo(() => {
    const colors = ["#F2B8C4", "#E3A3B1", "#FDE7EC", "#C9DCC9"];
    const rand = (i: number, k: number) => {
      const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }, (_, i) => ({
      left: rand(i, 1) * 100,
      size: 10 + rand(i, 2) * 14,
      dur: 11 + rand(i, 3) * 10,
      delay: -rand(i, 4) * 20,
      drift: 40 + rand(i, 5) * 80,
      hue: colors[i % colors.length],
    }));
  }, [count]);
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <motion.svg
          key={i}
          width={p.size}
          height={p.size}
          viewBox="0 0 20 20"
          className="absolute -top-8"
          style={{ left: `${p.left}%` }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, p.drift, -p.drift / 2, p.drift / 3],
            rotate: [0, 180, 320, 520],
          }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          <path d="M10 1C15 5 17 11 10 19 3 11 5 5 10 1z" fill={p.hue} opacity="0.85" />
        </motion.svg>
      ))}
    </div>
  );
}

/** Bergerak lebih lambat/cepat dari scroll (efek kedalaman) */
export function Parallax({ children, speed = 0.15, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Kartu yang miring mengikuti posisi kursor */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

/** Tombol yang sedikit "tertarik" ke arah kursor */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const x = useSpring(0, { stiffness: 250, damping: 15 });
  const y = useSpring(0, { stiffness: 250, damping: 15 });
  return (
    <motion.div
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Teks berjalan yang makin cepat saat halaman di-scroll */
export function VelocityMarquee({ items, baseVelocity = -2 }: { items: string[]; baseVelocity?: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });
  const line = items.join("  ✿  ") + "  ✿  ";
  return (
    <div aria-hidden className="overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="flex w-max">
        <span className="pr-6">{line}</span>
        <span className="pr-6">{line}</span>
        <span className="pr-6">{line}</span>
        <span className="pr-6">{line}</span>
      </motion.div>
    </div>
  );
}

/** Angka yang menghitung naik saat terlihat */
export function CountUp({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease, onUpdate: setVal });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Stiker bulat yang berputar mengikuti scroll */
export function ScrollSticker({ text, className }: { text: string; className?: string }) {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, (v) => v / 4);
  return (
    <motion.div style={{ rotate }} className={className}>
      <svg viewBox="0 0 120 120" role="img" aria-label={text} className="h-full w-full">
        <defs>
          <path id="sticker-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="#FDE7EC" stroke="#2A1F24" strokeWidth="1.5" />
        <text fontFamily="DM Mono, monospace" fontSize="10.5" fill="#2A1F24">
          <textPath href="#sticker-ring" textLength="268" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
        <path
          d="M60 74V56M60 66c-4-1-6-4-7-8 4 1 6 4 7 8zM60 56c-5 0-7-5-5-10 2 2 4 2 5 0 1 2 3 2 5 0 2 5 0 10-5 10z"
          fill="none"
          stroke="#A8495E"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
