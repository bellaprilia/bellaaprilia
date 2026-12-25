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
    "M22 22v18",
    "M22 34c-5-1-8-5-8-10 5 1 8 5 8 10z",
    "M22 22c-7 0-10-6-9-14 3 3 5 3 6 1l3-5 3 5c1 2 3 2 6-1 1 8-2 14-9 14z",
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

/** Bunga teratai (lotus) hias */
export function Lotus({ className = "", color = "#C47585", fill = "#FDE7EC" }: { className?: string; color?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 48 34" fill={fill} fillOpacity="0.85" stroke={color} strokeWidth="1.4" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M24 28C15 29 7 26 2 19 10 18 18 21 24 28z" />
      <path d="M24 28C33 29 41 26 46 19 38 18 30 21 24 28z" />
      <path d="M24 28C17 26 12 20 11 10 18 12 22 18 24 28z" />
      <path d="M24 28C31 26 36 20 37 10 30 12 26 18 24 28z" />
      <path d="M24 3C29 10 29 20 24 28 19 20 19 10 24 3z" />
      <path d="M13 32h22" fill="none" />
    </svg>
  );
}

/** Bunga tulip hias */
export function Tulip({ className = "", color = "#A8495E", fill = "#F2B8C4", leaf = "#7E9A80" }: { className?: string; color?: string; fill?: string; leaf?: string }) {
  return (
    <svg viewBox="0 0 32 48" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M16 20V46" stroke={leaf} />
      <path d="M16 38C10 36 7 31 7 25 12 27 15 31 16 38z" stroke={leaf} fill="#E6EFE4" />
      <path d="M16 20C9 20 6 14 7 5 10 8 12 9 13 7L16 2 19 7C20 9 22 8 25 5 26 14 23 20 16 20z" stroke={color} fill={fill} fillOpacity="0.85" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#A8495E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M14 26V14" />
      <path d="M14 22c-3-.5-5-2.5-5-5.5 3 .5 5 2.5 5 5.5z" />
      <path d="M14 14c-4 0-6-3-5.5-8 1.7 1.6 3 1.7 3.7.6L14 3l1.8 3.6c.7 1.1 2 1 3.7-.6.5 5-1.5 8-5.5 8z" />
    </svg>
  );
}
