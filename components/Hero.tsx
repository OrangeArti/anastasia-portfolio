"use client";

import { motion } from "motion/react";
import { MaskedLine } from "./Reveal";
import type { Dictionary } from "@/lib/dictionaries";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ dict }: { dict: Dictionary }) {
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

      <div className="mt-10 flex flex-col gap-8 border-b border-line pb-12 md:mt-14 md:flex-row md:items-end md:justify-between md:pb-20">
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
    </section>
  );
}
