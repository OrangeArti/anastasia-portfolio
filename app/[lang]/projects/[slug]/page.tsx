import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { getDictionary, langs } from "@/lib/dictionaries";
import { getProject, projects } from "@/lib/projects";
import type { Lang } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.flatMap((lang) =>
    projects.map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Lang; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.num} ${project.title}`,
    description: project.paragraphs[0][lang].slice(0, 160),
    openGraph: { images: [project.cover.src] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ lang: Lang; slug: string }>;
}) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const dict = getDictionary(lang);

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  const [intro, ...rest] = project.paragraphs;

  const facts: { label: string; value: string }[] = [
    { label: dict.project.location, value: project.location[lang] },
    { label: dict.project.program, value: project.program[lang] },
    { label: dict.project.course, value: project.course[lang] },
    { label: dict.project.year, value: project.year },
  ];

  return (
    <article className="mx-auto max-w-[1500px] px-5 pt-28 md:px-10 md:pt-44">
      {/* head */}
      <Reveal>
        <p className="meta">
          <Link href={`/${lang}#projekte`} className="link-draw">
            {dict.project.backToIndex}
          </Link>
          <span className="mx-3" aria-hidden>
            —
          </span>
          {project.num} / 05
        </p>
        <h1 className="mt-6 font-serif text-[17vw] leading-[0.95] tracking-[-0.02em] sm:text-[12vw] lg:text-[9rem]">
          {project.title}
        </h1>
      </Reveal>

      {/* meta + intro */}
      <div className="mt-12 grid grid-cols-1 gap-10 border-t border-line pt-8 md:mt-16 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-4 lg:col-span-3" delay={0.05}>
          <dl className="flex flex-col gap-5 md:sticky md:top-28">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <dt className="meta">{f.label}</dt>
                <dd className="text-sm">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="md:col-span-8 lg:col-span-7 lg:col-start-6" delay={0.1}>
          <p className="font-serif text-2xl leading-snug tracking-tight sm:text-3xl">
            {intro[lang]}
          </p>
          <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-ink-soft md:text-base">
            {rest.map((p, i) => (
              <p key={i}>{p[lang]}</p>
            ))}
          </div>
        </Reveal>
      </div>

      {/* gallery */}
      <section className="mt-16 md:mt-28">
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-line pb-4">
            <h2 className="meta">{dict.project.plates}</h2>
            <span className="meta">({String(project.plates.length + 1).padStart(2, "0")})</span>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-10 md:gap-16">
          <Reveal>
            <figure className="overflow-hidden border border-line bg-white">
              <Image
                src={project.cover.src}
                alt={project.coverAlt[lang]}
                width={project.cover.width}
                height={project.cover.height}
                priority
                sizes="(max-width: 768px) 100vw, 1420px"
                className="h-auto w-full"
              />
            </figure>
          </Reveal>
          {project.plates.map((plate, i) => (
            <Reveal key={plate.src} delay={0.04}>
              <figure className="overflow-hidden border border-line bg-white">
                <Image
                  src={plate.src}
                  alt={`${project.title} — ${dict.project.plates} ${i + 2}`}
                  width={plate.width}
                  height={plate.height}
                  sizes="(max-width: 768px) 100vw, 1420px"
                  className="h-auto w-full"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* prev / next */}
      <nav className="mt-20 grid grid-cols-2 border-t border-line md:mt-32">
        <Link
          href={`/${lang}/projects/${prev.slug}`}
          className="group flex flex-col gap-2 border-r border-line py-8 pr-4 md:py-12"
        >
          <span className="meta">← {dict.project.prev}</span>
          <span className="font-serif text-2xl tracking-tight transition-colors group-hover:italic group-hover:text-accent sm:text-4xl">
            {prev.num} {prev.title}
          </span>
        </Link>
        <Link
          href={`/${lang}/projects/${next.slug}`}
          className="group flex flex-col items-end gap-2 py-8 pl-4 text-right md:py-12"
        >
          <span className="meta">{dict.project.next} →</span>
          <span className="font-serif text-2xl tracking-tight transition-colors group-hover:italic group-hover:text-accent sm:text-4xl">
            {next.num} {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}
