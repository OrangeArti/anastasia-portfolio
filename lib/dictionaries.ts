import type { Lang } from "./projects";

export const langs: Lang[] = ["de", "en"];

export const dictionaries = {
  de: {
    name: "Anastasia Prozorovska",
    seo: {
      title: "Anastasia Prozorovska — Architektur-Portfolio",
      template: "%s — Anastasia Prozorovska",
      description:
        "Architektur-Portfolio von Anastasia Prozorovska. Sieben ausgewählte Projekte, entworfen an der TU Wien, 2020–2026.",
      keywords: [
        "Architektur-Portfolio",
        "Anastasia Prozorovska",
        "Architektin Wien",
        "TU Wien Architektur",
        "Bauen im Bestand",
        "Umbau",
        "Studienprojekte Architektur",
      ],
      ogAlt: "Architektur-Portfolio von Anastasia Prozorovska",
      jobTitle: "Architektin",
      locale: "de_AT",
    },
    nav: { projects: "Projekte", contact: "Kontakt" },
    hero: {
      kicker: "Architektur-Portfolio",
      line1: "Anastasia",
      line2: "Prozorovska",
      blurb:
        "Sieben ausgewählte Projekte zwischen Schutzbau und Stadtbaustein — entworfen an der TU Wien, 2020–2026.",
      meta: "7 Projekte · Wien · 2020–2026",
      scroll: "Scrollen",
    },
    index: { label: "Projekte", view: "Projekt ansehen" },
    project: {
      location: "Ort",
      program: "Programm",
      course: "Kurs",
      year: "Jahr",
      plates: "Tafeln",
      prev: "Vorheriges Projekt",
      next: "Nächstes Projekt",
      backToIndex: "Zurück zum Index",
    },
    contact: {
      label: "Kontakt",
      heading: "Lassen Sie uns sprechen",
      pdf: "Portfolio als PDF",
      colophon: "Architektur-Portfolio · TU Wien",
    },
    notFound: { title: "Seite nicht gefunden", back: "Zur Startseite" },
  },
  en: {
    name: "Anastasia Prozorovska",
    seo: {
      title: "Anastasia Prozorovska — Architecture Portfolio",
      template: "%s — Anastasia Prozorovska",
      description:
        "Architecture portfolio of Anastasia Prozorovska. Seven selected projects designed at TU Wien, 2020–2026.",
      keywords: [
        "architecture portfolio",
        "Anastasia Prozorovska",
        "architect Vienna",
        "TU Wien architecture",
        "adaptive reuse",
        "conversion",
        "student architecture projects",
      ],
      ogAlt: "Architecture portfolio of Anastasia Prozorovska",
      jobTitle: "Architect",
      locale: "en_GB",
    },
    nav: { projects: "Projects", contact: "Contact" },
    hero: {
      kicker: "Architecture Portfolio",
      line1: "Anastasia",
      line2: "Prozorovska",
      blurb:
        "Seven selected projects, from hurricane shelter to urban landmark — designed at TU Wien, 2020–2026.",
      meta: "7 Projects · Vienna · 2020–2026",
      scroll: "Scroll",
    },
    index: { label: "Projects", view: "View project" },
    project: {
      location: "Location",
      program: "Programme",
      course: "Course",
      year: "Year",
      plates: "Plates",
      prev: "Previous project",
      next: "Next project",
      backToIndex: "Back to index",
    },
    contact: {
      label: "Contact",
      heading: "Let's talk",
      pdf: "Portfolio as PDF",
      colophon: "Architecture Portfolio · TU Wien",
    },
    notFound: { title: "Page not found", back: "Back home" },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Lang];

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export const contact = {
  email: "prozorovska.anastasia@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/anastasia-prozorovska-045832383",
};
