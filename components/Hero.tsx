"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MaskedLine } from "./Reveal";
import type { Dictionary } from "@/lib/dictionaries";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ dict }: { dict: Dictionary }) {
  const figRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: figRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section className="mx-auto max-w-[1500px] px-5 pt-28 md:px-10 md:pt-40">
      <motion.p
        className="meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        {dict.hero.kicker} — {dict.hero.meta}
      </motion.p>

      <h1 className="mt-6 font-serif text-[15.5vw] leading-[0.92] tracking-[-0.02em] sm:text-[13vw] lg:text-[10.5rem]">
        <MaskedLine delay={0.15}>{dict.hero.line1}</MaskedLine>
        <MaskedLine delay={0.28} className="md:pl-[12vw]">
          <em className="not-italic md:italic">{dict.hero.line2}</em>
        </MaskedLine>
      </h1>

      <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
        <motion.p
          className="max-w-md text-sm leading-relaxed text-ink-soft md:text-base"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease }}
        >
          {dict.hero.blurb}
        </motion.p>
        <motion.span
          className="meta hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          ↓ {dict.hero.scroll}
        </motion.span>
      </div>

      <motion.figure
        ref={figRef}
        className="mt-12 overflow-hidden md:mt-16"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1.3, delay: 0.5, ease }}
      >
        <motion.div style={{ y }} className="scale-[1.12]">
          <Image
            src="/projects/hully/cover.jpg"
            alt="Hully — Schnitt"
            width={2200}
            height={1196}
            priority
            sizes="(max-width: 768px) 100vw, 1420px"
            className="h-auto w-full"
          />
        </motion.div>
      </motion.figure>
    </section>
  );
}
