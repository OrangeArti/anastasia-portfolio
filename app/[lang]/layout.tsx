import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDictionary, langs } from "@/lib/dictionaries";
import { absolute, siteUrl } from "@/lib/site";
import type { Lang } from "@/lib/projects";
import "../globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { seo, name } = getDictionary(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.title, template: seo.template },
    description: seo.description,
    keywords: [...seo.keywords],
    authors: [{ name, url: siteUrl }],
    creator: name,
    publisher: name,
    openGraph: {
      type: "website",
      siteName: seo.title,
      locale: seo.locale,
      title: seo.title,
      description: seo.description,
      url: absolute(`/${lang}`),
      images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: seo.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: ["/og/home.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!langs.includes(lang as Lang)) notFound();
  const dict = getDictionary(lang as Lang);

  return (
    <html lang={lang}>
      <body
        className={`${archivo.variable} ${instrument.variable} ${plexMono.variable} antialiased`}
      >
        <Header lang={lang as Lang} dict={dict} />
        <main>{children}</main>
        <Footer dict={dict} />
      </body>
    </html>
  );
}
