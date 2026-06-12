import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col items-start gap-8 px-5 pt-40 md:px-10 md:pt-56">
      <p className="meta">404</p>
      <h1 className="font-serif text-5xl tracking-tight sm:text-7xl">
        Seite nicht gefunden · Page not found
      </h1>
      <Link href="/de" className="link-draw meta text-ink">
        Zur Startseite / Back home →
      </Link>
    </div>
  );
}
