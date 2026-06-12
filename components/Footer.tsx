import { Reveal } from "./Reveal";
import { contact } from "@/lib/dictionaries";
import type { Dictionary } from "@/lib/dictionaries";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer id="kontakt" className="mt-28 scroll-mt-24 border-t border-line md:mt-44">
      <div className="mx-auto max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <p className="meta">{dict.contact.label}</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            {dict.contact.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-5 md:mt-14">
            <a
              href={`mailto:${contact.email}`}
              className="link-draw self-start break-all font-serif text-xl text-ink sm:text-3xl lg:text-4xl"
            >
              {contact.email}
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw meta self-start text-ink"
            >
              LinkedIn ↗
            </a>
            <a
              href="/portfolio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="meta mt-4 inline-flex w-fit items-center gap-3 border border-ink px-5 py-3 text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              {dict.contact.pdf} ↓
            </a>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:justify-between md:mt-24">
          <p className="meta">© 2026 {dict.name}</p>
          <p className="meta">{dict.contact.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
