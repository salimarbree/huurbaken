import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="mx-auto w-full max-w-xl px-5 py-24 text-center">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-clay">404</p>
      <h1 className="mt-3 text-2xl font-semibold">Deze aanvraag bestaat niet</h1>
      <p className="mt-2 text-sm text-forest/60">
        De aanvraag is verwijderd of het nummer klopt niet.
      </p>
      <Link href="/admin" className="btn-primary mt-6">
        Terug naar het overzicht
      </Link>
    </div>
  );
}
