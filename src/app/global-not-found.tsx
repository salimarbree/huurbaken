import Link from "next/link";

import "./globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-cream text-ink">
        <main className="mx-auto flex min-h-screen w-full max-w-content flex-col justify-center px-5 py-16 sm:px-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-clay">
            404
          </p>
          <h1 className="mt-4 max-w-2xl font-[Georgia,serif] text-4xl font-semibold leading-tight sm:text-5xl">
            Deze pagina bestaat niet.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-forest/70">
            De link is verouderd of er is een typefout in het adres. Ga terug naar de homepage of
            vraag direct een bod aan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/nl"
              className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream"
            >
              Naar de homepage
            </Link>
            <Link
              href="/nl/contact"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink"
            >
              Vraag een bod aan
            </Link>
          </div>
          <p className="mt-10 text-xs text-forest/45">
            This page could not be found.{" "}
            <Link href="/en" className="underline underline-offset-2">
              Go to the English homepage
            </Link>
            .
          </p>
        </main>
      </body>
    </html>
  );
}
