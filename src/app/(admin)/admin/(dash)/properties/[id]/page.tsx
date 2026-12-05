import Link from "next/link";
import { notFound } from "next/navigation";

import { getPropertyById } from "@/server/modules/properties/properties.service";

import { getAdminDict } from "@/app/(admin)/admin/admin-locale";
import {
  deletePropertyAction,
  updatePropertyAction,
} from "@/app/(admin)/admin/(dash)/properties/actions";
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

  const property = await getPropertyById(propertyId);
  if (!property) notFound();

  const dict = await getAdminDict();

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/admin/properties"
        className="text-sm font-medium text-forest/60 transition hover:text-clay"
      >
        ← {dict.propertiesTitle}
      </Link>

      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{property.title}</h1>
      <p className="mt-1.5 text-sm text-forest/60">{dict.editPropertySubtitle}</p>

      <div className="mt-6">
        <PropertyForm
          action={updatePropertyAction}
          dict={dict}
          submitLabel={dict.formUpdate}
          values={property}
          error={error}
        />
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-white p-5">
        <h2 className="text-sm font-semibold">{dict.deletePropertyTitle}</h2>
        <p className="mt-1 text-xs text-forest/55">{dict.deletePropertyBody}</p>
        <form action={deletePropertyAction} className="mt-3">
          <input type="hidden" name="id" value={property.id} />
          <button
            type="submit"
            className="rounded-full border border-[#BC4A2A]/30 px-4 py-2.5 text-sm font-semibold text-[#A8401F] transition hover:bg-[#BC4A2A]/5"
          >
            {dict.deleteProperty}
          </button>
        </form>
      </div>
    </div>
  );
}
