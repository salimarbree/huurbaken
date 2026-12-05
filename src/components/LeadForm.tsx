"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { ArrowRight, Check, Shield } from "./icons";

type Props = {
  locale: Locale;
  dict: Dictionary;
  id?: string;
  showIntro?: boolean;
  className?: string;
  initialPropertyType?: string;
  initialCity?: string;
  initialUnits?: string;
  initialPropertySlug?: string;
  initialPropertyTitle?: string;
  propertyOptions?: { value: string; label: string }[];
};

type Values = {
  name: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  propertyType: string;
  propertySlug: string;
  units: string;
  occupancy: string;
  monthlyRent: string;
  askingPrice: string;
  message: string;
  consent: boolean;
};

const initialValues: Values = {
  name: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  postalCode: "",
  propertyType: "",
  propertySlug: "",
  units: "1",
  occupancy: "",
  monthlyRent: "",
  askingPrice: "",
  message: "",
  consent: false,
};

type FieldErrors = Partial<Record<keyof Values, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const POSTAL = /^[1-9]\d{3}\s?[a-z]{2}$/i;

export default function LeadForm({
  locale,
  dict,
  id = "aanvraag",
  showIntro = false,
  className = "",
  initialPropertyType = "",
  initialCity = "",
  initialUnits = "1",
  initialPropertySlug = "",
  initialPropertyTitle = "",
  propertyOptions = [],
}: Props) {
  const router = useRouter();
  const [values, setValues] = useState<Values>({
    ...initialValues,
    propertyType: initialPropertyType,
    propertySlug: initialPropertySlug,
    city: initialCity,
    units: initialUnits || "1",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "submitting">("idle");
  const [generalError, setGeneralError] = useState<string | null>(null);

  const t = dict.form;

  function set<K extends keyof Values>(field: K, value: Values[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function validate(candidate: Values): FieldErrors {
    const found: FieldErrors = {};
    if (candidate.name.trim().length < 2) found.name = t.errors.name;
    if (!EMAIL.test(candidate.email.trim())) found.email = t.errors.email;
    if (candidate.phone.replace(/\D/g, "").length < 6) found.phone = t.errors.phone;
    if (candidate.city.trim().length < 2) found.city = t.errors.city;
    if (!POSTAL.test(candidate.postalCode.trim())) found.postalCode = t.errors.postalCode;
    if (!candidate.propertyType) found.propertyType = t.errors.propertyType;
    if (!candidate.occupancy) found.occupancy = t.errors.occupancy;
    if (!candidate.consent) found.consent = t.errors.consent;
    return found;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setGeneralError(null);
      return;
    }

    setState("submitting");
    setGeneralError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale, website }),
      });
      const payload: { ok?: boolean; fields?: string[]; reference?: string } =
        await response.json().catch(() => ({}));

      if (!response.ok || !payload.ok) {
        if (Array.isArray(payload.fields) && payload.fields.length > 0) {
          const mapped: FieldErrors = {};
          for (const field of payload.fields) {
            const key = field as keyof Values;
            mapped[key] = t.errors[key as keyof typeof t.errors] ?? t.errors.generic;
          }
          setErrors(mapped);
        } else {
          setGeneralError(t.errors.generic);
        }
        setState("idle");
        return;
      }

      const reference = payload.reference ? `?ref=${encodeURIComponent(payload.reference)}` : "";
      router.push(`/${locale}/thank-you${reference}`);
    } catch {
      setGeneralError(t.errors.generic);
      setState("idle");
    }
  }

  const inputClass = (field: keyof Values, extra = "") =>
    `field-input ${extra} ${
      errors[field] ? "border-[#BC4A2A] focus:border-[#BC4A2A] focus:ring-[#BC4A2A]/15" : ""
    }`;

  const describedBy = (field: keyof Values) => (errors[field] ? `${id}-${field}-error` : undefined);

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-describedby={generalError ? `${id}-general-error` : undefined}
      className={className}
      id={id}
    >
      {showIntro && (
        <div className="mb-6">
          <h3 className="font-display text-2xl font-extrabold text-ink">{t.title}</h3>
          <p className="mt-2 text-sm text-forest/70">{t.intro}</p>
        </div>
      )}

      {initialPropertyTitle && values.propertySlug && (
        <div className="mb-5 flex flex-col gap-2 rounded-2xl border border-clay/30 bg-clay/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
              {t.chosenProperty}
            </p>
            <p className="mt-0.5 text-sm font-bold text-ink">{initialPropertyTitle}</p>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="text-xs font-semibold text-clay underline underline-offset-4"
          >
            {t.changeProperty}
          </Link>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor={`${id}-name`}>
            {t.labels.name} <span className="text-clay">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => set("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={inputClass("name")}
            placeholder={locale === "nl" ? "Voor- en achternaam" : "First and last name"}
          />
          {errors.name && (
            <p id={`${id}-name-error`} className="mt-1.5 text-xs font-medium text-[#A8401F]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-email`}>
            {t.labels.email} <span className="text-clay">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => set("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={inputClass("email")}
            placeholder="naam@voorbeeld.nl"
          />
          {errors.email && (
            <p id={`${id}-email-error`} className="mt-1.5 text-xs font-medium text-[#A8401F]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-phone`}>
            {t.labels.phone} <span className="text-clay">*</span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => set("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={inputClass("phone")}
            placeholder="06 12345678"
          />
          {errors.phone && (
            <p id={`${id}-phone-error`} className="mt-1.5 text-xs font-medium text-[#A8401F]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-postalCode`}>
            {t.labels.postalCode} <span className="text-clay">*</span>
          </label>
          <input
            id={`${id}-postalCode`}
            name="postalCode"
            type="text"
            autoComplete="postal-code"
            value={values.postalCode}
            onChange={(event) => set("postalCode", event.target.value.toUpperCase())}
            aria-invalid={Boolean(errors.postalCode)}
            aria-describedby={describedBy("postalCode")}
            className={inputClass("postalCode", "uppercase")}
            placeholder="1017 AB"
          />
          {errors.postalCode && (
            <p id={`${id}-postalCode-error`} className="mt-1.5 text-xs font-medium text-[#A8401F]">
              {errors.postalCode}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={`${id}-street`}>
            {t.labels.street}{" "}
            <span className="font-normal text-forest/45">({t.optional})</span>
          </label>
          <input
            id={`${id}-street`}
            name="street"
            type="text"
            autoComplete="street-address"
            value={values.street}
            onChange={(event) => set("street", event.target.value)}
            className="field-input"
            placeholder="Keizersgracht 100"
          />
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-city`}>
            {t.labels.city} <span className="text-clay">*</span>
          </label>
          <input
            id={`${id}-city`}
            name="city"
            type="text"
            autoComplete="address-level2"
            value={values.city}
            onChange={(event) => set("city", event.target.value)}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={describedBy("city")}
            className={inputClass("city")}
            placeholder="Amsterdam"
          />
          {errors.city && (
            <p id={`${id}-city-error`} className="mt-1.5 text-xs font-medium text-[#A8401F]">
              {errors.city}
            </p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-propertyType`}>
            {t.labels.propertyType} <span className="text-clay">*</span>
          </label>
          <select
            id={`${id}-propertyType`}
            name="propertyType"
            value={values.propertyType}
            onChange={(event) => set("propertyType", event.target.value)}
            aria-invalid={Boolean(errors.propertyType)}
            aria-describedby={describedBy("propertyType")}
            className={inputClass("propertyType", "pr-10")}
          >
            <option value="">{locale === "nl" ? "Kies een type" : "Choose a type"}</option>
            {t.propertyTypes.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <p id={`${id}-propertyType-error`} className="mt-1.5 text-xs font-medium text-[#A8401F]">
              {errors.propertyType}
            </p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-units`}>
            {t.labels.units}
          </label>
          <input
            id={`${id}-units`}
            name="units"
            type="number"
            min={1}
            max={500}
            step={1}
            inputMode="numeric"
            value={values.units}
            onChange={(event) => set("units", event.target.value)}
            aria-describedby={`${id}-units-help`}
            className="field-input"
          />
          <p id={`${id}-units-help`} className="mt-1.5 text-xs text-forest/55">
            {t.help.units}
          </p>
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-occupancy`}>
            {t.labels.occupancy} <span className="text-clay">*</span>
          </label>
          <select
            id={`${id}-occupancy`}
            name="occupancy"
            value={values.occupancy}
            onChange={(event) => set("occupancy", event.target.value)}
            aria-invalid={Boolean(errors.occupancy)}
            aria-describedby={describedBy("occupancy")}
            className={inputClass("occupancy", "pr-10")}
          >
            <option value="">{locale === "nl" ? "Kies de situatie" : "Choose the situation"}</option>
            {t.occupancyOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.occupancy && (
            <p id={`${id}-occupancy-error`} className="mt-1.5 text-xs font-medium text-[#A8401F]">
              {errors.occupancy}
            </p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-monthlyRent`}>
            {t.labels.monthlyRent}{" "}
            <span className="font-normal text-forest/45">({t.optional})</span>
          </label>
          <input
            id={`${id}-monthlyRent`}
            name="monthlyRent"
            type="number"
            min={0}
            step={50}
            inputMode="numeric"
            value={values.monthlyRent}
            onChange={(event) => set("monthlyRent", event.target.value)}
            aria-describedby={`${id}-monthlyRent-help`}
            className="field-input"
            placeholder="1250"
          />
          <p id={`${id}-monthlyRent-help`} className="mt-1.5 text-xs text-forest/55">
            {t.help.monthlyRent}
          </p>
        </div>

        <div>
          <label className="field-label" htmlFor={`${id}-askingPrice`}>
            {t.labels.askingPrice}{" "}
            <span className="font-normal text-forest/45">({t.optional})</span>
          </label>
          <input
            id={`${id}-askingPrice`}
            name="askingPrice"
            type="number"
            min={0}
            step={1000}
            inputMode="numeric"
            value={values.askingPrice}
            onChange={(event) => set("askingPrice", event.target.value)}
            aria-describedby={`${id}-askingPrice-help`}
            className="field-input"
            placeholder="350000"
          />
          <p id={`${id}-askingPrice-help`} className="mt-1.5 text-xs text-forest/55">
            {t.help.askingPrice}
          </p>
        </div>

        {propertyOptions.length > 0 && (
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor={`${id}-property`}>
              {t.labels.property}{" "}
              <span className="font-normal text-forest/45">({t.optional})</span>
            </label>
            <select
              id={`${id}-property`}
              name="propertySlug"
              value={values.propertySlug}
              onChange={(event) => set("propertySlug", event.target.value)}
              className="field-input"
            >
              <option value="">{t.labels.propertyNone}</option>
              {propertyOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={`${id}-message`}>
            {t.labels.message}{" "}
            <span className="font-normal text-forest/45">({t.optional})</span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={4}
            maxLength={2000}
            value={values.message}
            onChange={(event) => set("message", event.target.value)}
            className="field-input resize-y"
            placeholder={
              locale === "nl"
                ? "Bijvoorbeeld: de huurder woont er al acht jaar en wil blijven."
                : "For example: the tenant has lived there for eight years and wants to stay."
            }
          />
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-sand/60 p-4">
        <input
          id={`${id}-consent`}
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => set("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={describedBy("consent")}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-line accent-forest"
        />
        <div>
          <label htmlFor={`${id}-consent`} className="cursor-pointer text-sm leading-relaxed text-forest/80">
            {t.labels.consent} <span className="text-clay">*</span>
          </label>
          {errors.consent && (
            <p id={`${id}-consent-error`} className="mt-1 text-xs font-medium text-[#A8401F]">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {generalError && (
        <p
          id={`${id}-general-error`}
          role="alert"
          className="mt-5 rounded-xl border border-[#BC4A2A]/30 bg-[#BC4A2A]/5 px-4 py-3 text-sm font-medium text-[#A8401F]"
        >
          {generalError}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={state === "submitting"} className="btn-accent w-full sm:w-auto">
          {state === "submitting" ? t.labels.submitting : t.labels.submit}
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="flex items-start gap-2 text-xs leading-relaxed text-forest/60">
          <Shield className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
          <span>
            {t.privacyNote}{" "}
            <Link href={`/${locale}/privacy`} className="underline underline-offset-2 hover:text-clay">
              {t.privacyLink}
            </Link>
          </span>
        </p>
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-forest/60">
        {[
          locale === "nl" ? "Reactie binnen één werkdag" : "Reply within one working day",
          locale === "nl" ? "Geen kosten" : "No costs",
          locale === "nl" ? "Geen verplichting" : "No obligation",
        ].map((item) => (
          <li key={item} className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-pine" />
            {item}
          </li>
        ))}
      </ul>
    </form>
  );
}
