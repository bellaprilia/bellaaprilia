"use client";
// Kumpulan komponen animasi yang dipakai di seluruh situs.
import Lenis from "lenis";
import {
  type MotionValue,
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

/**
 * Batang bunga di sisi kiri yang tumbuh mengikuti scroll (HP dan PC).
 * Batangnya memanjang dari bawah ke atas, daun muncul satu per satu,
 * lalu kuncup di ujung atas perlahan mekar menjelang akhir halaman.
 */
export function GrowingStem() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

  // Batang
  const length = useTransform(p, [0, 0.85], [0.04, 1]);
  const stemClip = useTransform(length, (v) => `inset(${((1 - v) * 100).toFixed(2)}% -40px 0 -40px)`);
  // Daun (muncul saat batang melewatinya)
  const leaf1 = useTransform(p, [0.12, 0.22], [0, 1]);
  const leaf2 = useTransform(p, [0.32, 0.42], [0, 1]);
  const leaf3 = useTransform(p, [0.52, 0.62], [0, 1]);
  const leaf4 = useTransform(p, [0.68, 0.78], [0, 1]);
  // Kuncup muncul di ujung batang, lalu mekar
  const budScale = useTransform(p, [0.7, 0.85], [0, 1]);
  const bloom = useTransform(p, [0.86, 1], [0, 1]);
  const centerScale = useTransform(bloom, [0, 1], [0.4, 1]);
  const flowerRotate = useTransform(bloom, [0, 1], [-25, 0]);

  const leaves = [
    { top: "78%", side: "right", v: leaf1 },
    { top: "60%", side: "left", v: leaf2 },
    { top: "42%", side: "right", v: leaf3 },
    { top: "26%", side: "left", v: leaf4 },
  ] as const;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-0 left-0 top-[72px] z-30 w-[18px] md:left-1 md:w-[48px] xl:left-3 xl:w-[84px]"
    >
      {/* Batang: terbuka dari bawah ke atas (pakai clip agar garis tetap rapi di semua ukuran layar) */}
      <motion.div className="absolute inset-0" style={{ clipPath: stemClip }}>
        <svg viewBox="0 0 40 800" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <path
            d="M20 800 C 10 690, 30 590, 20 480 S 10 260, 20 70"
            fill="none"
            stroke="#7E9A80"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.div>

      {/* Daun */}
      {leaves.map((l, i) => (
        <motion.div
          key={i}
          className={`absolute w-[14px] md:w-[24px] xl:w-[36px] ${l.side === "left" ? "-translate-x-full" : ""}`}
          style={{ top: l.top, left: "50%", scale: l.v, originX: l.side === "right" ? 0 : 1, originY: 1 }}
        >
          <svg viewBox="0 0 40 24" className={`block h-auto w-full ${l.side === "left" ? "-scale-x-100" : ""}`}>
            <path d="M1 23C4 9 18 2 39 3 33 17 20 24 1 23z" fill="#E6EFE4" stroke="#7E9A80" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M3 21C14 15 24 9 34 6" fill="none" stroke="#9DB59F" strokeWidth="1" />
          </svg>
        </motion.div>
      ))}

      {/* Kuncup → mekar */}
      <motion.div
        className="absolute left-1/2 top-[8.75%] h-[70px] w-[70px] -translate-x-[13%] -translate-y-1/2 md:-translate-x-1/2 md:h-[92px] md:w-[92px] xl:h-[132px] xl:w-[132px] 2xl:h-[160px] 2xl:w-[160px]"
        style={{ scale: budScale, rotate: flowerRotate }}
      >
        <svg viewBox="-50 -50 100 100" className="h-full w-full overflow-visible">
          {/* kelopak hijau penutup kuncup */}
          <path d="M-10 22C-16 10-12-2 0-6 12-2 16 10 10 22z" fill="#C9DCC9" stroke="#7E9A80" strokeWidth="1.5" />
          {[0, 72, 144, 216, 288].map((deg, i) => (
            <Petal key={deg} angle={deg} index={i} bloom={bloom} />
          ))}
          <motion.circle r="9" fill="#F7D774" stroke="#A8495E" strokeWidth="1.5" style={{ scale: centerScale }} />
        </svg>
      </motion.div>
    </div>
  );
}

function Petal({ angle, index, bloom }: { angle: number; index: number; bloom: MotionValue<number> }) {
  // Saat kuncup: semua kelopak menguncup ke atas dan kecil. Saat mekar: menyebar ke sudutnya masing-masing.
  const closedAngle = (index - 2) * 8;
  const rotate = useTransform(bloom, [0, 1], [closedAngle, angle]);
  const scaleY = useTransform(bloom, [0, 1], [0.55, 1]);
  const scaleX = useTransform(bloom, [0, 1], [0.45, 1]);
  return (
    <motion.ellipse
      cx="0"
      cy="-22"
      rx="13"
      ry="22"
      fill={index % 2 ? "#F2B8C4" : "#FDE7EC"}
      stroke="#C47585"
      strokeWidth="1.4"
      style={{ rotate, scaleX, scaleY, originX: 0.5, originY: 1 }}
    />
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
