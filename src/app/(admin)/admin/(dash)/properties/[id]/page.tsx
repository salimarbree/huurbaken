import Link from "next/link";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/db";

import { deletePropertyAction, updatePropertyAction } from "../actions";
import PropertyForm from "../PropertyForm";

export const dynamic = "force-dynamic";

export default async function EditPropertyPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const propertyId = Number(id);
  if (!Number.isInteger(propertyId) || propertyId <= 0) notFound();

  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property) notFound();

  return (
    <div>
      <Link
        href="/admin/properties"
        className="text-sm font-medium text-forest/60 transition hover:text-clay"
      >
        ← Terug naar panden
      </Link>
      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{property.title}</h1>
      <p className="mt-1 text-sm text-forest/60">
        {property.address}, {property.city} · {property.slug}
      </p>

      <div className="mt-6">
        <PropertyForm
          action={updatePropertyAction}
          submitLabel="Wijzigingen opslaan"
          error={error === "fields"}
          values={{
            id: property.id,
            title: property.title,
            address: property.address,
            city: property.city,
            postalCode: property.postalCode,
            propertyType: property.propertyType,
            units: property.units,
            price: property.price,
            rent: property.rent,
            image: property.image,
            status: property.status,
            featured: property.featured,
          }}
        />
      </div>

      <div className="mt-10 max-w-xl rounded-2xl border border-line bg-white p-5">
        <h2 className="text-sm font-semibold">Pand verwijderen</h2>
        <p className="mt-1 text-xs text-forest/55">
          Verwijdert het pand van de website. Dit kan niet worden teruggedraaid.
        </p>
        <form action={deletePropertyAction} className="mt-3">
          <input type="hidden" name="id" value={property.id} />
          <button
            type="submit"
            className="rounded-full border border-[#BC4A2A]/30 px-4 py-2.5 text-sm font-semibold text-[#A8401F] transition hover:bg-[#BC4A2A]/5"
          >
            Pand verwijderen
          </button>
        </form>
      </div>
    </div>
  );
}
