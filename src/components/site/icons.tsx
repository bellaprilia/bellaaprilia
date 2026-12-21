"use client";
import { motion } from "motion/react";

const paths = {
  portfolio: ["M6 13h32a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V17a4 4 0 0 1 4-4z", "M15 13V9h14v4", "M2 22h40"],
  notes: ["M10 5h18l7 7v27H10z", "M28 5v7h7", "M16 20h13", "M16 26h13", "M16 32h8"],
  book: ["M22 11c-4-3-10-4-16-3v26c6-1 12 0 16 3 4-3 10-4 16-3V8c-6-1-12 0-16 3z", "M22 11v26"],
  bag: ["M7 15h30l-3 22H10z", "M15 15v-3a7 7 0 0 1 14 0v3"],
  spark: ["M22 4v10", "M22 30v10", "M4 22h10", "M30 22h10", "M10 10l6 6", "M28 28l6 6", "M34 10l-6 6", "M16 28l-6 6"],
  mail: ["M4 10h36v24H4z", "M4 10l18 14 18-14"],
  flower: [
    "M22 40V22",
    "M22 32c-5-2-8-6-8-11 5 1 8 5 8 11z",
    "M22 22c-6 0-9-7-6-14 3 3 5 3 6 0 1 3 3 3 6 0 3 7 0 14-6 14z",
  ],
  heart: ["M22 37S6 27 6 16a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 11-16 21-16 21z"],
} as const;

export type IconName = keyof typeof paths;

/** Ikon garis yang "tergambar sendiri" saat terlihat, dan bergoyang saat kartunya di-hover */
export function DrawIcon({
  name,
  size = 44,
  className = "",
  color = "#A8495E",
}: {
  name: IconName;
  size?: number;
  className?: string;
  color?: string;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`origin-bottom transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      {paths[name].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 1.1, delay: 0.15 + i * 0.15, ease: "easeInOut" },
            },
          }}
        />
      ))}
    </motion.svg>
  );
}

/** Bunga hias kecil */
export function Blossom({ className = "", color = "#E3A3B1" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 34 34" fill="none" stroke={color} strokeWidth="1.5" aria-hidden className={className}>
      <circle cx="17" cy="17" r="4" />
      <path d="M17 13c-2-6 2-9 0-11M17 21c2 6-2 9 0 11M13 17c-6-2-9 2-11 0M21 17c6 2 9-2 11 0" />
    </svg>
  );
}

export function Tulip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 170" fill="none" strokeWidth="1.5" strokeLinecap="round" aria-hidden className={className}>
      <path d="M60 168C60 130 58 100 60 62" stroke="#7E9A80" />
      <path d="M60 128c-20-8-30-22-32-38 17 4 28 18 32 38zM60 106c20-8 30-22 32-38-16 4-28 18-32 38z" stroke="#7E9A80" />
      <path d="M60 62c-14-2-20-16-16-32 6 8 11 10 16 2 5 8 10 6 16-2 4 16-2 30-16 32z" stroke="#C47585" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#A8495E" strokeWidth="1.6" strokeLinecap="round" aria-hidden className={className}>
      <path d="M14 26V14" />
      <path d="M14 20c-3-1-5-3-5.5-6 3 .5 5 2.5 5.5 6z" />
      <path d="M14 14c-3.5-.5-5-3.5-4-7.5 1.5 1.5 2.8 2 4 0 1.2 2 2.5 1.5 4 0 1 4-.5 7-4 7.5z" />
    </svg>
  );
}
