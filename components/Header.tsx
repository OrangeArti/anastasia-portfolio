"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";

export function Header({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const other: Lang = lang === "de" ? "en" : "de";
  const switched = pathname.replace(`/${lang}`, `/${other}`) || `/${other}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
        scrolled
          ? "border-line bg-paper/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1500px] items-baseline justify-between px-5 py-4 md:px-10">
        <Link
          href={`/${lang}`}
          className="font-serif text-lg leading-none tracking-tight md:text-xl"
        >
          A·Prozorovska
        </Link>

        <nav className="flex items-baseline gap-5 md:gap-9">
          <Link href={`/${lang}#projekte`} className="meta link-draw hidden sm:block">
            {dict.nav.projects}
          </Link>
          <Link href={`/${lang}#kontakt`} className="meta link-draw hidden sm:block">
            {dict.nav.contact}
          </Link>
          <div className="meta flex items-baseline gap-1.5">
            {(["de", "en"] as const).map((l, i) => (
              <span key={l} className="flex items-baseline gap-1.5">
                {i > 0 && <span aria-hidden>/</span>}
                {l === lang ? (
                  <span className="text-ink">{l.toUpperCase()}</span>
                ) : (
                  <Link
                    href={switched}
                    className="link-draw"
                    aria-label={l === "de" ? "Deutsch" : "English"}
                  >
                    {l.toUpperCase()}
                  </Link>
                )}
              </span>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
