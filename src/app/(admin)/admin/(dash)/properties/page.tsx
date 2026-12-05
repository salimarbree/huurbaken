import Image from "next/image";
import Link from "next/link";

import { formatDate, formatEuro } from "@/lib/format";
import { listProperties, propertyTotals } from "@/server/modules/properties/properties.service";

import { getAdminDict } from "@/app/(admin)/admin/admin-locale";
import { deletePropertyAction } from "@/app/(admin)/admin/(dash)/properties/actions";

export const dynamic = "force-dynamic";

const statusStyles: Record<string, string> = {
  available: "border-pine/25 bg-pine/10 text-pine",
  "under-offer": "border-clay/30 bg-clay/10 text-[#A85A2F]",
  sold: "border-line bg-sand text-forest/60",
};

export default async function AdminPropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const dict = await getAdminDict();
  const page = Math.max(1, Number(pageParam) || 1);
  const perPage = 6;

  const [{ items: properties, total }, totals] = await Promise.all([
    listProperties({ page, perPage, includeSold: true }),
    propertyTotals(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / perPage));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">{dict.propertiesTitle}</h1>
          <p className="mt-1 text-sm text-forest/60">{dict.propertiesSubtitle}</p>
        </div>
        <Link
          href="/admin/properties/new"
          className="rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-cream transition hover:bg-ink"
        >
          {dict.newProperty}
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: dict.total, value: totals.total },
          { label: dict.available, value: totals.counts.get("available") ?? 0 },
          { label: dict.underOffer, value: totals.counts.get("under-offer") ?? 0 },
          { label: dict.sold, value: totals.counts.get("sold") ?? 0 },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-line bg-white px-4 py-3.5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
              {item.label}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">{item.value}</p>
          </div>
        ))}
      </div>

      {properties.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center">
          <p className="text-sm text-forest/60">{dict.emptyProperties}</p>
          <Link
            href="/admin/properties/new"
            className="mt-4 inline-flex rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-cream transition hover:bg-ink"
          >
            {dict.addFirst}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <article
              key={property.id}
              className="overflow-hidden rounded-2xl border border-line bg-white"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold backdrop-blur-sm ${
                    statusStyles[property.status] ?? statusStyles.sold
                  }`}
                >
                  {dict.propertyStatuses[property.status as keyof typeof dict.propertyStatuses] ??
                    property.status}
                </span>
                {property.featured && (
                  <span className="absolute right-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[0.68rem] font-semibold text-forest">
                    {dict.featured}
                  </span>
                )}
              </div>

              <div className="p-4">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-forest/40">
                  {dict.propertyTypes[property.propertyType as keyof typeof dict.propertyTypes] ??
                    property.propertyType}
                  {" · "}
                  {property.units} {property.units === 1 ? dict.unitsOne : dict.unitsMany}
                </p>
                <h2 className="mt-1.5 text-base font-bold leading-snug">{property.title}</h2>
                <p className="text-xs text-forest/55">
                  {property.address}, {property.city}
                </p>

                <div className="mt-3 flex flex-wrap items-end justify-between gap-2 border-t border-line pt-3">
                  <div>
                    <p className="font-display text-lg font-extrabold text-ink">
                      {formatEuro(property.price)}
                    </p>
                    {property.rent && (
                      <p className="text-xs text-forest/50">
                        {formatEuro(property.rent)} {dict.rent.toLowerCase()}
                      </p>
                    )}
                  </div>
                  <p className="text-[0.66rem] text-forest/40">{formatDate(property.createdAt)}</p>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Link
                    href={`/admin/properties/${property.id}`}
                    className="flex-1 rounded-full border border-line px-3.5 py-2 text-center text-xs font-semibold text-forest transition hover:bg-sand/60"
                  >
                    {dict.edit}
                  </Link>
                  <form action={deletePropertyAction}>
                    <input type="hidden" name="id" value={property.id} />
                    <button
                      type="submit"
                      className="rounded-full border border-[#BC4A2A]/30 px-3.5 py-2 text-xs font-semibold text-[#A8401F] transition hover:bg-[#BC4A2A]/5"
                    >
                      {dict.delete}
                    </button>
                  </form>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-3">
        <p className="text-xs text-forest/55">
          {dict.page} {page} {dict.of} {totalPages} · {total} {dict.propertiesTitle.toLowerCase()}
        </p>
        <div className="flex items-center gap-2">
          {page > 1 && (
            <Link
              href={`/admin/properties${page - 1 > 1 ? `?page=${page - 1}` : ""}`}
              className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:bg-sand/60"
            >
              {dict.previous}
            </Link>
          )}
          {page < totalPages && (
            <Link
              href={`/admin/properties?page=${page + 1}`}
              className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:bg-sand/60"
            >
              {dict.next}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
