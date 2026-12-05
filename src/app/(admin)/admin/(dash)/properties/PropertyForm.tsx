import type { Property } from "@prisma/client";

import type { AdminDict } from "@/i18n/admin";
import {
  PROPERTY_IMAGE_OPTIONS,
  PROPERTY_STATUSES,
  PROPERTY_TYPE_VALUES,
} from "@/lib/properties";

type Props = {
  action: (formData: FormData) => Promise<void>;
  dict: AdminDict;
  submitLabel: string;
  values?: Property;
  error?: string;
};

export default function PropertyForm({ action, dict, submitLabel, values, error }: Props) {
  const inputValue = (value: string | number | null | undefined) =>
    value === null || value === undefined ? "" : String(value);

  return (
    <form action={action} className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      {values && <input type="hidden" name="id" value={values.id} />}
      <input type="hidden" name="image" value={values?.image ?? PROPERTY_IMAGE_OPTIONS[0].value} />

      {error === "fields" && (
        <p
          role="alert"
          className="mb-6 rounded-xl border border-[#BC4A2A]/30 bg-[#BC4A2A]/5 px-4 py-3 text-sm font-medium text-[#A8401F]"
        >
          {dict.formError}
        </p>
      )}

      <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-forest/45">
        {dict.formBasics}
      </h2>

      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className="field-label">
            {dict.formTitle}
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={3}
            maxLength={120}
            defaultValue={values?.title}
            className="field-input"
            placeholder="Prinsengracht 412"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="address" className="field-label">
            {dict.formAddress}
          </label>
          <input
            id="address"
            name="address"
            type="text"
            required
            minLength={3}
            maxLength={160}
            defaultValue={values?.address}
            className="field-input"
            placeholder="Prinsengracht 412"
          />
        </div>

        <div>
          <label htmlFor="city" className="field-label">
            {dict.formCity}
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            minLength={2}
            maxLength={100}
            defaultValue={values?.city}
            className="field-input"
            placeholder="Amsterdam"
          />
        </div>

        <div>
          <label htmlFor="postalCode" className="field-label">
            {dict.formPostal}
          </label>
          <input
            id="postalCode"
            name="postalCode"
            type="text"
            maxLength={12}
            defaultValue={values?.postalCode ?? ""}
            className="field-input"
            placeholder="1016 GV"
          />
        </div>

        <div>
          <label htmlFor="propertyType" className="field-label">
            {dict.formType}
          </label>
          <select
            id="propertyType"
            name="propertyType"
            required
            defaultValue={values?.propertyType ?? "house"}
            className="field-input"
          >
            {PROPERTY_TYPE_VALUES.map((value) => (
              <option key={value} value={value}>
                {dict.propertyTypes[value]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="units" className="field-label">
            {dict.formUnits}
          </label>
          <input
            id="units"
            name="units"
            type="number"
            min={1}
            max={500}
            step={1}
            required
            defaultValue={values?.units ?? 1}
            className="field-input"
          />
        </div>

        <div>
          <label htmlFor="price" className="field-label">
            {dict.formPrice}
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={1}
            max={100_000_000}
            step={1000}
            required
            defaultValue={values?.price ?? 425000}
            className="field-input"
          />
        </div>

        <div>
          <label htmlFor="rent" className="field-label">
            {dict.formRent}
          </label>
          <input
            id="rent"
            name="rent"
            type="number"
            min={1}
            max={1_000_000}
            step={25}
            defaultValue={values?.rent ?? ""}
            className="field-input"
            placeholder="1850"
          />
        </div>

        <div>
          <label htmlFor="status" className="field-label">
            {dict.formStatus}
          </label>
          <select
            id="status"
            name="status"
            required
            defaultValue={values?.status ?? "available"}
            className="field-input"
          >
            {PROPERTY_STATUSES.map((value) => (
              <option key={value} value={value}>
                {dict.propertyStatuses[value]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end pb-2 sm:pb-3">
          <label className="flex items-center gap-2.5 text-sm text-forest/75">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={values?.featured ?? false}
              className="h-4 w-4 rounded border-line accent-[#1B5C4A]"
            />
            {dict.formFeatured}
          </label>
        </div>
      </div>

      <fieldset className="mt-8">
        <legend className="field-label">{dict.formImage}</legend>
        <p className="mb-3 text-xs text-forest/50">{dict.formImageHelp}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PROPERTY_IMAGE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-line"
            >
              <input
                type="radio"
                name="imageChoice"
                value={option.value}
                defaultChecked={(values?.image ?? PROPERTY_IMAGE_OPTIONS[0].value) === option.value}
                className="peer sr-only"
              />
              <span className="sr-only">{dict.imageLabels[option.value] ?? option.label}</span>
              <span className="block aspect-[4/3] bg-sand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={option.value}
                  alt={dict.imageLabels[option.value] ?? option.label}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="absolute inset-0 border-2 border-transparent peer-checked:border-clay" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-2 py-1.5 text-[0.65rem] font-medium text-cream">
                {dict.imageLabels[option.value] ?? option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-6">
        <a
          href="/admin/properties"
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-forest/70 transition hover:bg-sand/60"
        >
          {dict.cancel}
        </a>
        <button type="submit" className="btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
