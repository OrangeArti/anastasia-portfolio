import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import type { Lang, Project } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";

export function ProjectIndex({
  lang,
  dict,
  projects,
}: {
  lang: Lang;
  dict: Dictionary;
  projects: Project[];
}) {
  return (
    <section id="projekte" className="mx-auto max-w-[1500px] scroll-mt-24 px-5 pt-14 md:px-10 md:pt-20">
      <Reveal>
        <div className="flex items-baseline justify-between border-b border-line pb-4">
          <h2 className="meta">{dict.index.label}</h2>
          <span className="meta">({String(projects.length).padStart(2, "0")})</span>
        </div>
      </Reveal>

      <ol className="mt-12 flex flex-col gap-20 md:mt-20 md:gap-36">
        {projects.map((p, i) => {
          const reversed = i % 2 === 1;
          return (
            <li key={p.slug}>
              <Reveal delay={0.05}>
                <Link
                  href={`/${lang}/projects/${p.slug}`}
                  className="group grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10"
                >
                  <figure
                    className={`relative overflow-hidden border border-line bg-white md:col-span-7 ${
                      reversed ? "md:order-2 md:col-start-6" : ""
                    }`}
                  >
                    <Image
                      src={p.cover.src}
                      alt={p.coverAlt[lang]}
                      width={p.cover.width}
                      height={p.cover.height}
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                    <span className="meta absolute left-4 top-4 bg-paper/90 px-2 py-1">
                      {p.num}
                    </span>
                  </figure>

                  <div
                    className={`md:col-span-5 ${
                      reversed ? "md:order-1 md:col-start-1 md:text-right" : ""
                    }`}
                  >
                    <p className="meta">
                      {p.course[lang]} — {p.year}
                    </p>
                    <h3 className="mt-3 font-serif text-5xl leading-none tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-6xl lg:text-7xl">
                      <span className="transition-[font-style] group-hover:italic">
                        {p.title}
                      </span>
                    </h3>
                    <p className="mt-4 text-sm text-ink-soft">
                      {p.location[lang]} · {p.program[lang]}
                    </p>
                    <p
                      className={`meta mt-6 inline-flex items-center gap-2 text-ink ${
                        reversed ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      {dict.index.view}
                      <span
                        aria-hidden
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </p>
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
