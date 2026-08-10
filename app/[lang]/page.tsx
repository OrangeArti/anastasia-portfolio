import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { ProjectIndex } from "@/components/ProjectIndex";
import { contact, getDictionary } from "@/lib/dictionaries";
import { projects } from "@/lib/projects";
import { absolute, alternates, siteUrl } from "@/lib/site";
import type { Lang } from "@/lib/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { seo } = getDictionary(lang);
  return {
    title: seo.title,
    description: seo.description,
    alternates: alternates(lang),
    // A page-level openGraph replaces the layout's wholesale, so restate it in full.
    openGraph: {
      type: "website",
      siteName: seo.title,
      locale: seo.locale,
      title: seo.title,
      description: seo.description,
      url: absolute(`/${lang}`),
      images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: seo.ogAlt }],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: dict.name,
        jobTitle: dict.seo.jobTitle,
        email: `mailto:${contact.email}`,
        url: absolute(`/${lang}`),
        image: absolute("/og/home.jpg"),
        sameAs: [contact.linkedin],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Wien",
          addressCountry: "AT",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Technische Universität Wien",
          url: "https://www.tuwien.at",
        },
        knowsLanguage: ["de", "en", "ru", "uk"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: dict.seo.title,
        description: dict.seo.description,
        inLanguage: lang,
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "CollectionPage",
        "@id": absolute(`/${lang}#webpage`),
        url: absolute(`/${lang}`),
        name: dict.seo.title,
        description: dict.seo.description,
        inLanguage: lang,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        hasPart: projects.map((p) => ({
          "@type": "CreativeWork",
          "@id": absolute(`/${lang}/projects/${p.slug}#work`),
          name: p.title,
          url: absolute(`/${lang}/projects/${p.slug}`),
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <Hero dict={dict} />
      <ProjectIndex lang={lang} dict={dict} projects={projects} />
    </>
  );
}
