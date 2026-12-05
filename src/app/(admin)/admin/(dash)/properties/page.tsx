import Image from "next/image";
import Link from "next/link";

import { prisma } from "@/lib/db";
import { formatEuro } from "@/lib/format";
import {
  PROPERTY_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
  type PropertyStatus,
} from "@/lib/properties";

import { deletePropertyAction } from "./actions";

export const dynamic = "force-dynamic";

const statusStyles: Record<string, string> = {
  available: "bg-pine/10 text-pine border-pine/20",
  "under-offer": "bg-clay/10 text-[#A85A2F] border-clay/25",
  sold: "bg-sand text-forest/60 border-line",
};

export default async function AdminPropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const properties = await prisma.property.findMany({
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });

  const counts = properties.reduce<Record<string, number>>((total, property) => {
    total[property.status] = (total[property.status] ?? 0) + 1;
    return total;
  }, {});

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Panden</h1>
          <p className="mt-1 text-sm text-forest/60">
            De portefeuille die op de website wordt getoond. Kies een foto en status per pand.
          </p>
        </div>
        <Link href="/admin/properties/new" className="btn-primary">
          Nieuw pand
        </Link>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-[#BC4A2A]/30 bg-[#BC4A2A]/5 px-4 py-3 text-sm font-medium text-[#A8401F]"
        >
          Het pand kon niet worden opgeslagen. Controleer de velden en probeer opnieuw.
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Totaal", value: properties.length },
          { label: "Beschikbaar", value: counts.available ?? 0 },
          { label: "Onder optie", value: counts["under-offer"] ?? 0 },
          { label: "Verkocht", value: counts.sold ?? 0 },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-line bg-white px-4 py-3.5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
              {item.label}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
        {properties.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm text-forest/60">Nog geen panden in de portefeuille.</p>
            <Link href="/admin/properties/new" className="btn-primary mt-4">
              Eerste pand toevoegen
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[54rem] text-left text-sm">
              <thead className="border-b border-line bg-sand/40 text-[0.68rem] uppercase tracking-[0.12em] text-forest/50">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Pand</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Type</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Prijs</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Huur</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Acties</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {properties.map((property) => (
                  <tr key={property.id} className="align-middle hover:bg-sand/25">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-sand">
                          <Image
                            src={property.image}
                            alt={property.title}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </span>
                        <div>
                          <Link
                            href={`/admin/properties/${property.id}`}
                            className="font-semibold text-ink hover:text-clay"
                          >
                            {property.title}
                          </Link>
                          <p className="text-xs text-forest/55">
                            {property.address}, {property.city}
                          </p>
                          {property.featured && (
                            <span className="mt-1 inline-flex rounded-full bg-clay/10 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-[#A85A2F]">
                              Uitgelicht
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-forest/70">
                      {PROPERTY_TYPE_LABELS[property.propertyType] ?? property.propertyType}
                      <p className="text-xs text-forest/45">{property.units} eenheden</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-ink">
                      {formatEuro(property.price)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-forest/70">
                      {property.rent ? formatEuro(property.rent) : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold ${
                          statusStyles[property.status] ?? statusStyles.sold
                        }`}
                      >
                        {PROPERTY_STATUS_LABELS[property.status as PropertyStatus] ?? property.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/properties/${property.id}`}
                          className="rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold text-forest transition hover:border-forest hover:bg-sand/60"
                        >
                          Bewerken
                        </Link>
                        <form action={deletePropertyAction}>
                          <input type="hidden" name="id" value={property.id} />
                          <button
                            type="submit"
                            className="rounded-lg border border-[#BC4A2A]/30 px-2.5 py-1.5 text-xs font-semibold text-[#A8401F] transition hover:bg-[#BC4A2A]/5"
                          >
                            Verwijderen
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
