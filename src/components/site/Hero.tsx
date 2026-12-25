"use client";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Lotus } from "./icons";
import { FallingPetals, Magnetic, ScrollSticker, WordsReveal } from "./motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const photoRotate = useTransform(scrollYProgress, [0, 1], [2.5, -6]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Foto sedikit mengikuti arah kursor
  const tiltX = useSpring(0, { stiffness: 120, damping: 15 });
  const tiltY = useSpring(0, { stiffness: 120, damping: 15 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        tiltX.set((e.clientX / window.innerWidth - 0.5) * 24);
        tiltY.set((e.clientY / window.innerHeight - 0.5) * 18);
      }}
    >
      <FallingPetals count={16} />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-5 pb-20 pt-10 md:pt-16">
        <motion.div style={{ y: textY, opacity: fade }} className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
          <motion.span
            initial={{ opacity: 0, x: -20, rotate: -4 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="font-hand text-[32px] leading-none text-rose"
          >
            Hai, aku Bella!
          </motion.span>
          <h1 className="font-serif text-[clamp(44px,6.4vw,82px)] font-normal leading-[1.03] tracking-tight">
            <WordsReveal text="Berbagi hal-hal kecil yang" delay={0.15} />{" "}
            <em className="text-rose">
              <WordsReveal text="bermanfaat." delay={0.5} />
            </em>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="max-w-xl text-lg text-ink-soft"
          >
            Di sini aku menulis seputar kuliah, karier, AI, dan produktivitas. Ada juga template gratis
            dan barang-barang yang benar-benar aku pakai sehari-hari.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link href="#jelajahi" className="inline-block rounded-full bg-rose px-7 py-3.5 font-semibold text-white no-underline shadow-[0_10px_24px_-12px_rgba(168,73,94,.8)]">
                Mulai jelajahi
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/kontak" className="inline-block rounded-full border-[1.5px] border-ink px-6 py-3 font-semibold text-ink no-underline">
                Let&apos;s connect
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        <div className="relative flex min-w-0 flex-[1_1_340px] justify-center py-6">
          <motion.div style={{ x: tiltX, y: tiltY }} className="flex w-[320px] max-w-[82%] justify-center">
          <motion.figure
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.3 }}
            style={{ y: photoY, rotate: photoRotate }}
            className="relative w-full bg-white p-3.5 pb-4 shadow-[0_24px_48px_-24px_rgba(90,40,55,.55)]"
          >
            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -top-3.5 left-1/2 h-7 w-[100px] -translate-x-1/2 -rotate-[4deg] bg-[rgba(240,190,200,.8)]"
            />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/images/bella.jpg" alt="Foto Bella Aprilia" fill priority sizes="320px" className="object-cover object-[50%_62%]" />
            </div>
            <figcaption className="mt-2 text-center font-hand text-[26px]">halo, ini aku!</figcaption>
          </motion.figure>
          </motion.div>

          <ScrollSticker text="OPEN FOR COLLAB · LET'S CONNECT · " className="absolute bottom-0 left-[2%] h-[118px] w-[118px]" />
          <motion.div
            aria-hidden
            className="absolute right-[6%] top-[12%]"
            animate={{ y: [0, -14, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Lotus className="h-auto w-14" color="#9DB59F" fill="#E6EFE4" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
