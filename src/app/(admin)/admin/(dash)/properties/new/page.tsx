import Link from "next/link";

import { getAdminDict } from "@/app/(admin)/admin/admin-locale";
import { createPropertyAction } from "@/app/(admin)/admin/(dash)/properties/actions";
import PropertyForm from "../PropertyForm";

export const dynamic = "force-dynamic";

export default async function NewPropertyPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const dict = await getAdminDict();

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/admin/properties"
        className="text-sm font-medium text-forest/60 transition hover:text-clay"
      >
        ← {dict.propertiesTitle}
      </Link>

      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{dict.newPropertyTitle}</h1>
      <p className="mt-1.5 text-sm text-forest/60">{dict.newPropertySubtitle}</p>

      <div className="mt-6">
        <PropertyForm
          action={createPropertyAction}
          dict={dict}
          submitLabel={dict.formSave}
          error={error}
        />
      </div>
    </div>
  );
}
