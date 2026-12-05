import Link from "next/link";

import { createPropertyAction } from "../actions";
import PropertyForm from "../PropertyForm";

export const dynamic = "force-dynamic";

export default async function NewPropertyPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div>
      <Link
        href="/admin/properties"
        className="text-sm font-medium text-forest/60 transition hover:text-clay"
      >
        ← Terug naar panden
      </Link>
      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Nieuw pand</h1>
      <p className="mt-1 text-sm text-forest/60">
        Voeg een pand toe aan de portefeuille op de website.
      </p>

      <div className="mt-6">
        <PropertyForm
          action={createPropertyAction}
          submitLabel="Pand opslaan"
          error={error === "fields"}
        />
      </div>
    </div>
  );
}
