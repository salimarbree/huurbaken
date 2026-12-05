import {
  PROPERTY_STATUSES,
  PROPERTY_TYPE_VALUES,
  isPropertyImage,
  type PropertyStatus,
} from "@/lib/properties";

export type PropertyInput = {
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

export type PropertyParse = { ok: true; data: PropertyInput } | { ok: false; fields: string[] };

function text(value: unknown, max = 160): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function parsePropertyInput(input: Record<string, unknown>): PropertyParse {
  const fields: string[] = [];

  const title = text(input.title, 120);
  const address = text(input.address, 160);
  const city = text(input.city, 100);
  const postalCode = text(input.postalCode, 12).toUpperCase();
  const propertyType = text(input.propertyType, 30);
  const status = text(input.status, 20);
  const imageChoice = text(input.imageChoice, 200);
  const image = isPropertyImage(imageChoice) ? imageChoice : text(input.image, 200);
  const units = Number(input.units ?? 1);
  const price = Number(input.price);
  const rentRaw = input.rent === "" || input.rent === undefined || input.rent === null ? 0 : Number(input.rent);
  const featured = input.featured === true || input.featured === "on" || input.featured === "true";

  if (title.length < 3) fields.push("title");
  if (address.length < 3) fields.push("address");
  if (city.length < 2) fields.push("city");
  if (!PROPERTY_TYPE_VALUES.includes(propertyType as (typeof PROPERTY_TYPE_VALUES)[number])) {
    fields.push("propertyType");
  }
  if (!PROPERTY_STATUSES.includes(status as PropertyStatus)) fields.push("status");
  if (!isPropertyImage(image)) fields.push("image");
  if (!Number.isInteger(units) || units < 1 || units > 500) fields.push("units");
  if (!Number.isFinite(price) || price <= 0 || price > 100_000_000) fields.push("price");
  if (rentRaw !== 0 && (!Number.isFinite(rentRaw) || rentRaw <= 0 || rentRaw > 1_000_000)) {
    fields.push("rent");
  }

  if (fields.length > 0) return { ok: false, fields };

  return {
    ok: true,
    data: {
      title,
      address,
      city,
      postalCode: postalCode || null,
      propertyType,
      units,
      price: Math.round(price),
      rent: rentRaw > 0 ? Math.round(rentRaw) : null,
      image,
      status,
      featured,
    },
  };
}

export function parsePropertyStatus(value: unknown): PropertyStatus | "" {
  const candidate = typeof value === "string" ? value : "";
  return PROPERTY_STATUSES.includes(candidate as PropertyStatus)
    ? (candidate as PropertyStatus)
    : "";
}

export function parsePropertyId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function parsePropertyQuery(url: URL) {
  return {
    status: parsePropertyStatus(url.searchParams.get("status")),
    type: (url.searchParams.get("type") ?? "").trim().slice(0, 30),
    city: (url.searchParams.get("city") ?? "").trim().slice(0, 100),
  };
}
