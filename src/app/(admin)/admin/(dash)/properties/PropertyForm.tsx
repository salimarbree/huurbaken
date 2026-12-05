import Image from "next/image";

import {
  PROPERTY_IMAGE_OPTIONS,
  PROPERTY_STATUSES,
  PROPERTY_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
  PROPERTY_TYPE_VALUES,
} from "@/lib/properties";

type PropertyValues = {
  id?: number;
  title: string;
  address: string;
  city: string;
  postalCode: string | null;
  propertyType: string;
  units: number;
  price: number;
  rent: number | null;
  image: string;
  status: string;
  featured: boolean;
};

type Props = {
  action: (formData: FormData) => Promise<void>;
  values?: PropertyValues;
  submitLabel: string;
  error?: boolean;
};

export default function PropertyForm({ action, values, submitLabel, error = false }: Props) {
  const selectedImage = values?.image ?? PROPERTY_IMAGE_OPTIONS[0].value;

  return (
    <form action={action} className="space-y-6">
      {values?.id && <input type="hidden" name="id" value={values.id} />}

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-[#BC4A2A]/30 bg-[#BC4A2A]/5 px-4 py-3 text-sm font-medium text-[#A8401F]"
        >
          Controleer de verplichte velden. Prijs en eenheden moeten positieve getallen zijn.
        </p>
      )}

      <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-ink">Pand</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="title" className="field-label">
              Titel
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              minLength={3}
              defaultValue={values?.title ?? ""}
              className="field-input"
              placeholder="Verhuurd appartement aan de gracht"
            />
          </div>

          <div>
            <label htmlFor="address" className="field-label">
              Straat en huisnummer
            </label>
            <input
              id="address"
              name="address"
              type="text"
              required
              defaultValue={values?.address ?? ""}
              className="field-input"
              placeholder="Oudegracht 214"
            />
          </div>

          <div>
            <label htmlFor="city" className="field-label">
              Plaats
            </label>
            <input
              id="city"
              name="city"
              type="text"
              required
              defaultValue={values?.city ?? ""}
              className="field-input"
              placeholder="Utrecht"
            />
          </div>

          <div>
            <label htmlFor="postalCode" className="field-label">
              Postcode
            </label>
            <input
              id="postalCode"
              name="postalCode"
              type="text"
              defaultValue={values?.postalCode ?? ""}
              className="field-input uppercase"
              placeholder="3511 NS"
            />
          </div>

          <div>
            <label htmlFor="propertyType" className="field-label">
              Type
            </label>
            <select
              id="propertyType"
              name="propertyType"
              defaultValue={values?.propertyType ?? "house"}
              className="field-input"
            >
              {PROPERTY_TYPE_VALUES.map((value) => (
                <option key={value} value={value}>
                  {PROPERTY_TYPE_LABELS[value]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="units" className="field-label">
              Aantal eenheden
            </label>
            <input
              id="units"
              name="units"
              type="number"
              min={1}
              max={500}
              required
              defaultValue={values?.units ?? 1}
              className="field-input"
            />
          </div>

          <div>
            <label htmlFor="price" className="field-label">
              Prijs (€)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min={1}
              step={1000}
              required
              defaultValue={values?.price ?? ""}
              className="field-input"
              placeholder="385000"
            />
          </div>

          <div>
            <label htmlFor="rent" className="field-label">
              Huur per maand (€, optioneel)
            </label>
            <input
              id="rent"
              name="rent"
              type="number"
              min={0}
              step={50}
              defaultValue={values?.rent ?? ""}
              className="field-input"
              placeholder="1250"
            />
          </div>

          <div>
            <label htmlFor="status" className="field-label">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={values?.status ?? "available"}
              className="field-input"
            >
              {PROPERTY_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {PROPERTY_STATUS_LABELS[value]}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="featured" className="flex cursor-pointer items-start gap-3 rounded-xl bg-sand/60 p-4">
              <input
                id="featured"
                name="featured"
                type="checkbox"
                defaultChecked={values?.featured ?? false}
                className="mt-0.5 h-5 w-5 rounded border-line accent-forest"
              />
              <span className="text-sm text-forest/80">
                Uitgelicht tonen bovenaan de website
              </span>
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-ink">Afbeelding</h2>
        <p className="mt-1 text-xs text-forest/55">
          Kies een foto uit de mediabibliotheek van de site.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_IMAGE_OPTIONS.map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                name="image"
                value={option.value}
                defaultChecked={option.value === selectedImage}
                className="peer sr-only"
              />
              <span className="block overflow-hidden rounded-xl border border-line bg-cream transition peer-checked:border-clay peer-checked:ring-2 peer-checked:ring-clay/30">
                <span className="relative block aspect-[4/3]">
                  <Image
                    src={option.value}
                    alt={option.label}
                    fill
                    sizes="(max-width: 640px) 50vw, 200px"
                    className="object-cover"
                  />
                </span>
                <span className="block px-2.5 py-2 text-[0.7rem] font-semibold text-forest/75">
                  {option.label}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn-primary">
          {submitLabel}
        </button>
        <a
          href="/admin/properties"
          className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-forest transition hover:bg-sand/60"
        >
          Annuleren
        </a>
      </div>
    </form>
  );
}
