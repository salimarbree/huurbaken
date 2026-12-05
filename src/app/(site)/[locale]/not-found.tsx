import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Deze pagina bestaat niet.</h1>
      <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-forest/70">
        De link is verouderd of er is een typefout in het adres. Ga terug naar de homepage of
        vraag direct een bod aan.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/nl" className="btn-primary">
          Naar de homepage
        </Link>
        <Link href="/nl/contact" className="btn-ghost">
          Vraag een bod aan
        </Link>
      </div>
    </section>
  );
}
