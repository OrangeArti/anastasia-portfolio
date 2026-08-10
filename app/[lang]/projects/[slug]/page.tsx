import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { getDictionary, langs } from "@/lib/dictionaries";
import { getProject, projects } from "@/lib/projects";
import { absolute, alternates, siteUrl, truncate } from "@/lib/site";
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

  const { seo, name } = getDictionary(lang);
  const title = `${project.title} — ${project.program[lang]}`;
  const description = truncate(project.paragraphs[0][lang]);
  const image = `/og/${project.slug}.jpg`;
  // openGraph.title bypasses the title template, so spell the full name out.
  const socialTitle = `${title} — ${name}`;

  return {
    title,
    description,
    alternates: alternates(lang, `/projects/${project.slug}`),
    openGraph: {
      type: "article",
      siteName: seo.title,
      locale: seo.locale,
      title: socialTitle,
      description,
      url: absolute(`/${lang}/projects/${project.slug}`),
      images: [
        { url: image, width: 1200, height: 630, alt: project.coverAlt[lang] },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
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

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": absolute(`/${lang}/projects/${project.slug}#work`),
        name: project.title,
        headline: `${project.title} — ${project.program[lang]}`,
        description: truncate(intro[lang]),
        url: absolute(`/${lang}/projects/${project.slug}`),
        inLanguage: lang,
        dateCreated: project.year,
        genre: project.program[lang],
        locationCreated: { "@type": "Place", name: project.location[lang] },
        creator: { "@id": `${siteUrl}/#person` },
        isPartOf: { "@id": `${siteUrl}/#website` },
        image: [project.cover, ...project.plates].map((img) =>
          absolute(img.src),
        ),
        thumbnailUrl: absolute(`/og/${project.slug}.jpg`),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: dict.index.label,
            item: absolute(`/${lang}`),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: project.title,
            item: absolute(`/${lang}/projects/${project.slug}`),
          },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-[1500px] px-5 pt-28 md:px-10 md:pt-44">
      <JsonLd data={graph} />
      {/* head */}
      <Reveal>
        <p className="meta">
          <Link href={`/${lang}#projekte`} className="link-draw">
            {dict.project.backToIndex}
          </Link>
          <span className="mx-3" aria-hidden>
            —
          </span>
          {project.num} / {String(projects.length).padStart(2, "0")}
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
