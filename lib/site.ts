import { langs } from "./dictionaries";
import type { Lang } from "./projects";

/** Canonical origin of the deployed site — used for metadataBase, alternates, sitemap and JSON-LD. */
export const siteUrl = "https://prozorovska-portfolio.vercel.app";

export const defaultLang: Lang = "de";

export function absolute(path: string) {
  return `${siteUrl}${path}`;
}

/**
 * Canonical URL plus the hreflang map for one page, given its language-agnostic
 * path ("" for the home page, "/projects/hully" for a project).
 */
export function alternates(lang: Lang, path = "") {
  return {
    canonical: absolute(`/${lang}${path}`),
    languages: {
      ...Object.fromEntries(langs.map((l) => [l, absolute(`/${l}${path}`)])),
      "x-default": absolute(`/${defaultLang}${path}`),
    },
  };
}

/** Trim to a meta-description length without cutting a word in half. */
export function truncate(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]$/, "")}…`;
}
