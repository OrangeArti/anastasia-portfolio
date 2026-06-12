import { Hero } from "@/components/Hero";
import { ProjectIndex } from "@/components/ProjectIndex";
import { getDictionary } from "@/lib/dictionaries";
import { projects } from "@/lib/projects";
import type { Lang } from "@/lib/projects";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);

  return (
    <>
      <Hero dict={dict} />
      <ProjectIndex lang={lang} dict={dict} projects={projects} />
    </>
  );
}
