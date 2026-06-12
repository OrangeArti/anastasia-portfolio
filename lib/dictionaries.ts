import type { Lang } from "./projects";

export const langs: Lang[] = ["de", "en"];

export const dictionaries = {
  de: {
    name: "Anastasia Prozorovska",
    nav: { projects: "Projekte", contact: "Kontakt" },
    hero: {
      kicker: "Architektur-Portfolio",
      line1: "Anastasia",
      line2: "Prozorovska",
      blurb:
        "Fünf ausgewählte Projekte zwischen Schutzbau und Stadtbaustein — entworfen an der TU Wien, 2022–2026.",
      meta: "5 Projekte · Wien · 2022–2026",
      scroll: "Scrollen",
    },
    index: { label: "Index — Projekte", view: "Projekt ansehen" },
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
    nav: { projects: "Projects", contact: "Contact" },
    hero: {
      kicker: "Architecture Portfolio",
      line1: "Anastasia",
      line2: "Prozorovska",
      blurb:
        "Five selected projects, from hurricane shelter to urban landmark — designed at TU Wien, 2022–2026.",
      meta: "5 Projects · Vienna · 2022–2026",
      scroll: "Scroll",
    },
    index: { label: "Index — Projects", view: "View project" },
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
  email: "prozorovskaya21@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/anastasia-prozorovska-045832383",
};
