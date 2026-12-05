export const PROPERTY_TYPES = [
  "house",
  "apartment",
  "multi",
  "commercial",
  "other",
] as const;

export const OCCUPANCY_OPTIONS = [
  "rented",
  "partly-rented",
  "vacant",
  "ending",
] as const;

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "closed",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type LeadField =
  | "name"
  | "email"
  | "phone"
  | "city"
  | "postalCode"
  | "propertyType"
  | "occupancy"
  | "consent"
  | "units"
  | "monthlyRent"
  | "askingPrice";

export type LeadData = {
  name: string;
  email: string;
  phone: string;
  street: string | null;
  city: string;
  postalCode: string;
  propertyType: string;
  units: number;
  occupancy: string;
  monthlyRent: number | null;
  askingPrice: number | null;
  message: string | null;
  propertySlug: string | null;
  propertyTitle: string | null;
  consent: boolean;
  locale: string;
};

export type LeadValidation =
  | { ok: true; data: LeadData }
  | { ok: false; fields: LeadField[] };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE_PATTERN = /^[+()\d\s.-]{6,20}$/;
const POSTAL_PATTERN = /^[1-9]\d{3}\s?[a-z]{2}$/i;

export const MAX_TEXT = 400;

export function asString(value: unknown, max = MAX_TEXT): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function asOptionalNumber(value: unknown, max: number): number | null {
  if (value === null || value === undefined) return null;
  const raw = typeof value === "number" ? value : Number(asString(value, 20).replace(/[^\d.]/g, ""));
  if (!Number.isFinite(raw) || raw <= 0) return null;
  return Math.min(Math.round(raw), max);
}

export function validateLead(input: Record<string, unknown>): LeadValidation {
  const fields: LeadField[] = [];

  const name = asString(input.name, 120);
  const email = asString(input.email, 160);
  const phone = asString(input.phone, 40);
  const street = asString(input.street, 160);
  const city = asString(input.city, 120);
  const postalCode = asString(input.postalCode, 12).toUpperCase();
  const propertyType = asString(input.propertyType, 30);
  const occupancy = asString(input.occupancy, 30);
  const message = asString(input.message, 2000);
  const rawProperty = asString(input.propertySlug, 60).toLowerCase();
  const propertySlug = /^[a-z0-9-]{1,60}$/.test(rawProperty) ? rawProperty : null;
  const consent = input.consent === true || input.consent === "on" || input.consent === "true";
  const units = asOptionalNumber(input.units, 500) ?? 1;
  const monthlyRent = asOptionalNumber(input.monthlyRent, 1_000_000);
  const askingPrice = asOptionalNumber(input.askingPrice, 100_000_000);
  const locale = asString(input.locale, 5) === "en" ? "en" : "nl";

  if (name.length < 2) fields.push("name");
  if (!EMAIL_PATTERN.test(email)) fields.push("email");
  if (!PHONE_PATTERN.test(phone) || phone.replace(/\D/g, "").length < 6) fields.push("phone");
  if (city.length < 2) fields.push("city");
  if (!POSTAL_PATTERN.test(postalCode)) fields.push("postalCode");
  if (!PROPERTY_TYPES.includes(propertyType as (typeof PROPERTY_TYPES)[number])) {
    fields.push("propertyType");
  }
  if (!OCCUPANCY_OPTIONS.includes(occupancy as (typeof OCCUPANCY_OPTIONS)[number])) {
    fields.push("occupancy");
  }
  if (!consent) fields.push("consent");

  if (fields.length > 0) {
    return { ok: false, fields };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone,
      street: street || null,
      city,
      postalCode,
      propertyType,
      units,
      occupancy,
      monthlyRent,
      askingPrice,
      message: message || null,
      propertySlug,
      propertyTitle: null,
      consent,
      locale,
    },
  };
}

export function leadReference(id: number): string {
  return `HB-${String(id).padStart(5, "0")}`;
}
